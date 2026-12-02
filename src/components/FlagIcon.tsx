import React, { useId } from 'react';
import type { SupportedLocale } from '../i18n/types';

export function FlagIcon({
  locale,
  className = 'w-6 h-6',
}: {
  locale: SupportedLocale;
  className?: string;
}) {
  const rawId = useId();
  const clipId = `flag-clip-${locale}-${rawId.replace(/:/g, '')}`;

  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`${className} rounded-full shrink-0 overflow-hidden`}
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="16" cy="16" r="16" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {locale === 'ar-EG' && (
          <>
            <rect width="32" height="10.67" y="0" fill="#CE1126" />
            <rect width="32" height="10.67" y="10.67" fill="#FFFFFF" />
            <rect width="32" height="10.66" y="21.34" fill="#000000" />
            <path d="M16 12.5L17.4 16L16 19.5L14.6 16Z" fill="#C09300" />
          </>
        )}
        {locale === 'en-US' && (
          <>
            <rect width="32" height="32" fill="#FFFFFF" />
            <rect width="32" height="2.46" y="0" fill="#B22234" />
            <rect width="32" height="2.46" y="4.92" fill="#B22234" />
            <rect width="32" height="2.46" y="9.84" fill="#B22234" />
            <rect width="32" height="2.46" y="14.76" fill="#B22234" />
            <rect width="32" height="2.46" y="19.68" fill="#B22234" />
            <rect width="32" height="2.46" y="24.6" fill="#B22234" />
            <rect width="32" height="2.46" y="29.52" fill="#B22234" />
            <rect width="16" height="17.2" x="0" y="0" fill="#3C3B6E" />
            <circle cx="4.5" cy="4.5" r="0.9" fill="#FFFFFF" />
            <circle cx="8.5" cy="4.5" r="0.9" fill="#FFFFFF" />
            <circle cx="12.5" cy="4.5" r="0.9" fill="#FFFFFF" />
            <circle cx="6.5" cy="8.5" r="0.9" fill="#FFFFFF" />
            <circle cx="10.5" cy="8.5" r="0.9" fill="#FFFFFF" />
            <circle cx="4.5" cy="12.5" r="0.9" fill="#FFFFFF" />
            <circle cx="8.5" cy="12.5" r="0.9" fill="#FFFFFF" />
            <circle cx="12.5" cy="12.5" r="0.9" fill="#FFFFFF" />
          </>
        )}
        {locale === 'fr-FR' && (
          <>
            <rect width="10.67" height="32" x="0" fill="#002395" />
            <rect width="10.67" height="32" x="10.67" fill="#FFFFFF" />
            <rect width="10.66" height="32" x="21.34" fill="#ED2939" />
          </>
        )}
        {locale === 'it-IT' && (
          <>
            <rect width="10.67" height="32" x="0" fill="#009246" />
            <rect width="10.67" height="32" x="10.67" fill="#FFFFFF" />
            <rect width="10.66" height="32" x="21.34" fill="#CE2B37" />
          </>
        )}
        {locale === 'ru-RU' && (
          <>
            <rect width="32" height="10.67" y="0" fill="#FFFFFF" />
            <rect width="32" height="10.67" y="10.67" fill="#0039A6" />
            <rect width="32" height="10.66" y="21.34" fill="#D52B1E" />
          </>
        )}
        {locale === 'zh-CN' && (
          <>
            <rect width="32" height="32" fill="#DE2910" />
            <polygon points="8.5,5.5 9.6,8.8 13,8.8 10.2,10.8 11.3,14 8.5,12 5.7,14 6.8,10.8 4,8.8 7.4,8.8" fill="#FFDE00" />
            <circle cx="14.5" cy="5.5" r="1" fill="#FFDE00" />
            <circle cx="16.5" cy="8" r="1" fill="#FFDE00" />
            <circle cx="16.5" cy="11.2" r="1" fill="#FFDE00" />
            <circle cx="14.5" cy="13.8" r="1" fill="#FFDE00" />
          </>
        )}
        {locale === 'de-DE' && (
          <>
            <rect width="32" height="10.67" y="0" fill="#000000" />
            <rect width="32" height="10.67" y="10.67" fill="#DD0000" />
            <rect width="32" height="10.66" y="21.34" fill="#FFCE00" />
          </>
        )}
      </g>
      <circle
        cx="16"
        cy="16"
        r="15.5"
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />
    </svg>
  );
}
