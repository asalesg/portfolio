'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  variant?: 'default' | 'contrast';
}

export function CopyEmailButton({ email, variant = 'default' }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const input = document.createElement('input');
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }

    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2200);
  };

  const baseStyle =
    variant === 'contrast'
      ? 'border border-[var(--color-contrast-border)] bg-[var(--color-contrast-surface)] text-[var(--color-contrast-text)] hover:border-white/30'
      : 'border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)]';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`pressable inline-grid cursor-pointer place-items-center rounded-full px-5 py-3 text-sm font-medium ${baseStyle}`}
    >
      <span
        className={`col-start-1 row-start-1 inline-flex items-center gap-2 transition-[opacity,filter,transform] duration-200 ${
          copied
            ? 'pointer-events-none scale-95 opacity-0 blur-[2px]'
            : 'scale-100 opacity-100 blur-0'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-out)' }}
      >
        <Copy className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
        <span translate="no">{email}</span>
      </span>

      <span
        className={`col-start-1 row-start-1 inline-flex items-center gap-2 transition-[opacity,filter,transform] duration-200 ${
          variant === 'contrast' ? 'text-emerald-300' : 'text-[var(--color-accent)]'
        } ${
          copied
            ? 'scale-100 opacity-100 blur-0'
            : 'pointer-events-none scale-95 opacity-0 blur-[2px]'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-out)' }}
      >
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
        <span>E-mail copiado</span>
      </span>
    </button>
  );
}
