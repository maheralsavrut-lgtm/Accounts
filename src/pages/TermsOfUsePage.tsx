import React from 'react';
import { termsOfUseAr } from '../i18n/legal/ar';
import { termsOfUseEn } from '../i18n/legal/en';
import { LegalDocumentView } from './PrivacyPolicyPage';

export function TermsOfUsePage() {
  return <LegalDocumentView docEn={termsOfUseEn} docAr={termsOfUseAr} />;
}
