import React from 'react';

export const OFFICIAL_LOGO_SRC = '/assets/aistudio/1796073364191-removebg-preview_b284cba0.png';

export function OfficialBlackBoxLogo({
  className = 'h-9 w-auto',
  alt = 'BLACK BOX Technology',
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src={OFFICIAL_LOGO_SRC}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`${className} object-contain select-none shrink-0`}
    />
  );
}

export function AccountsIdentityMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${className} shrink-0`}
    >
      <defs>
        <linearGradient id="bbMarkMetal" x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="50%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id="bbMarkBlue" x1="20" y1="16" x2="44" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path
        d="M32 7L51 15.5V31C51 43.3 42.8 53.2 32 56.5C21.2 53.2 13 43.3 13 31V15.5L32 7Z"
        stroke="url(#bbMarkMetal)"
        strokeWidth="2.2"
        strokeLinejoin="round"
        className="fill-[#0B0E14] dark:fill-[#0B0E14]"
      />
      <path
        d="M32 12.5L46 19V30.8C46 40.3 39.8 48.1 32 51C24.2 48.1 18 40.3 18 30.8V19L32 12.5Z"
        stroke="url(#bbMarkBlue)"
        strokeOpacity="0.85"
        strokeWidth="1.5"
      />
      <circle cx="32" cy="27" r="5" stroke="url(#bbMarkMetal)" strokeWidth="2" />
      <path
        d="M23.5 41.5C25.1 37.2 28.2 35.2 32 35.2C35.8 35.2 38.9 37.2 40.5 41.5"
        stroke="url(#bbMarkMetal)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
