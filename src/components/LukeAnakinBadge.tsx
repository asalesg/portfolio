'use client';

import { useEffect, useRef, useState } from 'react';

interface LukeAnakinBadgeProps {
  src: string;
}

export function LukeAnakinBadge({ src }: LukeAnakinBadgeProps) {
  const [showNote, setShowNote] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = () => {
    setShowNote(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setShowNote(false), 2600);
  };

  return (
    <div className="hero-cats absolute -right-2 -bottom-4 sm:-right-5 sm:-bottom-6">
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute right-2 bottom-full mb-2 whitespace-nowrap rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-[11px] font-medium text-[var(--color-text)] shadow-md origin-bottom-right transition-[opacity,transform] duration-200 ${
          showNote ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-out)' }}
      >
        Revisado por Luke &amp; Anakin 🐾
      </div>

      <button
        type="button"
        onClick={handleClick}
        aria-label="Luke e Anakin Skywalker em pixel art. Clique para ver um recado."
        className="pressable block cursor-pointer rounded-xl focus-visible:outline-offset-4"
      >
        <img
          src={src}
          alt="Luke e Anakin Skywalker em pixel art ao lado de um notebook"
          width={112}
          height={85}
          className="pixel-art pixel-sprite h-[70px] w-[92px] object-contain sm:h-[85px] sm:w-[112px]"
        />
      </button>
    </div>
  );
}
