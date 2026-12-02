import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  auth,
  facebookProvider,
  githubProvider,
  googleProvider,
} from '../lib/firebase';
import {
  deleteAccountCompletely,
  ensureUserProvisioned,
  updatePreferredLanguageOnly,
  updateProfileSettings,
  type UserAccountProfile,
} from '../services/accountService';
import { changeUsernameTransaction } from '../services/usernameService';
import { sanitizeDisplayName } from '../services/validation';
import type { SupportedLocale, TranslationDictionary } from '../i18n/types';
import { useI18n } from './I18nContext';

export type SocialProviderId = 'google' | 'facebook' | 'github';

interface AuthContextValue {
  user: User | null;
  profile: UserAccountProfile | null;
  authReady: boolean;
  authBusy: boolean;
  requiresVerification: boolean;
  signInWithEmail: (email: string, password: string, rememberMe: boolean) => Promise<void>;
  registerWithEmail: (params: {
    displayName: string;
    email: string;
    password: string;
    optionalUsername?: string;
  }) => Promise<void>;
  signInWithSocial: (provider: SocialProviderId, optionalUsername?: string) => Promise<void>;
  sendVerification: () => Promise<void>;
  refreshVerification: () => Promise<boolean>;
  requestPasswordReset: (email: string) => Promise<void>;
  saveProfile: (displayName: string, preferredLanguage: SupportedLocale) => Promise<void>;
  syncLanguagePreference: (preferredLanguage: SupportedLocale) => Promise<void>;
  updateUsername: (newUsername: string) => Promise<string>;
  logout: () => Promise<void>;
  deleteAccount: (password?: string) => Promise<void>;
  mapAuthError: (err: unknown) => string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function mapFirebaseAuthError(err: unknown, t: TranslationDictionary): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  const msg = err instanceof Error ? err.message : '';

  switch (code) {
    case 'auth/invalid-email':
      return t.errors.invalidEmail;
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return t.errors.userNotFoundOrWrongPassword;
    case 'auth/email-already-in-use':
      return t.errors.emailAlreadyInUse;
    case 'auth/weak-password':
      return t.errors.weakPassword;
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return t.errors.popupClosed;
    case 'auth/popup-blocked':
      return t.errors.popupBlocked;
    case 'auth/account-exists-with-different-credential':
      return t.errors.accountExistsDifferentCredential;
    case 'auth/too-many-requests':
      return t.errors.tooManyRequests;
    case 'auth/network-request-failed':
      return t.errors.networkError;
    case 'auth/requires-recent-login':
      return t.errors.requiresRecentLogin;
    case 'auth/operation-not-allowed':
    case 'auth/unauthorized-domain':
      return t.errors.providerNotConfigured;
    default:
      if (msg === 'USERNAME_TAKEN') return t.errors.usernameClaimFailed;
      if (msg === 'REAUTH_PASSWORD_REQUIRED') return t.errors.requiresRecentLogin;
      return t.errors.generic;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, t } = useI18n();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserAccountProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [verifiedOverride, setVerifiedOverride] = useState<boolean | null>(null);

  const pendingUsernameRef = useRef<string | undefined>(undefined);
  const pendingDisplayNameRef = useRef<string | undefined>(undefined);
  const provisionInFlightRef = useRef<Promise<UserAccountProfile> | null>(null);
  const localeRef = useRef<SupportedLocale>(locale);
  localeRef.current = locale;

