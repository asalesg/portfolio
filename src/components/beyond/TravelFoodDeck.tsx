'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  GalleryHorizontalEnd,
  Layers,
  MapPin,
  Shuffle,
  Sparkles,
  Stamp,
  Utensils,
  Palette,
} from 'lucide-react';
import { TRAVEL_FOOD_ITEMS, type TravelFoodItem } from '@/data/beyondCode';

type ViewMode = 'stack' | 'coverflow';
type CategoryFilter = 'all' | TravelFoodItem['category'];

const CATEGORY_FILTERS: {
  id: CategoryFilter;
  label: string;
  stampCode: string;
  icon: typeof Compass;
}[] = [
  { id: 'all', label: 'Tudo', stampCode: 'ALL', icon: Stamp },
  { id: 'mexico', label: 'México', stampCode: 'MEX', icon: Compass },
  { id: 'gastronomia', label: 'Gastronomia', stampCode: 'FOOD', icon: Utensils },
  { id: 'arte', label: 'Arte & Exposições', stampCode: 'ART', icon: Palette },
];

const CATEGORY_LABELS: Record<TravelFoodItem['category'], string> = {
  mexico: 'México',
  gastronomia: 'Gastronomia',
  arte: 'Arte & Exposições',
};

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface DraggablePolaroidProps {
  item: TravelFoodItem;
  isTop: boolean;
  stackDepth: number;
  direction: 1 | -1;
  reducedMotion: boolean;
  onThrow: (direction: 1 | -1) => void;
}

