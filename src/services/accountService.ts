import {
  EmailAuthProvider,
  FacebookAuthProvider,
  GithubAuthProvider,
  GoogleAuthProvider,
  deleteUser,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  db,
  facebookProvider,
  githubProvider,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import type { SupportedLocale } from '../i18n/types';
import {
  generateSystemAccountId,
  sanitizeDisplayName,
  validateUsername,
} from './validation';

export interface UserAccountProfile {
  uid: string;
  displayName: string;
  email: string;
  emailVerified: boolean;
  generatedAccountId: string;
  username: string;
  preferredLanguage: SupportedLocale;
  authProviders: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

function extractProviders(user: User): string[] {
  const list = user.providerData
    .map((p) => p.providerId)
    .filter((id): id is string => Boolean(id));
  return list.length > 0 ? Array.from(new Set(list)).slice(0, 5) : ['password'];
}

function deriveInitialDisplayName(user: User): string {
  if (user.displayName && user.displayName.trim()) {
    return sanitizeDisplayName(user.displayName);
  }
  if (user.email && user.email.includes('@')) {
    return sanitizeDisplayName(user.email.split('@')[0]);
  }
  return 'BLACK BOX Member';
}

export async function getUserProfile(uid: string): Promise<UserAccountProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    return snap.data() as UserAccountProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function ensureUserProvisioned(params: {
  user: User;
  preferredLanguage: SupportedLocale;
  optionalCustomUsername?: string;
  overrideDisplayName?: string;
}): Promise<UserAccountProfile> {
  const { user, preferredLanguage, optionalCustomUsername, overrideDisplayName } = params;
  const userRef = doc(db, 'users', user.uid);

  const existingSnap = await getDoc(userRef).catch((err) =>
    handleFirestoreError(err, OperationType.GET, `users/${user.uid}`)
  );

  if (existingSnap.exists()) {
    const existing = existingSnap.data() as UserAccountProfile;
    const providers = extractProviders(user);
    const email = (user.email || existing.email || '').slice(0, 254);

    const needsSync =
      existing.emailVerified !== user.emailVerified ||
      existing.email !== email ||
      JSON.stringify(existing.authProviders) !== JSON.stringify(providers);

    if (needsSync) {
      const batch = writeBatch(db);
      batch.update(userRef, {
        emailVerified: user.emailVerified,
        email,
        authProviders: providers,
        updatedAt: serverTimestamp(),
      });
      await batch.commit().catch((err) =>
        handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`)
      );
      return {
        ...existing,
        emailVerified: user.emailVerified,
        email,
        authProviders: providers,
      };
    }

    return existing;
  }

  // Generate collision-resistant account ID and validate optional custom username
  let chosenHandle: string | null = null;
  if (optionalCustomUsername && optionalCustomUsername.trim().length > 0) {
    const check = validateUsername(optionalCustomUsername);
    if (check.valid) {
      chosenHandle = check.normalized;
    }
  }

  let attempts = 0;
  while (attempts < 5) {
    attempts += 1;
    const generatedId = generateSystemAccountId();
    const initialUsername = chosenHandle || generatedId;
    const displayName =
      (overrideDisplayName && sanitizeDisplayName(overrideDisplayName)) ||
      deriveInitialDisplayName(user);
    const providers = extractProviders(user);
    const safeEmail = (user.email || '').slice(0, 254);

    try {
      const created = await runTransaction(db, async (tx) => {
        const freshUserSnap = await tx.get(userRef);
        if (freshUserSnap.exists()) {
          return freshUserSnap.data() as UserAccountProfile;
        }

        const genLockSnap = await tx.get(doc(db, 'usernameLocks', generatedId));
        if (genLockSnap.exists()) {
          throw new Error('RETRY_GENERATED_ID');
        }

        let effectiveUsername = initialUsername;
        if (chosenHandle) {
          const chosenLockSnap = await tx.get(doc(db, 'usernameLocks', chosenHandle));
          if (chosenLockSnap.exists()) {
            // Fall back safely to automatic generated identifier if chosen handle raced
            effectiveUsername = generatedId;
          }
        }

        const usernameRef = doc(db, 'usernames', effectiveUsername);
        const lockRef = doc(db, 'usernameLocks', effectiveUsername);
        const publicRef = doc(db, 'publicProfiles', effectiveUsername);

        const profilePayload: UserAccountProfile = {
          uid: user.uid,
          displayName,
          email: safeEmail,
          emailVerified: user.emailVerified,
          generatedAccountId: generatedId,
          username: effectiveUsername,
          preferredLanguage,
          authProviders: providers,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        tx.set(usernameRef, {
          ownerUid: user.uid,
          normalizedUsername: effectiveUsername,
          status: 'active',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        tx.set(lockRef, {
          state: 'active',
          updatedAt: serverTimestamp(),
        });

        tx.set(publicRef, {
          username: effectiveUsername,
          displayName,
          updatedAt: serverTimestamp(),
        });

        tx.set(userRef, profilePayload);

        return profilePayload;
      });

      return created;
    } catch (error) {
      if (error instanceof Error && error.message === 'RETRY_GENERATED_ID') {
        continue;
      }
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}`);
    }
  }

  throw new Error('Failed to generate a unique account identifier.');
}

export async function updateProfileSettings(params: {
  uid: string;
  username: string;
  displayName: string;
  preferredLanguage: SupportedLocale;
}): Promise<string> {
  const safeName = sanitizeDisplayName(params.displayName);
  if (!safeName) {
    throw new Error('INVALID_DISPLAY_NAME');
  }

  const batch = writeBatch(db);
  batch.update(doc(db, 'users', params.uid), {
    displayName: safeName,
    preferredLanguage: params.preferredLanguage,
    updatedAt: serverTimestamp(),
  });
  batch.update(doc(db, 'publicProfiles', params.username), {
    displayName: safeName,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return safeName;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${params.uid}`);
  }
}

export async function updatePreferredLanguageOnly(
  uid: string,
  preferredLanguage: SupportedLocale
): Promise<void> {
  const batch = writeBatch(db);
  batch.update(doc(db, 'users', uid), {
    preferredLanguage,
    updatedAt: serverTimestamp(),
  });
  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
}

export async function reauthenticateCurrentUser(
  user: User,
  password?: string
): Promise<void> {
  const providerIds = user.providerData.map((p) => p.providerId);

  if (providerIds.includes('password')) {
    if (!user.email || !password) {
      throw new Error('REAUTH_PASSWORD_REQUIRED');
    }
    const credential = EmailAuthProvider.credential(user.email, password);
    await reauthenticateWithCredential(user, credential);
    return;
  }

  if (providerIds.includes(GoogleAuthProvider.PROVIDER_ID)) {
    await reauthenticateWithPopup(user, googleProvider);
    return;
  }

  if (providerIds.includes(FacebookAuthProvider.PROVIDER_ID)) {
    await reauthenticateWithPopup(user, facebookProvider);
    return;
  }

  if (providerIds.includes(GithubAuthProvider.PROVIDER_ID)) {
    await reauthenticateWithPopup(user, githubProvider);
    return;
  }

  throw new Error('REAUTH_UNSUPPORTED');
}

export async function deleteAccountCompletely(user: User, password?: string): Promise<void> {
  // 1. Reauthenticate FIRST so we never orphan/delete Firestore data if reauth fails
  await reauthenticateCurrentUser(user, password);

  // 2. Query all owned username records (active + previously reserved)
  const ownedSnap = await getDocs(
    query(collection(db, 'usernames'), where('ownerUid', '==', user.uid))
  ).catch((err) => handleFirestoreError(err, OperationType.LIST, 'usernames'));

  // 3. Atomically delete publicProfiles, usernameLocks, usernames, and private users/{uid}
  const batch = writeBatch(db);
  for (const docSnap of ownedSnap.docs) {
    const handle = docSnap.id;
    batch.delete(doc(db, 'publicProfiles', handle));
    batch.delete(doc(db, 'usernameLocks', handle));
    batch.delete(doc(db, 'usernames', handle));
  }
  batch.delete(doc(db, 'users', user.uid));

  await batch.commit().catch((err) =>
    handleFirestoreError(err, OperationType.DELETE, `users/${user.uid}`)
  );

  // 4. Delete Firebase Authentication user record
  await deleteUser(user);
}
