export type SupportedLocale =
  | 'ar-EG'
  | 'en-US'
  | 'fr-FR'
  | 'it-IT'
  | 'ru-RU'
  | 'zh-CN'
  | 'de-DE';

export interface LocaleMeta {
  code: SupportedLocale;
  nativeName: string;
  englishName: string;
  dir: 'rtl' | 'ltr';
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocumentContent {
  title: string;
  subtitle: string;
  effectiveDateLabel: string;
  effectiveDateValue: string;
  lastUpdatedLabel: string;
  lastUpdatedValue: string;
  legalReviewNoticeTitle: string;
  legalReviewNoticeBody: string;
  sections: LegalSection[];
}

export interface TranslationDictionary {
  brand: {
    parentName: string;
    productName: string;
    accountsLabel: string;
    tagline: string;
  };
  nav: {
    signIn: string;
    createAccount: string;
    dashboard: string;
    settings: string;
    support: string;
    signOut: string;
    privacyPolicy: string;
    termsOfUse: string;
    viewPublicProfile: string;
    languageLabel: string;
    themeToggleLight: string;
    themeToggleDark: string;
  };
  auth: {
    signInTitle: string;
    signInSubtitle: string;
    registerTitle: string;
    registerSubtitle: string;
    forgotPasswordTitle: string;
    forgotPasswordSubtitle: string;
    verifyEmailTitle: string;
    verifyEmailSubtitle: string;
    displayNameLabel: string;
    displayNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    rememberMe: string;
    showPassword: string;
    hidePassword: string;
    signInButton: string;
    signingIn: string;
    createAccountButton: string;
    creatingAccount: string;
    forgotPasswordLink: string;
    noAccountPrompt: string;
    hasAccountPrompt: string;
    orContinueWith: string;
    continueWithGoogle: string;
    continueWithFacebook: string;
    continueWithGithub: string;
    optionalUsernameHeading: string;
    optionalUsernameHelp: string;
    keepAutoIdOption: string;
    suggestedUsernamesLabel: string;
    customUsernameLabel: string;
    customUsernamePlaceholder: string;
    sendResetLink: string;
    sendingResetLink: string;
    resetEmailSentTitle: string;
    resetEmailSentBody: string;
    backToSignIn: string;
    verifyEmailInstructions: string;
    verifyEmailSentNotice: string;
    resendVerification: string;
    resendingVerification: string;
    checkVerificationStatus: string;
    checkingStatus: string;
    verifiedSuccessRedirect: string;
    sessionExpiredNotice: string;
    termsConsentPrefix: string;
    andWord: string;
  };
  username: {
    checking: string;
    available: string;
    taken: string;
    invalidLength: string;
    invalidChars: string;
    invalidEdges: string;
    invalidConsecutive: string;
    reserved: string;
    unchanged: string;
    confirmTitle: string;
    confirmMessage: string;
    confirmButton: string;
    cancelButton: string;
    reservationPolicyNote: string;
    copyUrl: string;
    copiedUrl: string;
    copyFailed: string;
  };
  dashboard: {
    welcomePrefix: string;
    subtitle: string;
    identityCardTitle: string;
    accountIdLabel: string;
    firebaseUidLabel: string;
    publicUsernameLabel: string;
    publicProfileUrlLabel: string;
    emailStatusLabel: string;
    verifiedBadge: string;
    unverifiedBadge: string;
    verifyNowLink: string;
    quickActionsTitle: string;
    manageProfile: string;
    manageProfileDesc: string;
    manageUsername: string;
    manageUsernameDesc: string;
    manageSecurity: string;
    manageSecurityDesc: string;
    openPublicProfile: string;
    createdAtLabel: string;
    providersLabel: string;
  };
  settings: {
    title: string;
    subtitle: string;
    tabs: {
      profile: string;
      username: string;
      security: string;
    };
    profile: {
      sectionTitle: string;
      sectionDesc: string;
      displayNameLabel: string;
      emailLabel: string;
      emailReadOnlyNote: string;
      languageLabel: string;
      themeLabel: string;
      themeDark: string;
      themeLight: string;
      saveChanges: string;
      saving: string;
      savedSuccess: string;
    };
    username: {
      sectionTitle: string;
      sectionDesc: string;
      currentUsernameLabel: string;
      currentUrlLabel: string;
      newUsernameLabel: string;
      suggestionsLabel: string;
      updateUsernameButton: string;
      updating: string;
      updatedSuccess: string;
      verificationRequiredNotice: string;
    };
    security: {
      sectionTitle: string;
      sectionDesc: string;
      connectedProvidersTitle: string;
      providerPassword: string;
      providerGoogle: string;
      providerFacebook: string;
      providerGithub: string;
      passwordResetTitle: string;
      passwordResetDesc: string;
      sendPasswordResetButton: string;
      passwordResetSent: string;
      emailVerificationTitle: string;
      signOutTitle: string;
      signOutDesc: string;
      signOutButton: string;
      dangerZoneTitle: string;
      deleteAccountTitle: string;
      deleteAccountDesc: string;
      deleteAccountWarning: string;
      deleteConfirmWordLabel: string;
      deleteConfirmWord: string;
      reauthPasswordLabel: string;
      reauthSocialNote: string;
      deleteAccountButton: string;
      deletingAccount: string;
      cancelDelete: string;
      openDeleteModal: string;
    };
  };
  publicProfile: {
    badgeLabel: string;
    profileUrlLabel: string;
    memberOfEcosystem: string;
    shareProfile: string;
    linkCopied: string;
    loading: string;
    notFoundTitle: string;
    notFoundDescription: string;
    returnHome: string;
  };
  support: {
    title: string;
    subtitle: string;
    directContactTitle: string;
    directContactDesc: string;
    emailAddress: string;
    commonTopicsTitle: string;
    topic1Title: string;
    topic1Desc: string;
    topic2Title: string;
    topic2Desc: string;
    topic3Title: string;
    topic3Desc: string;
    topic4Title: string;
    topic4Desc: string;
  };
  footer: {
    builtBy: string;
    poweredBy: string;
    establishmentStatusTitle: string;
    establishmentStatusText: string;
    contactEmail: string;
    rightsText: string;
  };
  errors: {
    generic: string;
    invalidEmail: string;
    passwordTooShort: string;
    passwordsMismatch: string;
    displayNameRequired: string;
    userNotFoundOrWrongPassword: string;
    emailAlreadyInUse: string;
    weakPassword: string;
    popupClosed: string;
    popupBlocked: string;
    accountExistsDifferentCredential: string;
    tooManyRequests: string;
    networkError: string;
    requiresRecentLogin: string;
    providerNotConfigured: string;
    usernameClaimFailed: string;
    deleteConfirmMismatch: string;
  };
}