function DraggablePolaroid({
  item,
  isTop,
  stackDepth,
  direction,
  reducedMotion,
  onThrow,
}: DraggablePolaroidProps) {
  const x = useMotionValue(0);
  const dragRotate = useTransform(x, [-220, 0, 120], [-14, 0, 5]);
  const dragOpacity = useTransform(x, [-280, -170, 0, 120], [0.5, 0.96, 1, 1]);

  useEffect(() => {
    if (!isTop) {
      x.set(0);
    }
  }, [isTop, x]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const offsetThreshold = 62;
    const velocityThreshold = 320;
    if (info.offset.x < -offsetThreshold || info.velocity.x < -velocityThreshold) {
      onThrow(1);
    } else if (info.offset.x > offsetThreshold || info.velocity.x > velocityThreshold) {
      onThrow(-1);
    }
  };

  const depthScale = Math.max(0.86, 1 - stackDepth * 0.045);
  const depthY = stackDepth * 12;
  const depthX = stackDepth % 2 === 0 ? stackDepth * 4 : -stackDepth * 5;
  const baseRotate = isTop
    ? reducedMotion
      ? 0
      : item.rotation
    : reducedMotion
      ? 0
      : item.rotation + (stackDepth % 2 === 0 ? 2.4 : -2.6);

  const cardVariants = {
    enter: (dir: 1 | -1) => {
      if (reducedMotion) {
        return { opacity: 0, x: isTop ? 0 : depthX, y: depthY, scale: depthScale };
      }
      if (isTop && dir === -1) {
        return {
          x: -310,
          y: 12,
          rotate: item.rotation - 14,
          scale: 0.96,
          opacity: 0,
        };
      }
      return {
        x: depthX,
        y: depthY + 10,
        rotate: baseRotate,
        scale: Math.max(0.84, depthScale - 0.04),
        opacity: 0,
      };
    },
    center: {
      x: isTop ? 0 : depthX,
      y: depthY,
      rotate: baseRotate,
      scale: depthScale,
      opacity: isTop ? 1 : Math.max(0.55, 1 - stackDepth * 0.2),
    },
    exit: (dir: 1 | -1) => {
      if (reducedMotion) {
        return { opacity: 0, transition: { duration: 0.14 } };
      }
      if (dir === 1) {
        return {
          x: -340,
          y: 18,
          rotate: item.rotation - 16,
          scale: 0.94,
          opacity: 0,
          transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const },
        };
      }
      return {
        x: depthX,
        y: depthY + 10,
        scale: 0.84,
        opacity: 0,
        transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const },
      };
    },
  };

  return (
    <motion.article
      custom={direction}
      variants={cardVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      style={{ zIndex: 30 - stackDepth }}
      className="absolute inset-0 will-change-transform"
      aria-hidden={!isTop}
    >
      <motion.div
        drag={isTop ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0.85, right: 0.28 }}
        onDragEnd={isTop ? handleDragEnd : undefined}
        whileDrag={isTop && !reducedMotion ? { scale: 1.02, cursor: 'grabbing' } : undefined}
        style={
          isTop && !reducedMotion
            ? { x, rotate: dragRotate, opacity: dragOpacity }
            : isTop
              ? { x }
              : undefined
        }
        className={`flex h-full w-full flex-col rounded-[20px] border border-[#DDD7C9] bg-[#FAF8F2] p-2.5 pb-4 text-[#181A1B] shadow-[0_18px_36px_-18px_rgba(10,12,14,0.55)] will-change-transform sm:rounded-[22px] sm:p-4 sm:pb-6 ${
          isTop ? 'cursor-grab touch-pan-y select-none' : 'pointer-events-none select-none'
        }`}
      >
      {/* Photo frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#E8E3D8] ring-1 ring-black/10 sm:rounded-[14px]">
        <img
          src={item.src || item.image}
          alt={item.alt || `${item.title} · ${item.location}`}
          loading="eager"
          decoding="async"
          draggable={false}
          className="pointer-events-none h-full w-full select-none object-cover"
        />

        {/* Subtle analog film vignette */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10"
          aria-hidden="true"
        />

        {/* Passport stamp corner tag */}
        <span className="font-mono-label pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/55 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md">
          <Stamp className="h-3 w-3 text-amber-300" aria-hidden="true" />
          {item.stamp}
        </span>

        {/* Older sister warm badge */}
        {item.withSister && (
          <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-amber-200/70 bg-gradient-to-r from-amber-500/90 to-rose-500/90 px-3 py-1 text-[11px] font-semibold text-white shadow-md backdrop-blur-md">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Com a irmã mais velha ✨
          </span>
        )}
      </div>

      {/* Polaroid paper footer */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between gap-2 px-1">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-syne text-base font-bold leading-snug tracking-tight text-[#17191A] sm:text-lg">
              {item.title}
            </h3>
            <span className="font-mono-label shrink-0 rounded-md bg-[#EFECE3] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#5A5E60]">
              {CATEGORY_LABELS[item.category]}
            </span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#5B6063]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
            <span className="truncate">{item.location}</span>
          </p>
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-[#464B4E] sm:text-[13px]">
          {item.caption}
        </p>
      </div>
      </motion.div>
    </motion.article>
  );
}

export function TravelFoodDeck() {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const [mode, setMode] = useState<ViewMode>('stack');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [deck, setDeck] = useState<TravelFoodItem[]>(() => TRAVEL_FOOD_ITEMS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<1 | -1>(1);

  const swipeStartXRef = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  const counts = useMemo(() => {
    const map: Record<CategoryFilter, number> = {
      all: TRAVEL_FOOD_ITEMS.length,
      mexico: 0,
      gastronomia: 0,
      arte: 0,
    };
    for (const item of TRAVEL_FOOD_ITEMS) {
      map[item.category] += 1;
    }
    return map;
  }, []);

  const handleCategoryChange = useCallback((nextCategory: CategoryFilter) => {
    setCategory(nextCategory);
    const filtered =
      nextCategory === 'all'
        ? TRAVEL_FOOD_ITEMS
        : TRAVEL_FOOD_ITEMS.filter((item) => item.category === nextCategory);
    setDeck(filtered);
    setActiveIndex(0);
    setExitDirection(1);
  }, []);

  const total = deck.length;
  const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;
  const activeItem = deck[safeIndex] ?? deck[0];

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setExitDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setExitDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleThrow = useCallback(
    (direction: 1 | -1) => {
      if (direction === 1) {
        goNext();
      } else {
        goPrev();
      }
    },
    [goNext, goPrev],
  );

  const handleShuffle = useCallback(() => {
    if (total <= 1) return;
    setExitDirection(1);
    setDeck((prev) => shuffleArray(prev));
    setActiveIndex(0);
  }, [total]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    },
    [goNext, goPrev],
  );

  // Sync if TRAVEL_FOOD_ITEMS changes during HMR
  useEffect(() => {
    if (deck.length === 0 && TRAVEL_FOOD_ITEMS.length > 0) {
      setDeck(TRAVEL_FOOD_ITEMS);
    }
  }, [deck.length]);

  // Visible stack cards (up to 3 cards starting from safeIndex for 60fps smoothness)
  const visibleStack = useMemo(() => {
    if (total === 0) return [];
    const count = Math.min(3, total);
    const slice: { item: TravelFoodItem; depth: number }[] = [];
    for (let depth = 0; depth < count; depth += 1) {
      const idx = (safeIndex + depth) % total;
      slice.push({ item: deck[idx], depth });
    }
    return slice;
  }, [deck, safeIndex, total]);

  // Visible 3D coverflow offsets (-2, -1, 0, 1, 2)
  const coverflowCards = useMemo(() => {
    if (total === 0) return [];
    const offsets =
      total === 1
        ? [0]
        : total === 2
          ? [-1, 0]
          : total <= 4
            ? [-1, 0, 1]
            : [-2, -1, 0, 1, 2];

    const seen = new Set<string>();
    const result: { item: TravelFoodItem; offset: number; targetIndex: number }[] = [];

    for (const offset of offsets) {
      const targetIndex = (safeIndex + offset + total) % total;
      const item = deck[targetIndex];
      if (!seen.has(item.id)) {
        seen.add(item.id);
        result.push({ item, offset, targetIndex });
      }
    }
    return result;
  }, [deck, safeIndex, total]);

  const handleCoverflowPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartXRef.current = e.clientX;
    didSwipeRef.current = false;
  };

  const handleCoverflowPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null) return;
    const deltaX = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(deltaX) > 48) {
      didSwipeRef.current = true;
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  if (!activeItem) return null;

  return (
    <section
      id="viagens"
      aria-labelledby="travel-food-heading"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="mx-auto max-w-7xl px-4 py-10 outline-none sm:px-6 sm:py-12 lg:px-20 lg:py-12"
    >
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#121316] p-4 text-white shadow-2xl focus-within:ring-2 focus-within:ring-[var(--beyond-accent,#f59e0b)] sm:p-8 lg:p-10">
      {/* Header + Mode Switcher */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-amber-300">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Passaporte &amp; Sabores
            </span>
            <span className="font-mono-label text-xs text-white/50">
              {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} registros
            </span>
          </div>

          <h2
            id="travel-food-heading"
            className="font-syne mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            México, exposições &amp; boas mesas
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-white/70 sm:text-[15px]">
            Memórias fora da tela: balão em Teotihuacán, parques em Cancún, exposições imersivas e
            paradas gastronômicas, muitas delas divididas com a minha irmã mais velha.
          </p>
        </div>

        {/* 16-tabs-sliding mode switcher */}
        <div
          role="tablist"
          aria-label="Modo de visualização da galeria"
          className="inline-flex self-start rounded-2xl border border-white/15 bg-black/35 p-1.5 backdrop-blur-md lg:self-auto"
        >
          {(
            [
              { id: 'stack', label: 'Pilha Polaroid', icon: Layers },
              { id: 'coverflow', label: 'Carrossel 3D', icon: GalleryHorizontalEnd },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isSelected = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setMode(tab.id)}
                className={`pressable relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isSelected ? 'text-[#121415]' : 'text-white/70 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="travel-view-mode-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0.12 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-300 to-orange-300 shadow-[0_6px_20px_-6px_rgba(251,191,36,0.65)]"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Passport-stamp category filters */}
      <div
        role="tablist"
        aria-label="Filtrar memórias por categoria"
        className="mt-6 flex flex-wrap items-center gap-2.5 border-y border-white/10 py-4"
      >
        {CATEGORY_FILTERS.map((filter) => {
          const Icon = filter.icon;
          const isActive = category === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleCategoryChange(filter.id)}
              className={`pressable relative inline-flex items-center gap-2 rounded-full border border-dashed px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-[13px] ${
                isActive
                  ? 'border-amber-300/80 bg-amber-400/15 text-amber-200'
                  : 'border-white/15 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="travel-passport-stamp"
                  transition={
                    reducedMotion
                      ? { duration: 0.12 }
                      : { type: 'spring', stiffness: 380, damping: 30 }
                  }
                  className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-amber-300/50"
                />
              )}
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{filter.label}</span>
              <span className="font-mono-label rounded-full bg-black/30 px-1.5 py-0.5 text-[10px] text-white/75">
                {counts[filter.id]}
              </span>
            </button>
          );
        })}

        <span className="font-mono-label ml-auto hidden text-[11px] text-white/45 md:inline-block">
          Use ← → ou arraste os cards
        </span>
      </div>

      {/* Stage Area */}
      <div className="mt-5 sm:mt-7" aria-live="polite">
          {mode === 'stack' ? (
            <div
              key="mode-stack"
              className="grid w-full min-w-0 grid-cols-1 items-center gap-7 overflow-visible lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-12"
            >
              {/* Left: Draggable Polaroid Stack */}
              <div className="flex w-full min-w-0 flex-col items-center">
                <div className="relative mx-auto h-[345px] w-full max-w-[270px] sm:h-[455px] sm:max-w-[400px]">
                  <AnimatePresence initial={false} custom={exitDirection}>
                    {visibleStack
                      .slice()
                      .reverse()
                      .map(({ item, depth }) => (
                        <DraggablePolaroid
                          key={item.id}
                          item={item}
                          isTop={depth === 0}
                          stackDepth={depth}
                          direction={exitDirection}
                          reducedMotion={reducedMotion}
                          onThrow={handleThrow}
                        />
                      ))}
                  </AnimatePresence>
                </div>

                {/* Tactile Stack Controls — fits cleanly on one centered row on 360px phones */}
                <div className="mt-6 flex w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="pressable inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:border-white/30 hover:bg-white/[0.11] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs"
                    aria-label="Foto anterior"
                  >
                    <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    Anterior
                  </button>

                  <button
                    type="button"
                    onClick={handleShuffle}
                    className="pressable inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/15 px-2.5 py-1.5 text-[11px] font-semibold text-amber-200 hover:border-amber-300/60 hover:bg-amber-400/20 sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs"
                    aria-label="Embaralhar pilha de fotos"
                  >
                    <Shuffle className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    Embaralhar
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    className="pressable inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:border-white/30 hover:bg-white/[0.11] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-xs"
                    aria-label="Próxima foto"
                  >
                    Próxima
                    <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right: Editorial Field Note for the active Polaroid */}
              <div className="flex w-full min-w-0 flex-col gap-5 overflow-hidden rounded-2xl border border-white/10 bg-black/25 p-4 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-label inline-flex items-center gap-2 rounded-lg border border-dashed border-amber-300/40 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                    <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
                    Carimbo · {activeItem.stamp}
                  </span>

                  <span className="font-mono-label text-xs text-white/50">
                    {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                </div>

                <div>
                  <h3 className="font-syne text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-amber-300/90">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {activeItem.location}
                  </p>
                </div>

                {activeItem.withSister && (
                  <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-amber-300/35 bg-gradient-to-r from-amber-500/20 to-rose-500/20 px-3.5 py-2 text-xs font-semibold text-amber-100">
                    <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    Com a irmã mais velha ✨ Companhia fixa nas melhores viagens
                  </div>
                )}

                <p className="text-sm leading-7 text-white/80 sm:text-[15px]">
                  {activeItem.caption}
                </p>

                {/* Quick jump filmstrip */}
                <div className="w-full min-w-0 overflow-hidden border-t border-white/10 pt-4">
                  <div className="mb-2.5 flex items-center justify-between text-[11px] text-white/50">
                    <span className="font-mono-label uppercase tracking-wider">
                      Acesso rápido da pilha
                    </span>
                    <span>Arraste para a esquerda (próxima) ou direita (anterior)</span>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {deck.map((item, idx) => {
                      const isCurrent = idx === safeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setExitDirection(idx >= safeIndex ? 1 : -1);
                            setActiveIndex(idx);
                          }}
                          aria-label={`Ver ${item.title}`}
                          aria-current={isCurrent ? 'true' : undefined}
                          className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border transition-all ${
                            isCurrent
                              ? 'scale-105 border-amber-300 ring-2 ring-amber-300/40'
                              : 'border-white/15 opacity-55 hover:opacity-95'
                          }`}
                        >
                          <img
                            src={(item.src || item.image).replace(
                              '/imagens/alem-do-codigo/',
                              '/imagens/alem-do-codigo/thumbs/'
                            )}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Mode B: 3D Depth Coverflow Carousel */
            <div
              key="mode-coverflow"
              className="flex flex-col items-center"
            >
              {/* 3D Perspective Stage */}
              <div
                onPointerDown={handleCoverflowPointerDown}
                onPointerUp={handleCoverflowPointerUp}
                style={{ perspective: '1200px' }}
                className="relative flex h-[380px] w-full touch-pan-y select-none items-center justify-center overflow-hidden sm:h-[440px]"
              >
                <div
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative flex h-full w-full items-center justify-center"
                >
                  {coverflowCards.map(({ item, offset, targetIndex }) => {
                    const absOffset = Math.abs(offset);
                    const isCenter = offset === 0;
                    const translateX =
                      offset === 0
                        ? 0
                        : offset === 1
                          ? 155
                          : offset === -1
                            ? -155
                            : offset === 2
                              ? 280
                              : -280;
                    const rotateY = reducedMotion
                      ? 0
                      : offset === 0
                        ? 0
                        : offset > 0
                          ? -26 - (absOffset - 1) * 8
                          : 26 + (absOffset - 1) * 8;
                    const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.68;
                    const zTranslate = reducedMotion
                      ? 0
                      : isCenter
                        ? 40
                        : absOffset === 1
                          ? -65
                          : -140;
                    const opacity = isCenter ? 1 : absOffset === 1 ? 0.78 : 0.35;

                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          // Um arraste também dispara click no card; não avançar duas vezes.
                          if (didSwipeRef.current) {
                            didSwipeRef.current = false;
                            return;
                          }
                          if (!isCenter) {
                            setExitDirection(offset > 0 ? 1 : -1);
                            setActiveIndex(targetIndex);
                          }
                        }}
                        initial={false}
                        animate={{
                          x: translateX,
                          z: zTranslate,
                          rotateY,
                          scale,
                          opacity,
                        }}
                        transition={
                          reducedMotion
                            ? { duration: 0.14 }
                            : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
                        }
                        style={{
                          zIndex: 30 - absOffset * 10,
                          transformStyle: 'preserve-3d',
                        }}
                        aria-label={
                          isCenter
                            ? `${item.title} (selecionado)`
                            : `Focar ${item.title}`
                        }
                        className={`group absolute w-[248px] overflow-hidden rounded-2xl border text-left transition-shadow sm:w-[320px] ${
                          isCenter
                            ? 'cursor-default border-amber-300/60 bg-[#171A1D] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.85)]'
                            : 'cursor-pointer border-white/15 bg-[#14171A] shadow-[0_14px_30px_-16px_rgba(0,0,0,0.75)] hover:border-white/35'
                        }`}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/40">
                          <img
                            src={item.src || item.image}
                            alt={item.alt || `${item.title} · ${item.location}`}
                            loading="eager"
                            decoding="async"
                            draggable={false}
                            className={`pointer-events-none h-full w-full select-none object-cover transition-transform duration-500 ${
                              isCenter ? 'scale-100' : 'scale-105 group-hover:scale-100'
                            }`}
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
                            aria-hidden="true"
                          />

                          <span className="font-mono-label absolute left-3 top-3 rounded-full border border-white/20 bg-black/55 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-amber-200 backdrop-blur-md">
                            {item.stamp}
                          </span>

                          {item.withSister && (
                            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full border border-amber-200/60 bg-gradient-to-r from-amber-500/90 to-rose-500/90 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow">
                              <Sparkles className="h-3 w-3" aria-hidden="true" />
                              Com a irmã mais velha ✨
                            </span>
                          )}
                        </div>

                        <div className="p-4">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-syne truncate text-base font-bold text-white">
                              {item.title}
                            </h3>
                            <span className="font-mono-label shrink-0 text-[10px] uppercase tracking-wider text-amber-300/80">
                              {CATEGORY_LABELS[item.category]}
                            </span>
                          </div>
                          <p className="mt-1 flex items-center gap-1 text-xs text-white/60">
                            <MapPin className="h-3 w-3 shrink-0 text-amber-400" aria-hidden="true" />
                            <span className="truncate">{item.location}</span>
                          </p>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/75">
                            {item.caption}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Coverflow Controls + Stretching Active Pagination Dot Indicator */}
              <div className="mt-4 flex flex-col items-center gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Card anterior no carrossel 3D"
                    className="pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white hover:border-amber-300/50 hover:bg-white/[0.12]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  {/* Stretching pagination dots */}
                  <div
                    className="flex max-w-[260px] flex-wrap items-center justify-center gap-1.5 sm:max-w-[420px]"
                    role="tablist"
                    aria-label="Selecionar slide do carrossel 3D"
                  >
                    {deck.map((item, idx) => {
                      const isActive = idx === safeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Slide ${idx + 1}: ${item.title}`}
                          onClick={() => {
                            setExitDirection(idx >= safeIndex ? 1 : -1);
                            setActiveIndex(idx);
                          }}
                          className="group py-1.5"
                        >
                          <motion.span
                            animate={{
                              width: isActive ? 28 : 8,
                              backgroundColor: isActive
                                ? 'rgb(252, 211, 77)'
                                : 'rgba(255, 255, 255, 0.25)',
                            }}
                            transition={
                              reducedMotion
                                ? { duration: 0.12 }
                                : { type: 'spring', stiffness: 420, damping: 28 }
                            }
                            className="block h-2 rounded-full group-hover:bg-white/60"
                          />
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Próximo card no carrossel 3D"
                    className="pressable inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white hover:border-amber-300/50 hover:bg-white/[0.12]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}
      </div>
      </div>
    </section>
  );
}
