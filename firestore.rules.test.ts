import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import {
  buildPublicProfileUrl,
  generateSystemAccountId,
  generateUsernameSuggestions,
  isValidEmailFormat,
  normalizeUsername,
  validateUsername,
} from './src/services/validation';
import { DICTIONARIES, SUPPORTED_LOCALES } from './src/i18n';

describe('BLACK BOX Accounts — Identity & Validation Suite', () => {
  it('normalizes usernames canonically to trimmed lowercase', () => {
    expect(normalizeUsername('  Maher.Amin  ')).toBe('maher.amin');
    expect(normalizeUsername('MAHER-AMIN')).toBe('maher-amin');
  });

  it('validates allowed usernames and rejects malformed or reserved handles', () => {
    expect(validateUsername('maheramin')).toEqual({ valid: true, normalized: 'maheramin' });
    expect(validateUsername('maher.amin')).toEqual({ valid: true, normalized: 'maher.amin' });
    expect(validateUsername('maher-amin')).toEqual({ valid: true, normalized: 'maher-amin' });
    expect(validateUsername('bb-7x9k2m8q')).toEqual({ valid: true, normalized: 'bb-7x9k2m8q' });

    expect(validateUsername('ab')).toMatchObject({ valid: false, reason: 'invalidLength' });
    expect(validateUsername('a'.repeat(31))).toMatchObject({ valid: false, reason: 'invalidLength' });
    expect(validateUsername('maher amin')).toMatchObject({ valid: false, reason: 'invalidChars' });
    expect(validateUsername('.maher')).toMatchObject({ valid: false, reason: 'invalidEdges' });
    expect(validateUsername('maher-')).toMatchObject({ valid: false, reason: 'invalidEdges' });
    expect(validateUsername('maher..amin')).toMatchObject({
      valid: false,
      reason: 'invalidConsecutive',
    });
    expect(validateUsername('dashboard')).toMatchObject({ valid: false, reason: 'reserved' });
    expect(validateUsername('blackbox')).toMatchObject({ valid: false, reason: 'reserved' });
    expect(validateUsername('bbtech')).toMatchObject({ valid: false, reason: 'reserved' });
    expect(validateUsername('privacy-policy')).toMatchObject({ valid: false, reason: 'reserved' });
  });

  it('generates collision-resistant automatic account identifiers matching schema', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 200; i += 1) {
      const id = generateSystemAccountId();
      expect(id).toMatch(/^bb-[a-z0-9]{8}$/);
      expect(validateUsername(id).valid).toBe(true);
      seen.add(id);
    }
    expect(seen.size).toBe(200);
  });

  it('extracts clean optional username suggestions without exposing raw emails', () => {
    const s1 = generateUsernameSuggestions('maheramin@gmail.com', null);
    expect(s1).toContain('maheramin');
    expect(s1.some((v) => v.includes('@'))).toBe(false);

    const s2 = generateUsernameSuggestions('maher.amin@gmail.com', null);
    expect(s2[0]).toBe('maher.amin');
    expect(s2).toContain('maheramin');
    expect(s2).toContain('maher-amin');
  });

  it('builds canonical accounts.bbtech.cloud public profile URLs', () => {
    expect(buildPublicProfileUrl('maheramin')).toBe('https://accounts.bbtech.cloud/maheramin');
    expect(isValidEmailFormat('info@bbtech.cloud')).toBe(true);
    expect(isValidEmailFormat('invalid-email')).toBe(false);
  });

  it('ships complete localization dictionaries for all 7 required locales', () => {
    expect(SUPPORTED_LOCALES.map((l) => l.code)).toEqual([
      'ar-EG',
      'en-US',
      'fr-FR',
      'it-IT',
      'ru-RU',
      'zh-CN',
      'de-DE',
    ]);
    for (const locale of SUPPORTED_LOCALES) {
      const dict = DICTIONARIES[locale.code];
      expect(dict.brand.productName).toBe('BLACK BOX Accounts');
      expect(dict.footer.builtBy).toBe('Built by Maher Amin');
      expect(dict.footer.poweredBy).toBe('Powered by BLACK BOX Technology');
      expect(dict.footer.establishmentStatusTitle).toBe('ESTABLISHMENT IN PROCESS');
      expect(dict.footer.contactEmail).toBe('info@bbtech.cloud');
    }
  });
});

describe('BLACK BOX Accounts — Firestore Security Rules Static Assertions', () => {
  const rulesText = fs.readFileSync(path.resolve(__dirname, 'firestore.rules'), 'utf8');

  it('enforces default-deny, strict PII isolation, and atomic username guards', () => {
    expect(rulesText).toContain("rules_version = '2';");
    expect(rulesText).toContain('match /{document=**} {\n      allow read, write: if false;\n    }');
    expect(rulesText).toContain('match /users/{userId}');
    expect(rulesText).toContain('allow list: if false;');
    expect(rulesText).toContain('incoming().uid == existing().uid');
    expect(rulesText).toContain('incoming().generatedAccountId == existing().generatedAccountId');
    expect(rulesText).toContain('incoming().createdAt == existing().createdAt');
    expect(rulesText).toContain('incoming().updatedAt == request.time');
    expect(rulesText).toContain('isVerifiedForSensitiveChanges()');
    expect(rulesText).toContain('match /publicProfiles/{normalizedUsername}');
    expect(rulesText).toContain("data.keys().hasOnly(['username', 'displayName', 'updatedAt'])");
    expect(rulesText).toContain('match /usernameLocks/{normalizedUsername}');
  });
});
