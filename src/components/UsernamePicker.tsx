import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { checkUsernameAvailability, type AvailabilityStatus } from '../services/usernameService';
import { normalizeUsername } from '../services/validation';

interface UsernamePickerProps {
  value: string;
  onChange: (nextValue: string) => void;
  currentUid?: string | null;
  currentUsername?: string | null;
  suggestions?: string[];
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  onValidityChange?: (isReady: boolean, normalized: string) => void;
}

export function UsernamePicker({
  value,
  onChange,
  currentUid,
  currentUsername,
  suggestions = [],
  label,
  placeholder,
  disabled = false,
  onValidityChange,
}: UsernamePickerProps) {
  const { t } = useI18n();
  const [checking, setChecking] = useState(false);
  const [status, setStatus] = useState<AvailabilityStatus | null>(null);
  const onValidityChangeRef = useRef(onValidityChange);
  onValidityChangeRef.current = onValidityChange;

  const normalized = normalizeUsername(value);
  const isUnchanged = Boolean(currentUsername && normalized === normalizeUsername(currentUsername));

  useEffect(() => {
    if (!normalized) {
      setStatus(null);
      setChecking(false);
      onValidityChangeRef.current?.(false, '');
      return;
    }

    if (isUnchanged) {
      setStatus(null);
      setChecking(false);
      onValidityChangeRef.current?.(false, normalized);
      return;
    }

    let cancelled = false;
    setChecking(true);

    const timer = window.setTimeout(async () => {
      try {
        const result = await checkUsernameAvailability(normalized, currentUid);
        if (cancelled) return;
        setStatus(result);
        onValidityChangeRef.current?.(
          result.status === 'available' || result.status === 'reclaimable',
          result.normalized
        );
      } catch {
        if (!cancelled) {
          setStatus(null);
          onValidityChangeRef.current?.(false, normalized);
        }
      } finally {
        if (!cancelled) setChecking(false);
      }
    }, 320);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [normalized, isUnchanged, currentUid]);

  const getInvalidMessage = (
    reason: 'invalidLength' | 'invalidChars' | 'invalidEdges' | 'invalidConsecutive' | 'reserved'
  ) => {
    return t.username[reason];
  };

  return (
    <div className="space-y-3">
      {label && (
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
          {label}
        </label>
      )}

      <div dir="ltr" className="relative flex items-center rounded-lg border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-[#0B0D12] focus-within:border-[#2563EB] focus-within:ring-1 focus-within:ring-[#2563EB] transition-colors">
        <span className="ps-3.5 pe-2 text-xs sm:text-sm font-mono-tabular text-slate-500 dark:text-slate-400 select-none shrink-0">
          accounts.bbtech.cloud/
        </span>
        <input
          type="text"
          value={value}
          disabled={disabled}
          maxLength={30}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder={placeholder || t.auth.customUsernamePlaceholder}
          onChange={(e) => onChange(e.target.value.toLowerCase().replace(/\s+/g, ''))}
          className="w-full py-2.5 pe-3.5 bg-transparent text-sm font-mono-tabular text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none disabled:opacity-50"
        />
      </div>

      {/* Availability status */}
      <div className="min-h-5 flex items-center gap-2 text-xs">
        {checking && (
          <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>{t.username.checking}</span>
          </span>
        )}
        {!checking && isUnchanged && normalized.length > 0 && (
          <span className="text-slate-500 dark:text-slate-400">{t.username.unchanged}</span>
        )}
        {!checking && !isUnchanged && status?.status === 'available' && (
          <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{t.username.available}</span>
          </span>
        )}
        {!checking && !isUnchanged && status?.status === 'reclaimable' && (
          <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{t.username.available}</span>
          </span>
        )}
        {!checking && !isUnchanged && status?.status === 'taken' && (
          <span className="flex items-center gap-1.5 text-red-600 dark:text-red-400">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{t.username.taken}</span>
          </span>
        )}
        {!checking && !isUnchanged && status?.status === 'invalid' && (
          <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{getInvalidMessage(status.reason)}</span>
          </span>
        )}
      </div>

      {suggestions.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.auth.suggestedUsernamesLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((item) => (
              <button
                key={item}
                type="button"
                disabled={disabled}
                onClick={() => onChange(item)}
                className="px-2.5 py-1 text-xs font-mono-tabular rounded-md border border-slate-300/80 dark:border-slate-700 bg-slate-50 dark:bg-[#12151F] text-slate-700 dark:text-slate-300 hover:border-[#2563EB] hover:text-[#1D4ED8] dark:hover:text-white transition-colors cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
