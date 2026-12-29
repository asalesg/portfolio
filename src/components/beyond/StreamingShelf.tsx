'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Film,
  Flame,
  Play,
  RotateCw,
  Sparkles,
  Star,
  Ticket,
  TrendingUp,
  Tv,
  X,
  Youtube,
} from 'lucide-react';
import {
  ANIME_LIST,
  ROMCOM_LIST,
  YOUTUBE_CHANNELS,
} from '@/data/beyondCode';

type TabId = 'crunchyroll' | 'netflix' | 'youtube';

interface TabConfig {
  id: TabId;
  label: string;
  count: string;
  accent: string;
  tagline: string;
}

const TABS: TabConfig[] = [
  {
    id: 'crunchyroll',
    label: 'Crunchyroll',
    count: `${ANIME_LIST.length} animes`,
    accent: '#F47521',
    tagline: 'Shounen, fantasia contemplativa e mistério: a fila que nunca acaba.',
  },
  {
    id: 'netflix',
    label: 'Netflix',
    count: `${ROMCOM_LIST.length} rom-coms`,
    accent: '#E50914',
    tagline: 'O plot twist do perfil: comédias românticas clássicas sem culpa nenhuma.',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    count: `${YOUTUBE_CHANNELS.length} canais`,
    accent: '#FF2D55',
    tagline: 'Hardware, Linux, macroeconomia e valuation: o feed diário fora do IDE.',
  },
];

function handleSpotlightMove(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
}

function PosterFallback({
  accent,
}: {
  accent: string;
}) {
  return (
    <div
      className="flex h-full w-full items-center justify-center p-4 text-white"
      style={{
        background: `linear-gradient(145deg, ${accent}cc 0%, #161819 100%)`,
      }}
    >
      <Film className="h-9 w-9 opacity-35" aria-hidden="true" />
    </div>
  );
}

