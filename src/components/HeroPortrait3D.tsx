'use client';

import { useEffect, useRef } from 'react';
import { LukeAnakinBadge } from '@/components/LukeAnakinBadge';

interface HeroPortrait3DProps {
  portraitSrc: string;
  catsSrc: string;
  caption: string;
}

export function HeroPortrait3D({ portraitSrc, catsSrc, caption }: HeroPortrait3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ rx: 0, ry: 0, gx: 50, gy: 50, glare: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, gx: 50, gy: 50, glare: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canTilt =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    if (!canTilt) return;

    const tick = () => {
      const t = targetRef.current;
      const c = currentRef.current;
      const ease = 0.12;

      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.gx += (t.gx - c.gx) * ease;
      c.gy += (t.gy - c.gy) * ease;
      c.glare += (t.glare - c.glare) * ease;

      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1000px) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg)`;
      }
      if (glareRef.current) {
        glareRef.current.style.opacity = c.glare.toFixed(3);
        glareRef.current.style.background = `radial-gradient(280px circle at ${c.gx.toFixed(1)}% ${c.gy.toFixed(1)}%, rgba(255,255,255,0.28), transparent 65%)`;
      }

      const settled =
        Math.abs(t.rx - c.rx) < 0.02 &&
        Math.abs(t.ry - c.ry) < 0.02 &&
        Math.abs(t.glare - c.glare) < 0.005;

      if (!settled) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const el = cardRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      targetRef.current = {
        rx: (0.5 - py) * 11,
        ry: (px - 0.5) * 11,
        gx: px * 100,
        gy: py * 100,
        glare: 1,
      };
      startLoop();
    };

    const onLeave = () => {
      targetRef.current = { rx: 0, ry: 0, gx: 50, gy: 50, glare: 0 };
      startLoop();
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="hero-portrait mx-auto w-full max-w-[380px]">
      <div
        ref={cardRef}
        className="portrait-shell relative rounded-2xl p-3 will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={portraitSrc}
            alt="Foto de perfil de André Sales segurando uma xícara de café"
            width={380}
            height={420}
            fetchPriority="high"
            className="portrait-curtain aspect-[354/400] w-full rounded-xl object-cover"
          />
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl opacity-0"
          />
        </div>

        <div className="flex items-center justify-between px-1.5 pt-3 pb-1">
          <span className="text-xs font-medium text-[var(--color-muted)]">{caption}</span>
        </div>

        <div style={{ transform: 'translateZ(36px)' }}>
          <LukeAnakinBadge src={catsSrc} />
        </div>
      </div>
    </div>
  );
}
