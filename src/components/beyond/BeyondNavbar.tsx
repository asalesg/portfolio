'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, Menu, Sparkles, X } from 'lucide-react';
import { ATMOSPHERES, type AtmosphereId } from '@/data/beyondCode';

export interface BeyondNavbarProps {
  atmosphere: AtmosphereId;
  onAtmosphereChange: (next: AtmosphereId, origin?: { x: number; y: number }) => void;
}

const CHAPTERS = [
  { id: 'santuario', label: 'Santuário', href: '#santuario' },
  { id: 'viagens', label: 'Viagens', href: '#viagens' },
  { id: 'games', label: 'Games', href: '#games' },
  { id: 'estante', label: 'Estante', href: '#estante' },
  { id: 'vitrola', label: 'Vitrola', href: '#vitrola' },
] as const;

type DocumentWithVT = Document & {
  startViewTransition?: (cb: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export function BeyondNavbar({ atmosphere, onAtmosphereChange }: BeyondNavbarProps) {
  const [activeChapter, setActiveChapter] = useState<string>('santuario');
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId = '';
        let bestRatio = 0;
        for (const chapter of CHAPTERS) {
          const ratio = ratios.get(chapter.id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = chapter.id;
          }
        }

        if (bestId) {
          setActiveChapter(bestId);
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleAtmosphereClick = (
    next: AtmosphereId,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (next === atmosphere) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const origin = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };

    const doc = document as DocumentWithVT;
    const canTransition =
      typeof doc.startViewTransition === 'function' &&
      !prefersReducedMotion &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    if (!canTransition) {
      onAtmosphereChange(next, origin);
      return;
    }

    const endRadius = Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y)
    );

    const transition = doc.startViewTransition!(() => {
      flushSync(() => {
        onAtmosphereChange(next, origin);
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${origin.x}px ${origin.y}px)`,
              `circle(${endRadius}px at ${origin.x}px ${origin.y}px)`,
            ],
          },
          {
            duration: 620,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Fallback already applied synchronously
      });
  };

  const activeAtmosphereObj =
    ATMOSPHERES.find((a) => a.id === atmosphere) ?? ATMOSPHERES[0];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <nav
          aria-label="Navegação Além do Código"
          style={{
            backgroundColor: 'color-mix(in oklch, var(--beyond-surface) 84%, transparent)',
          }}
          className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--beyond-border)] px-2.5 py-2 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-colors duration-300 sm:px-3.5"
        >
          {/* Return to Portfolio */}
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 rounded-xl border border-[var(--beyond-border)] bg-[var(--beyond-surface-2)] px-3 py-1.5 text-xs font-medium text-[var(--beyond-text)] transition-all duration-200 hover:border-[var(--beyond-accent)] hover:text-[var(--beyond-accent)] active:scale-[0.97] sm:text-sm"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Portfólio</span>
          </Link>

          {/* Desktop Chapter Links with Live Active Indicator */}
          <div
            className="hidden lg:flex items-center gap-0.5 rounded-xl bg-[var(--beyond-bg-elevated)] p-1 border border-[var(--beyond-border)]"
            role="list"
          >
            {CHAPTERS.map((chapter) => {
              const isActive = activeChapter === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={chapter.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--beyond-text)]'
                      : 'text-[var(--beyond-muted)] hover:text-[var(--beyond-text)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="beyond-nav-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.1 }
                          : { type: 'spring', stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 rounded-lg bg-[var(--beyond-accent-soft)] border border-[var(--beyond-accent)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--beyond-accent)]"
                        aria-hidden="true"
                      />
                    )}
                    {chapter.label}
                  </span>
                </a>
              );
            })}
          </div>

          {/* 3-Atmosphere Switcher */}
          <div className="flex items-center gap-1.5">
            <div
              role="radiogroup"
              aria-label="Atmosfera visual da página"
              className="flex items-center gap-0.5 rounded-xl border border-[var(--beyond-border)] bg-[var(--beyond-bg-elevated)] p-1"
            >
              {ATMOSPHERES.map((item) => {
                const isSelected = atmosphere === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    title={`${item.label} — ${item.subtitle}`}
                    onClick={(e) => handleAtmosphereClick(item.id, e)}
                    className={`relative flex min-h-6 items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors duration-200 active:scale-[0.97] sm:px-2.5 ${
                      isSelected
                        ? 'text-[var(--beyond-text)]'
                        : 'text-[var(--beyond-muted)] hover:text-[var(--beyond-text)]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="beyond-atmosphere-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.1 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                        className="absolute inset-0 rounded-lg bg-[var(--beyond-surface)] shadow-sm border border-[var(--beyond-border-strong)]"
                      />
                    )}
                    <span
                      className="relative z-10 h-2.5 w-2.5 rounded-full shrink-0 ring-1 ring-black/15"
                      style={{ backgroundColor: item.swatch }}
                      aria-hidden="true"
                    />
                    <span className="relative z-10 hidden sm:inline whitespace-nowrap">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Chapters Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Fechar menu de capítulos' : 'Abrir menu de capítulos'}
              className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[var(--beyond-border)] bg-[var(--beyond-surface-2)] p-2 text-[var(--beyond-text)] transition-colors hover:border-[var(--beyond-accent)] active:scale-[0.96]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: 'color-mix(in oklch, var(--beyond-surface) 94%, transparent)',
              }}
              className="mt-2 rounded-2xl border border-[var(--beyond-border)] p-3 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <div className="mb-2 flex items-center justify-between px-2 text-[11px] font-mono uppercase tracking-wider text-[var(--beyond-muted)]">
                <span>Capítulos</span>
                <span className="inline-flex items-center gap-1 text-[var(--beyond-accent)]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {activeAtmosphereObj.label}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                {CHAPTERS.map((chapter) => {
                  const isActive = activeChapter === chapter.id;
                  return (
                    <a
                      key={chapter.id}
                      href={chapter.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--beyond-accent-soft)] text-[var(--beyond-text)] border border-[var(--beyond-accent)]'
                          : 'bg-[var(--beyond-bg-elevated)] text-[var(--beyond-muted)] hover:text-[var(--beyond-text)]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-[var(--beyond-accent)]' : 'bg-[var(--beyond-border-strong)]'
                        }`}
                        aria-hidden="true"
                      />
                      {chapter.label}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