function ResilientPoster({
  src,
  alt,
  accent,
  eager = false,
  className = '',
}: {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  accent: string;
  eager?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return <PosterFallback accent={accent} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function StreamingShelf() {
  const prefersReducedMotion = useReducedMotion();
  const tabsId = useId();
  const [activeTab, setActiveTab] = useState<TabId>('crunchyroll');

  // Crunchyroll Filmstrip Rail state & 60fps rAF refs
  const [activeAnimeIdx, setActiveAnimeIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const railRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardInnerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafIdRef = useRef<number | null>(null);
  const programmaticTargetRef = useRef<{ idx: number; until: number } | null>(null);
  const isMouseDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const [narutoModalOpen, setNarutoModalOpen] = useState(false);

  // Netflix 3D Flip Cards state
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const activeAnime = ANIME_LIST[activeAnimeIdx] ?? ANIME_LIST[0];
  const narutoItem =
    ANIME_LIST.find((a) => Boolean(a.easterEggImage) || a.id.includes('naruto')) ?? ANIME_LIST[0];

  const getCenteredScrollLeft = useCallback((index: number) => {
    const rail = railRef.current;
    const el = itemRefs.current[index];
    if (!rail || !el) return 0;
    const raw = el.offsetLeft + el.offsetWidth / 2 - rail.clientWidth / 2;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    return Math.max(0, Math.min(maxScroll, raw));
  }, []);

  const findClosestAnimeIdx = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return activeIdxRef.current;
    const railCenter = rail.scrollLeft + rail.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;
    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(elCenter - railCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    return closestIdx;
  }, []);

  const applyRailTransforms = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const railCenter = rail.scrollLeft + rail.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      const rawDist = elCenter - railCenter;
      const absDist = Math.abs(rawDist);
      if (absDist < closestDist) {
        closestDist = absDist;
        closestIdx = idx;
      }

      const stride = Math.max(el.offsetWidth + 20, 1);
      const distNorm = rawDist / stride;
      const clamped = Math.max(-2.2, Math.min(2.2, distNorm));
      const abs = Math.abs(clamped);

      el.style.zIndex = String(20 - Math.min(15, Math.round(abs * 6)));

      const inner = cardInnerRefs.current[idx];
      if (!inner) return;

      if (prefersReducedMotion) {
        inner.style.transform = 'none';
        inner.style.opacity = abs < 0.55 ? '1' : '0.82';
      } else {
        const rotateY = clamped * -9;
        const scale = 1.03 - Math.min(abs, 1.4) * 0.085;
        const translateY = Math.min(abs, 1.5) * 6;
        const opacity = 1 - Math.min(abs, 1.6) * 0.24;
        inner.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotateY(${rotateY.toFixed(2)}deg)`;
        inner.style.opacity = opacity.toFixed(3);
      }
    });

    const prog = programmaticTargetRef.current;
    if (prog) {
      if (closestIdx === prog.idx || performance.now() > prog.until) {
        programmaticTargetRef.current = null;
      } else {
        return;
      }
    }

    if (closestIdx !== activeIdxRef.current) {
      activeIdxRef.current = closestIdx;
      setActiveAnimeIdx(closestIdx);
    }
  }, [prefersReducedMotion]);

  const scheduleRailUpdate = useCallback(() => {
    if (rafIdRef.current !== null) return;
    rafIdRef.current = window.requestAnimationFrame(() => {
      rafIdRef.current = null;
      applyRailTransforms();
    });
  }, [applyRailTransforms]);

  const scrollToAnime = useCallback(
    (index: number) => {
      const clamped = ((index % ANIME_LIST.length) + ANIME_LIST.length) % ANIME_LIST.length;
      activeIdxRef.current = clamped;
      setActiveAnimeIdx(clamped);
      programmaticTargetRef.current = { idx: clamped, until: performance.now() + 560 };

      const rail = railRef.current;
      if (rail) {
        const targetLeft = getCenteredScrollLeft(clamped);
        rail.scrollTo({
          left: targetLeft,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
      scheduleRailUpdate();
    },
    [getCenteredScrollLeft, prefersReducedMotion, scheduleRailUpdate],
  );

  // Sync passive scroll + initial centering whenever Crunchyroll panel mounts
  useEffect(() => {
    if (activeTab !== 'crunchyroll') return;
    const rail = railRef.current;
    if (!rail) return;

    const initFrame = window.requestAnimationFrame(() => {
      rail.scrollLeft = getCenteredScrollLeft(activeIdxRef.current);
      applyRailTransforms();
    });

    const onScroll = () => scheduleRailUpdate();
    const onResize = () => {
      rail.scrollLeft = getCenteredScrollLeft(activeIdxRef.current);
      applyRailTransforms();
    };

    rail.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(initFrame);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      rail.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [activeTab, applyRailTransforms, getCenteredScrollLeft, scheduleRailUpdate]);

  // Smooth mouse drag-to-scroll on desktop (touch keeps native OS momentum)
  const handleRailPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
    const rail = railRef.current;
    if (!rail) return;

    isMouseDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollLeftRef.current = rail.scrollLeft;
    programmaticTargetRef.current = null;
  }, []);

  const handleRailPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isMouseDraggingRef.current) return;
      const rail = railRef.current;
      if (!rail) return;

      const dx = e.clientX - dragStartXRef.current;
      if (!didDragRef.current && Math.abs(dx) > 6) {
        didDragRef.current = true;
        rail.style.scrollSnapType = 'none';
        try {
          rail.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if capture is unsupported
        }
      }

      if (didDragRef.current) {
        rail.scrollLeft = dragStartScrollLeftRef.current - dx;
        scheduleRailUpdate();
      }
    },
    [scheduleRailUpdate],
  );

  const finishMouseDrag = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isMouseDraggingRef.current) return;
      isMouseDraggingRef.current = false;

      const rail = railRef.current;
      if (rail) {
        if (rail.hasPointerCapture?.(e.pointerId)) {
          try {
            rail.releasePointerCapture(e.pointerId);
          } catch {
            // Ignore release errors
          }
        }
        rail.style.scrollSnapType = '';
      }

      if (didDragRef.current) {
        const nearestIdx = findClosestAnimeIdx();
        scrollToAnime(nearestIdx);
        window.setTimeout(() => {
          didDragRef.current = false;
        }, 40);
      }
    },
    [findClosestAnimeIdx, scrollToAnime],
  );

  const handleRailKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToAnime(activeIdxRef.current + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToAnime(activeIdxRef.current - 1);
      }
    },
    [scrollToAnime],
  );

  // Close Naruto modal on Escape & lock scroll while open
  useEffect(() => {
    if (!narutoModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNarutoModalOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [narutoModalOpen]);

  const toggleFlip = useCallback((id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveTab(TABS[(idx + 1) % TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(TABS[(idx - 1 + TABS.length) % TABS.length].id);
    }
  };

  const techChannels = YOUTUBE_CHANNELS.filter((c) => c.category === 'Tech & Hardware');
  const financeChannels = YOUTUBE_CHANNELS.filter((c) => c.category === 'Economia & Finanças');
  const currentTabConfig = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <section
      id="estante"
      aria-labelledby="streaming-heading"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-20 lg:py-14"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--beyond-border)] bg-[var(--beyond-surface)] px-3 py-1">
            <Tv className="h-3.5 w-3.5 text-[var(--beyond-accent)]" aria-hidden="true" />
            <span className="font-mono-label text-[11px] font-medium tracking-wider uppercase text-[var(--beyond-muted)]">
              Estante de Telas & Referências
            </span>
          </div>
          <h2
            id="streaming-heading"
            className="font-display text-2xl leading-[1.12] font-semibold tracking-[-0.025em] text-[var(--beyond-text)] sm:text-4xl"
          >
            Do épico de Konoha às comédias românticas e macroeconomia.
          </h2>
          <p className="text-sm leading-6 text-[var(--beyond-muted)] sm:text-base sm:leading-7">
            Três mundos bem diferentes que dividem a mesma tela quando o expediente acaba.
          </p>
        </div>

        {/* 16-tabs-sliding with motion layoutId */}
        <div
          role="tablist"
          aria-label="Plataformas de conteúdo"
          className="relative grid w-full grid-cols-3 items-center gap-1 rounded-2xl border border-[var(--beyond-border)] bg-[var(--beyond-bg-elevated)] p-1 sm:inline-flex sm:w-auto sm:p-1.5"
        >
          {TABS.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`${tabsId}-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`${tabsId}-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`pressable relative z-10 flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${
                  isSelected
                    ? 'text-[var(--beyond-text)]'
                    : 'text-[var(--beyond-muted)] hover:text-[var(--beyond-text)]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="streaming-active-tab"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 -z-10 rounded-xl border border-[var(--beyond-border-strong)] bg-[var(--beyond-surface)] shadow-sm"
                  />
                )}
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: tab.accent }}
                  aria-hidden="true"
                />
                <span className="truncate">{tab.label}</span>
                <span className="font-mono-label hidden text-[11px] text-[var(--beyond-muted)] md:inline">
                  {tab.count.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active tab tagline strip */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--beyond-border)] pb-4">
        <p className="text-xs text-[var(--beyond-muted)] sm:text-sm">{currentTabConfig.tagline}</p>
        <span className="font-mono-label text-xs font-medium text-[var(--beyond-muted)]">
          {currentTabConfig.count}
        </span>
      </div>

      {/* 07-panel-reveal — GPU Slide Reveal (no expensive blur filter) */}
      <div className="mt-7">
        <AnimatePresence mode="wait">
          {activeTab === 'crunchyroll' && (
            <motion.div
              key="crunchyroll"
              id={`${tabsId}-panel-crunchyroll`}
              role="tabpanel"
              aria-labelledby={`${tabsId}-tab-crunchyroll`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col gap-6"
            >
              {/* Rail Controls + Active Counter */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 font-mono-label text-xs font-medium text-white"
                    style={{ backgroundColor: '#F47521' }}
                  >
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Filmstrip Rail</span>
                  </span>
                  <span className="font-mono-label text-xs text-[var(--color-muted)]">
                    {String(activeAnimeIdx + 1).padStart(2, '0')} /{' '}
                    {String(ANIME_LIST.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToAnime(activeAnimeIdx - 1)}
                    aria-label="Anime anterior"
                    className="pressable inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToAnime(activeAnimeIdx + 1)}
                    aria-label="Próximo anime"
                    className="pressable inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Carousel Effect #4: 60fps Continuous GPU Filmstrip Rail */}
              <div className="relative">
                {/* Ambient glow synced to active anime accentColor (pure radial-gradient, zero blur-3xl) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-4 top-2 bottom-2 -z-10 rounded-3xl opacity-25 transition-colors duration-500"
                  style={{
                    background: `radial-gradient(circle at 50% 45%, ${activeAnime?.accentColor ?? '#F47521'}, transparent 65%)`,
                  }}
                />

                {/* Subtle editorial side edge fades on desktop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-30 hidden w-12 bg-gradient-to-r from-[var(--beyond-bg)] to-transparent sm:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-30 hidden w-12 bg-gradient-to-l from-[var(--beyond-bg)] to-transparent sm:block"
                />

                <div
                  ref={railRef}
                  tabIndex={0}
                  aria-label="Trilho interativo de animes: arraste ou use as setas do teclado"
                  onKeyDown={handleRailKeyDown}
                  onPointerDown={handleRailPointerDown}
                  onPointerMove={handleRailPointerMove}
                  onPointerUp={finishMouseDrag}
                  onPointerCancel={finishMouseDrag}
                  className="relative flex cursor-grab snap-x snap-proximity gap-5 overflow-x-auto pt-4 pb-7 outline-none select-none active:cursor-grabbing [--card-w:216px] sm:[--card-w:248px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  style={{
                    paddingInline: 'max(16px, calc(50% - (var(--card-w) / 2)))',
                    perspective: '1200px',
                    WebkitOverflowScrolling: 'touch',
                  }}
                >
                  {ANIME_LIST.map((anime, idx) => {
                    const isActive = idx === activeAnimeIdx;
                    const hasEasterEgg = Boolean(anime.easterEggImage) || anime.id.includes('naruto');

                    return (
                      <div
                        key={anime.id}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        onClick={() => {
                          if (didDragRef.current) return;
                          scrollToAnime(idx);
                        }}
                        style={{ contain: 'layout style' }}
                        className="group relative w-[216px] shrink-0 cursor-pointer snap-center sm:w-[248px]"
                      >
                        <div
                          ref={(el) => {
                            cardInnerRefs.current[idx] = el;
                          }}
                          className="relative overflow-hidden rounded-2xl border bg-[var(--color-surface)] will-change-transform transition-[border-color] duration-300"
                          style={{
                            borderColor: isActive ? anime.accentColor : 'var(--color-border)',
                            boxShadow: isActive
                              ? `0 20px 38px -18px ${anime.accentColor}75, 0 0 0 1px ${anime.accentColor}44`
                              : '0 10px 24px -16px rgba(0, 0, 0, 0.45)',
                          }}
                        >
                          {/* Poster Aspect 2:3 */}
                          <div className="relative aspect-[2/3] w-full overflow-hidden bg-[var(--color-contrast-bg)]">
                            <ResilientPoster
                              src={anime.cover}
                              alt={`Pôster de ${anime.titlePt}`}
                              title={anime.titlePt}
                              subtitle={anime.titleOriginal}
                              accent={anime.accentColor}
                              eager
                              className="pointer-events-none transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                            />

                            {/* Bottom scrim for legibility */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
                            />

                            {/* Top pills: Score & Year (solid high-contrast, zero backdrop-blur stall in 3D) */}
                            <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                              {anime.year ? (
                                <span className="font-mono-label rounded-full bg-black/80 px-2.5 py-1 text-[11px] font-medium text-white">
                                  {anime.year}
                                </span>
                              ) : (
                                <span />
                              )}
                              {anime.score !== null && (
                                <span
                                  className="font-mono-label inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#111314]"
                                  style={{ backgroundColor: anime.accentColor }}
                                >
                                  <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                                  {anime.score}%
                                </span>
                              )}
                            </div>

                            {/* Bottom Title + Naruto Easter Egg trigger */}
                            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4">
                              <h3 className="font-display text-lg leading-tight font-semibold text-white">
                                {anime.titlePt}
                              </h3>
                              {hasEasterEgg && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    scrollToAnime(idx);
                                    setNarutoModalOpen(true);
                                  }}
                                  className="pressable inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-[#F47521] px-3 py-1.5 text-xs font-semibold text-white shadow-md hover:bg-[#ff8534]"
                                >
                                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Ver cena favorita</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Active Anime Editorial Detail Strip (height-stabilized for 0px shift) */}
              {activeAnime && (
                <div
                  className="relative min-h-[168px] overflow-hidden rounded-2xl border bg-[var(--beyond-surface)] p-5 shadow-sm transition-colors duration-300 sm:min-h-[148px] sm:p-7"
                  style={{
                    borderColor: `${activeAnime.accentColor}55`,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 h-1 w-full transition-colors duration-300"
                    style={{ backgroundColor: activeAnime.accentColor }}
                  />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeAnime.id}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex min-w-0 flex-col gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-xl font-semibold text-[var(--beyond-text)]">
                            {activeAnime.titlePt}
                          </span>
                          <span className="font-mono-label text-xs text-[var(--beyond-muted)]">
                            · {activeAnime.titleOriginal}
                          </span>
                        </div>
                        <p className="max-w-2xl text-sm leading-6 text-[var(--beyond-muted)]">
                          {activeAnime.note}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {activeAnime.genres.map((genre) => (
                            <span
                              key={genre}
                              className="font-mono-label rounded-full border border-[var(--beyond-border)] bg-[var(--beyond-bg-elevated)] px-2.5 py-0.5 text-[11px] text-[var(--beyond-muted)]"
                            >
                              {genre}
                            </span>
                          ))}
                        </div>
                      </div>

                      {(Boolean(activeAnime.easterEggImage) || activeAnime.id.includes('naruto')) && (
                        <button
                          type="button"
                          onClick={() => setNarutoModalOpen(true)}
                          className="pressable inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#F47521] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#e56816]"
                        >
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                          <span>Ver cena favorita</span>
                        </button>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'netflix' && (
            <motion.div
              key="netflix"
              id={`${tabsId}-panel-netflix`}
              role="tabpanel"
              aria-labelledby={`${tabsId}-tab-netflix`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E50914]/12 px-3 py-1 font-mono-label text-xs font-medium text-[#E50914]">
                  <Ticket className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Cinema Ticket · Toque ou clique para virar o ingresso</span>
                </span>
              </div>

              {/* Carousel Effect #5: 3D Flip Cinema-Ticket / VHS Cards */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {ROMCOM_LIST.map((movie, idx) => {
                  const isFlipped = Boolean(flippedIds[movie.id]);
                  return (
                    <div
                      key={movie.id}
                      style={{ perspective: '1200px' }}
                      className="mx-auto h-[380px] w-full max-w-[320px] sm:max-w-none"
                    >
                      <div
                        role="button"
                        tabIndex={0}
                        aria-pressed={isFlipped}
                        aria-label={`${movie.titlePt} — ${
                          isFlipped
                            ? 'mostrando comentário, clique para voltar ao pôster'
                            : 'clique para virar o ingresso e ler o comentário'
                        }`}
                        onClick={() => toggleFlip(movie.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleFlip(movie.id);
                          }
                        }}
                        style={{
                          transformStyle: 'preserve-3d',
                          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                          transition: prefersReducedMotion
                            ? 'transform 160ms ease'
                            : 'transform 620ms cubic-bezier(0.23, 1, 0.32, 1)',
                        }}
                        className="relative h-full w-full cursor-pointer rounded-2xl focus-visible:outline-none"
                      >
                        {/* FRONT FACE — Poster + Cinema Ticket Stub */}
                        <div
                          style={{
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                          }}
                          className="editorial-card absolute inset-0 flex flex-col overflow-hidden rounded-2xl"
                        >
                          <div className="relative flex-1 overflow-hidden bg-[#161819]">
                            <ResilientPoster
                              src={movie.artwork}
                              alt={`Pôster de ${movie.titlePt}`}
                              accent="#E50914"
                              eager
                            />
                            {/* Subtle VHS scanline sheen */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 opacity-[0.05]"
                              style={{
                                backgroundImage:
                                  'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 3px)',
                              }}
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/95 via-black/55 to-transparent"
                            />
                            <div className="absolute top-3 left-3 flex items-center gap-1.5">
                              <span className="font-mono-label rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] font-medium text-white">
                                {movie.year}
                              </span>
                            </div>
                            <div className="absolute inset-x-0 bottom-0 p-3.5">
                              <h3 className="font-display text-base leading-snug font-semibold text-white drop-shadow">
                                {movie.titlePt}
                              </h3>
                              <p className="mt-0.5 text-[11px] text-white/85">{movie.vibe}</p>
                            </div>
                          </div>

                          {/* Perforated Cinema Ticket Stub */}
                          <div className="relative flex items-center justify-between border-t border-dashed border-[var(--beyond-border-strong)] bg-[var(--beyond-surface)] px-3.5 py-3">
                            <span
                              aria-hidden="true"
                              className="absolute -top-2 -left-2 h-4 w-4 rounded-full border border-[var(--beyond-border)] bg-[var(--beyond-bg)]"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute -top-2 -right-2 h-4 w-4 rounded-full border border-[var(--beyond-border)] bg-[var(--beyond-bg)]"
                            />
                            <div className="flex flex-col">
                              <span className="font-mono-label text-[10px] font-semibold tracking-wider uppercase text-[#E50914]">
                                ADMIT ONE · #{String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="text-[11px] text-[var(--beyond-muted)]">
                                Virar ingresso
                              </span>
                            </div>
                            <RotateCw
                              className="h-4 w-4 text-[var(--beyond-muted)]"
                              aria-hidden="true"
                            />
                          </div>
                        </div>

                        {/* BACK FACE — André's Commentary */}
                        <div
                          style={{
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)',
                          }}
                          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E50914]/35 bg-[var(--color-contrast-bg)] p-5 text-[var(--color-contrast-text)] shadow-[var(--shadow-card-hover)]"
                        >
                          <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                              <span className="font-mono-label text-[10px] font-semibold tracking-widest uppercase text-[#ff5c66]">
                                PLOT TWIST · ROM-COM
                              </span>
                              <span className="font-mono-label text-[10px] text-white/55">
                                {movie.year}
                              </span>
                            </div>

                            <div>
                              <h3 className="font-display text-lg leading-tight font-semibold text-white">
                                {movie.titlePt}
                              </h3>
                              <p className="mt-0.5 font-mono-label text-[11px] text-white/55">
                                {movie.titleOriginal}
                              </p>
                            </div>

                            <p className="text-sm leading-6 text-white/85">{movie.note}</p>
                          </div>

                          <div className="flex items-center justify-between gap-2 border-t border-dashed border-white/15 pt-3">
                            {movie.url ? (
                              <a
                                href={movie.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#ff6b73] hover:underline"
                              >
                                <span>Ver título</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                            ) : (
                              <span className="font-mono-label text-[11px] text-white/55">
                                {movie.vibe}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 font-mono-label text-[10px] text-white/60">
                              <RotateCw className="h-3 w-3" aria-hidden="true" />
                              Voltar
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'youtube' && (
            <motion.div
              key="youtube"
              id={`${tabsId}-panel-youtube`}
              role="tabpanel"
              aria-labelledby={`${tabsId}-tab-youtube`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="grid gap-6 lg:grid-cols-[1.2fr_1fr]"
            >
              {/* Group 1: Tech & Hardware */}
              <div className="flex flex-col gap-4 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-subtle)]/70 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                      <Cpu className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
                        Tech & Hardware
                      </h3>
                      <p className="text-xs text-[var(--color-muted)]">
                        Benchmarks, PC building e ecossistema open-source
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-label text-xs text-[var(--color-muted)]">
                    {techChannels.length} canais
                  </span>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-1">
                  {techChannels.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onPointerMove={handleSpotlightMove}
                      className="editorial-card editorial-card-interactive spotlight-card group relative flex flex-col justify-between gap-3 rounded-2xl p-5"
                    >
                      <div className="relative z-10 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                            style={{ backgroundColor: channel.accent }}
                          >
                            <Youtube className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <h4 className="font-display text-lg font-semibold text-[var(--color-text)]">
                              {channel.name}
                            </h4>
                            <span className="font-mono-label text-xs text-[var(--color-muted)]">
                              {channel.handle}
                            </span>
                          </div>
                        </div>
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)]">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="relative z-10 text-sm leading-6 text-[var(--color-muted)]">
                        {channel.description}
                      </p>
                    </a>
                  ))}
                </div>
              </div>

              {/* Group 2: Economia & Finanças */}
              <div className="flex flex-col gap-4 rounded-3xl border border-[var(--color-border)] bg-[var(--color-contrast-bg)] p-5 text-[var(--color-contrast-text)] sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <TrendingUp className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        Economia & Finanças
                      </h3>
                      <p className="text-xs text-[var(--color-contrast-muted)]">
                        Macroeconomia, juros, ciclos e leitura de mercado
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-label text-xs text-[var(--color-contrast-muted)]">
                    {financeChannels.length} canais
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3.5">
                  {financeChannels.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onPointerMove={handleSpotlightMove}
                      className="spotlight-card group relative flex flex-1 flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[var(--color-contrast-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25"
                    >
                      <div className="relative z-10 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                            style={{ backgroundColor: channel.accent }}
                          >
                            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                          </span>
                          <div>
                            <h4 className="font-display text-lg font-semibold text-white">
                              {channel.name}
                            </h4>
                            <span className="font-mono-label text-xs text-[var(--color-contrast-muted)]">
                              {channel.handle}
                            </span>
                          </div>
                        </div>
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-emerald-300/60 group-hover:text-emerald-300">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="relative z-10 text-sm leading-6 text-[var(--color-contrast-muted)]">
                        {channel.description}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 06-modal — Naruto Shippuden Special Easter Egg Modal */}
      <AnimatePresence>
        {narutoModalOpen && (
          <motion.div
            key="naruto-easter-egg-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="naruto-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setNarutoModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 16 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 10 }
              }
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#e4865d]/35 bg-[#141517] text-[#F5F3EE] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setNarutoModalOpen(false)}
                aria-label="Fechar cena favorita"
                className="pressable absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md hover:bg-black/80"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={
                    narutoItem?.easterEggImage ??
                    '/imagens/alem-do-codigo/anime-naruto-itachi.webp'
                  }
                  alt="Itachi e Sasuke em Naruto Shippuden — cena favorita do André"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141517] via-[#141517]/50 to-transparent"
                />
                <span className="font-mono-label absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#F47521] px-3 py-1 text-[11px] font-semibold text-white shadow-md">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Easter Egg · Naruto Shippuden
                </span>
              </div>

              <div className="flex flex-col gap-3 p-6 sm:p-7">
                <h3
                  id="naruto-modal-title"
                  className="font-display text-2xl font-semibold tracking-tight text-white"
                >
                  Itachi & Sasuke: a cena que mora na memória
                </h3>
                <blockquote className="border-l-2 border-[#F47521] pl-4 text-base leading-7 text-white/85 italic">
                  {narutoItem?.easterEggQuote ??
                    '“Você não tem que me perdoar... Não importa o que você decida fazer a partir de agora, eu sempre vou te amar.”'}
                </blockquote>
                <p className="text-xs leading-5 text-white/55">
                  Print guardado no meu celular há anos, de um dos momentos mais marcantes dos
                  animes.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
