'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { HERO_DATA } from '@/data/beyondCode';

gsap.registerPlugin(ScrollTrigger);

interface MagneticPillProps {
  href: string;
  number: string;
  label: string;
  index: number;
  reducedMotion: boolean;
}

function MagneticPill({ href, number, label, index, reducedMotion }: MagneticPillProps) {
  const pillRef = useRef<HTMLAnchorElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.35 });

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const el = pillRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * 0.24);
    rawY.set(dy * 0.28);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.a
      ref={pillRef}
      href={href}
      style={reducedMotion ? undefined : { x, y }}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, filter: 'blur(6px)' }}
      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{
        duration: 0.55,
        delay: reducedMotion ? 0 : 0.45 + index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group inline-flex items-center gap-2 rounded-full border border-[var(--beyond-border-strong,rgba(255,255,255,0.18))] bg-[var(--beyond-surface,rgba(255,255,255,0.05))] px-4 py-2 text-sm font-medium text-[var(--beyond-text,#f5f2eb)] shadow-sm backdrop-blur-md transition-colors duration-200 hover:border-[var(--beyond-accent,#f59e0b)] hover:bg-[var(--beyond-accent-soft,rgba(245,158,11,0.16))] active:scale-[0.96]"
    >
      <span className="font-mono text-[11px] text-[var(--beyond-accent)]">
        {number}
      </span>
      <span>{label}</span>
      <ArrowUpRight
        className="h-3.5 w-3.5 text-[var(--beyond-muted,#a8a29e)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--beyond-accent,#f59e0b)]"
        aria-hidden="true"
      />
    </motion.a>
  );
}

export function BeyondHero() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaParallaxRef = useRef<HTMLDivElement>(null);
  const [scanComplete, setScanComplete] = useState(false);

  const titleWords = HERO_DATA.title.split(' ');

  useEffect(() => {
    if (prefersReducedMotion) {
      setScanComplete(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setScanComplete(true);
    }, 1250);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!sectionRef.current || !frameRef.current || !mediaParallaxRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(mediaParallaxRef.current, {
        // O deslocamento cabe na sobra criada pelo zoom, então nunca abre vão na moldura.
        yPercent: 3,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      gsap.to(frameRef.current, {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Apresentação Além do Código"
      className="relative flex items-center overflow-hidden px-4 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-12 lg:px-12 lg:pt-28 lg:pb-12"
    >
      {/* Ambient Atmospheric Glow (pure radial-gradient, zero expensive blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full opacity-25 transition-colors duration-500"
        style={{
          background:
            'radial-gradient(circle, var(--beyond-accent, #f59e0b) 0%, transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Asymmetric Editorial Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Eyebrow */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--beyond-border-strong,rgba(255,255,255,0.16))] bg-[var(--beyond-accent-soft,rgba(245,158,11,0.14))] px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[var(--beyond-accent,#f59e0b)]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{HERO_DATA.eyebrow}</span>
          </motion.div>

          {/* 18-texts-reveal Staggered Word Rise (GPU transform+opacity only, zero blur stutter) */}
          <h1 className="font-syne text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--beyond-text,#faf7f2)] sm:text-6xl lg:text-[4.25rem]">
            {titleWords.map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block overflow-visible">
                <motion.span
                  className="inline-block"
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : 0.05 + idx * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                </motion.span>
                {/* Espaço real entre as palavras, para buscadores e leitores de tela lerem o título certo */}
                {idx < titleWords.length - 1 && <span className="inline-block w-[0.26em]"> </span>}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: prefersReducedMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--beyond-muted,#b5afa6)] sm:mt-6 sm:text-lg"
          >
            {HERO_DATA.subtitle}
          </motion.p>

          {/* Magnetic Chapter Jump Pills */}
          <div className="mt-9 flex flex-wrap items-center gap-2.5" aria-label="Atalhos dos capítulos">
            {HERO_DATA.pills.map((pill, idx) => (
              <MagneticPill
                key={pill.href}
                href={pill.href}
                number={`0${idx + 1}`}
                label={pill.label}
                index={idx}
                reducedMotion={prefersReducedMotion}
              />
            ))}
          </div>

          {/* Scroll Cue */}
          <motion.a
            href="#santuario"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: prefersReducedMotion ? 0 : 0.7, duration: 0.45 }}
            className="-mb-1.5 mt-[22px] inline-flex items-center gap-2 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-[var(--beyond-muted)] transition-colors hover:text-[var(--beyond-accent)]"
          >
            <ArrowDown
              className={`h-3.5 w-3.5 ${prefersReducedMotion ? '' : 'animate-bounce'}`}
              aria-hidden="true"
            />
            <span>Começar pelo santuário</span>
          </motion.a>
        </div>

        {/* Right Asymmetric Portrait Frame with UI-Generation Dotted Scanline Reveal */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div
            ref={frameRef}
            className="relative w-full max-w-[310px] overflow-hidden rounded-[24px] border border-[var(--beyond-border-strong,rgba(255,255,255,0.18))] bg-[var(--beyond-surface,rgba(255,255,255,0.04))] p-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] sm:max-w-[420px] sm:rounded-[28px] sm:p-2.5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-black/40 sm:rounded-[20px]">
              {/* Real Photo Revealed Under Scanline */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.04 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
                }
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                {/* GSAP e Motion ficam em elementos separados para não disputar o mesmo transform */}
                <div ref={mediaParallaxRef} className="h-full w-full will-change-transform">
                  <img
                    src={HERO_DATA.image}
                    alt={HERO_DATA.imageAlt}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15"
                />
              </motion.div>

              {/* Dotted Wireframe Layer (transitions-ui-generation inspired) */}
              {!prefersReducedMotion && !scanComplete && (
                <motion.div
                  aria-hidden="true"
                  initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 0.95 }}
                  animate={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.25 }}
                  transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle, var(--beyond-accent, #f59e0b) 1.25px, transparent 1.25px)',
                    backgroundSize: '12px 12px',
                    backgroundColor: 'rgba(12, 11, 10, 0.72)',
                  }}
                />
              )}

              {/* Sweeping Scanline Bar */}
              {!prefersReducedMotion && !scanComplete && (
                <motion.div
                  aria-hidden="true"
                  initial={{ top: '-4%', opacity: 1 }}
                  animate={{ top: '104%', opacity: 0 }}
                  transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-x-0 z-20 h-[3px]"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, var(--beyond-accent, #f59e0b) 50%, transparent 100%)',
                    boxShadow: '0 0 22px 4px var(--beyond-accent, #f59e0b)',
                  }}
                />
              )}

              {/* Editorial Frame Caption */}
              <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--beyond-accent,#f59e0b)]">
                    CAT DIVISION · OFF-DUTY
                  </p>
                  <p className="text-xs font-medium text-white/95">
                    André Sales · fora do terminal
                  </p>
                </div>
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
