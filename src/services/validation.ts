export const RESERVED_USERNAMES = new Set<string>([
  'register',
  'login',
  'logout',
  'signin',
  'signup',
  'dashboard',
  'settings',
  'forgot-password',
  'verify-email',
  'privacy-policy',
  'terms-of-use',
  'support',
  'api',
  'admin',
  'assets',
  'public',
  'auth',
  'account',
  'accounts',
  'bbtech',
  'blackbox',
  'black-box',
  'black.box',
  'official',
  'system',
  'root',
  'help',
  'contact',
  'security',
  'profile',
  'user',
  'users',
  'username',
  'usernames',
  'doki',
  'bbstore',
  'bb-store',
  'tune',
  'graphia',
  'motion',
  'bx',
]);

export const USERNAME_MIN_LENGTH = 3;
export const USERNAME_MAX_LENGTH = 30;
export const DISPLAY_NAME_MAX_LENGTH = 80;
export const EMAIL_MAX_LENGTH = 254;

export type UsernameValidationResult =
  | { valid: true; normalized: string }
  | {
      valid: false;
      normalized: string;
      reason: 'invalidLength' | 'invalidChars' | 'invalidEdges' | 'invalidConsecutive' | 'reserved';
    };

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

export function validateUsername(raw: string): UsernameValidationResult {
  const normalized = normalizeUsername(raw);

  if (normalized.length < USERNAME_MIN_LENGTH || normalized.length > USERNAME_MAX_LENGTH) {
    return { valid: false, normalized, reason: 'invalidLength' };
  }

  if (!/^[a-z0-9._-]+$/.test(normalized)) {
    return { valid: false, normalized, reason: 'invalidChars' };
  }

  if (/^[._-]|[._-]$/.test(normalized)) {
    return { valid: false, normalized, reason: 'invalidEdges' };
  }

  if (/(\.\.|--|__|\.-|-\.|\._|_\.|_-|-_)/.test(normalized)) {
    return { valid: false, normalized, reason: 'invalidConsecutive' };
  }

  if (RESERVED_USERNAMES.has(normalized)) {
    return { valid: false, normalized, reason: 'reserved' };
  }

  return { valid: true, normalized };
}

export function isValidDisplayName(name: string): boolean {
  const trimmed = name.trim();
  return trimmed.length >= 1 && trimmed.length <= DISPLAY_NAME_MAX_LENGTH;
}

export function sanitizeDisplayName(name: string): string {
  return name.trim().slice(0, DISPLAY_NAME_MAX_LENGTH);
}

export function isValidEmailFormat(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length > 3 && trimmed.length <= EMAIL_MAX_LENGTH && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/**
 * Generates collision-resistant unambiguous system identifier e.g. "bb-7x9k2m8q".
 */
export function generateSystemAccountId(): string {
  const alphabet = '23456789abcdefghjkmnpqrstuvwxyz';
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let suffix = '';
  for (let i = 0; i < bytes.length; i += 1) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `bb-${suffix}`;
}

/**
 * Generates local optional username suggestions from an email address or display name.
 * Never exposes the email automatically unless explicitly chosen by the user.
 */
export function generateUsernameSuggestions(email?: string | null, displayName?: string | null): string[] {
  const candidates: string[] = [];

  const addCandidate = (raw: string) => {
    const cleaned = raw
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, '')
      .replace(/^[._-]+|[._-]+$/g, '')
      .replace(/[._-]{2,}/g, '.');
    const check = validateUsername(cleaned);
    if (check.valid && !candidates.includes(check.normalized)) {
      candidates.push(check.normalized);
    }
  };

  if (email && email.includes('@')) {
    const localPart = email.split('@')[0].split('+')[0].toLowerCase();
    addCandidate(localPart);

    const collapsed = localPart.replace(/[._-]+/g, '');
    addCandidate(collapsed);

    if (/[._-]/.test(localPart)) {
      addCandidate(localPart.replace(/[._]+/g, '-'));
      addCandidate(localPart.replace(/[-_]+/g, '.'));
    } else if (collapsed.length >= 7) {
      // Suggest a clean dot and hyphen split if the local part is a single continuous token
      const splitIndex = Math.min(Math.max(3, Math.floor(collapsed.length * 0.55)), collapsed.length - 3);
      const first = collapsed.slice(0, splitIndex);
      const second = collapsed.slice(splitIndex);
      addCandidate(`${first}.${second}`);
      addCandidate(`${first}-${second}`);
    }
  }

  if (displayName) {
    const tokens = displayName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
    if (tokens.length >= 2) {
      addCandidate(tokens.join(''));
      addCandidate(tokens.join('.'));
      addCandidate(tokens.join('-'));
    } else if (tokens.length === 1) {
      addCandidate(tokens[0]);
    }
  }

  return candidates.slice(0, 4);
}

export function buildPublicProfileUrl(username: string): string {
  return `https://accounts.bbtech.cloud/${encodeURIComponent(username)}`;
}