  const provisionSafely = useCallback(async (firebaseUser: User): Promise<UserAccountProfile> => {
    if (provisionInFlightRef.current) {
      return provisionInFlightRef.current;
    }
    const run = ensureUserProvisioned({
      user: firebaseUser,
      preferredLanguage: localeRef.current,
      optionalCustomUsername: pendingUsernameRef.current,
      overrideDisplayName: pendingDisplayNameRef.current,
    }).finally(() => {
      provisionInFlightRef.current = null;
    });
    provisionInFlightRef.current = run;
    return run;
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setVerifiedOverride(firebaseUser ? firebaseUser.emailVerified : null);
      if (!firebaseUser) {
        setProfile(null);
        setAuthReady(true);
        return;
      }

      try {
        const provisioned = await provisionSafely(firebaseUser);
        pendingUsernameRef.current = undefined;
        pendingDisplayNameRef.current = undefined;
        setProfile(provisioned);
        if (provisioned.preferredLanguage && provisioned.preferredLanguage !== localeRef.current) {
          setLocale(provisioned.preferredLanguage);
        }
      } catch (error) {
        console.error('Failed to synchronize user account profile:', error);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, [provisionSafely, setLocale]);

  const requiresVerification = useMemo(() => {
    if (!user) return false;
    const usesPassword = user.providerData.some((p) => p.providerId === 'password');
    const isVerified = verifiedOverride ?? user.emailVerified;
    return usesPassword && !isVerified;
  }, [user, verifiedOverride]);

  const mapAuthError = useCallback(
    (err: unknown) => mapFirebaseAuthError(err, t),
    [t]
  );

  const signInWithEmail = useCallback(
    async (email: string, password: string, rememberMe: boolean) => {
      if (authBusy) return;
      setAuthBusy(true);
      try {
        await setPersistence(
          auth,
          rememberMe ? browserLocalPersistence : browserSessionPersistence
        );
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        const provisioned = await provisionSafely(cred.user);
        setUser(cred.user);
        setVerifiedOverride(cred.user.emailVerified);
        setProfile(provisioned);
      } finally {
        setAuthBusy(false);
      }
    },
    [authBusy, provisionSafely]
  );

  const registerWithEmail = useCallback(
    async (params: {
      displayName: string;
      email: string;
      password: string;
      optionalUsername?: string;
    }) => {
      if (authBusy) return;
      setAuthBusy(true);
      const safeName = sanitizeDisplayName(params.displayName);
      pendingUsernameRef.current = params.optionalUsername;
      pendingDisplayNameRef.current = safeName;
      try {
        const cred = await createUserWithEmailAndPassword(
          auth,
          params.email.trim(),
          params.password
        );
        if (safeName) {
          await updateProfile(cred.user, { displayName: safeName });
        }
        const provisioned = await provisionSafely(cred.user);
        pendingUsernameRef.current = undefined;
        pendingDisplayNameRef.current = undefined;
        setUser(cred.user);
        setVerifiedOverride(cred.user.emailVerified);
        setProfile(provisioned);
        await sendEmailVerification(cred.user);
      } finally {
        pendingUsernameRef.current = undefined;
        pendingDisplayNameRef.current = undefined;
        setAuthBusy(false);
      }
    },
    [authBusy, provisionSafely]
  );

  const signInWithSocial = useCallback(
    async (providerName: SocialProviderId, optionalUsername?: string) => {
      if (authBusy) return;
      setAuthBusy(true);
      pendingUsernameRef.current = optionalUsername;
      try {
        const provider =
          providerName === 'google'
            ? googleProvider
            : providerName === 'facebook'
            ? facebookProvider
            : githubProvider;

        const cred = await signInWithPopup(auth, provider);
        const provisioned = await provisionSafely(cred.user);
        pendingUsernameRef.current = undefined;
        setUser(cred.user);
        setVerifiedOverride(cred.user.emailVerified);
        setProfile(provisioned);
      } finally {
        pendingUsernameRef.current = undefined;
        setAuthBusy(false);
      }
    },
    [authBusy, provisionSafely]
  );

  const sendVerification = useCallback(async () => {
    if (!auth.currentUser) return;
    await sendEmailVerification(auth.currentUser);
  }, []);

  const refreshVerification = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    const refreshed = auth.currentUser;
    setUser(refreshed);
    setVerifiedOverride(refreshed.emailVerified);
    if (refreshed.emailVerified) {
      const provisioned = await provisionSafely(refreshed);
      setProfile(provisioned);
      return true;
    }
    return false;
  }, [provisionSafely]);

  const requestPasswordReset = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim());
  }, []);

  const saveProfile = useCallback(
    async (displayName: string, preferredLanguage: SupportedLocale) => {
      if (!user || !profile) return;
      const safeName = await updateProfileSettings({
        uid: user.uid,
        username: profile.username,
        displayName,
        preferredLanguage,
      });
      await updateProfile(user, { displayName: safeName }).catch(() => undefined);
      setLocale(preferredLanguage);
      setProfile((prev) =>
        prev
          ? {
              ...prev,
              displayName: safeName,
              preferredLanguage,
            }
          : null
      );
    },
    [user, profile, setLocale]
  );

  const syncLanguagePreference = useCallback(
    async (preferredLanguage: SupportedLocale) => {
      setLocale(preferredLanguage);
      if (user && profile) {
        await updatePreferredLanguageOnly(user.uid, preferredLanguage).catch(() => undefined);
        setProfile((prev) => (prev ? { ...prev, preferredLanguage } : null));
      }
    },
    [user, profile, setLocale]
  );

  const updateUsername = useCallback(
    async (newUsername: string): Promise<string> => {
      if (!user || !profile) {
        throw new Error('NOT_AUTHENTICATED');
      }
      const next = await changeUsernameTransaction({
        uid: user.uid,
        displayName: profile.displayName,
        currentUsername: profile.username,
        newRawUsername: newUsername,
      });
      setProfile((prev) => (prev ? { ...prev, username: next } : null));
      return next;
    },
    [user, profile]
  );

  const logout = useCallback(async () => {
    await signOut(auth);
    setUser(null);
    setProfile(null);
  }, []);

  const deleteAccount = useCallback(
    async (password?: string) => {
      if (!auth.currentUser) return;
      await deleteAccountCompletely(auth.currentUser, password);
      setUser(null);
      setProfile(null);
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      authReady,
      authBusy,
      requiresVerification,
      signInWithEmail,
      registerWithEmail,
      signInWithSocial,
      sendVerification,
      refreshVerification,
      requestPasswordReset,
      saveProfile,
      syncLanguagePreference,
      updateUsername,
      logout,
      deleteAccount,
      mapAuthError,
    }),
    [
      user,
      profile,
      authReady,
      authBusy,
      requiresVerification,
      signInWithEmail,
      registerWithEmail,
      signInWithSocial,
      sendVerification,
      refreshVerification,
      requestPasswordReset,
      saveProfile,
      syncLanguagePreference,
      updateUsername,
      logout,
      deleteAccount,
      mapAuthError,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
