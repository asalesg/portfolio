'use client';

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { ChevronLeft, ChevronRight, Film, Shuffle } from 'lucide-react';

export interface PosterDeckItem {
  id: string;
  title: string;
  poster: string;
  accent: string;
  /** Selo curto no canto superior esquerdo do pôster (ano, por exemplo). */
  cornerLabel?: string;
  /** Linha pequena abaixo do título, dentro do pôster. */
  caption?: string;
}

const POSTERS_DIR = '/imagens/alem-do-codigo/posters/';
const THUMBS_DIR = '/imagens/alem-do-codigo/thumbs/posters/';

/** Miniatura leve do pôster, gerada em public/imagens/alem-do-codigo/thumbs/posters. */
export function posterThumb(src: string): string {
  return src.startsWith(POSTERS_DIR) ? src.replace(POSTERS_DIR, THUMBS_DIR) : src;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function ResilientPoster({
  src,
  alt,
  accent,
  eager = false,
  className = '',
}: {
  src: string;
  alt: string;
  accent: string;
  eager?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className="flex h-full w-full items-center justify-center p-4 text-white"
        style={{ background: `linear-gradient(145deg, ${accent}cc 0%, #161819 100%)` }}
      >
        <Film className="h-9 w-9 opacity-35" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

interface DeckCardProps {
  item: PosterDeckItem;
  isTop: boolean;
  depth: number;
  direction: 1 | -1;
  reducedMotion: boolean;
  onThrow: (direction: 1 | -1) => void;
}

function DeckCard({ item, isTop, depth, direction, reducedMotion, onThrow }: DeckCardProps) {
  const x = useMotionValue(0);
  const dragRotate = useTransform(x, [-220, 0, 220], [-12, 0, 12]);
  const dragOpacity = useTransform(x, [-280, -170, 0, 170, 280], [0.5, 0.96, 1, 0.96, 0.5]);

  useEffect(() => {
    if (!isTop) x.set(0);
  }, [isTop, x]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -62 || info.velocity.x < -320) onThrow(1);
    else if (info.offset.x > 62 || info.velocity.x > 320) onThrow(-1);
  };

  // As cartas de trás aparecem à direita, como uma pilha de pôsteres.
  const restX = depth * 16;
  const restY = depth * 9;
  const restScale = 1 - depth * 0.05;
  const restRotate = reducedMotion ? 0 : depth * 2.2;

  const variants = {
    enter: (dir: 1 | -1) => {
      if (reducedMotion) return { opacity: 0, x: restX, y: restY, scale: restScale };
      if (isTop && dir === -1) {
        return { x: -280, y: 10, rotate: -12, scale: 0.96, opacity: 0 };
      }
      return { x: restX + 14, y: restY + 8, rotate: restRotate, scale: restScale - 0.04, opacity: 0 };
    },
    center: {
      x: restX,
      y: restY,
      rotate: restRotate,
      scale: restScale,
      opacity: isTop ? 1 : Math.max(0.5, 1 - depth * 0.22),
    },
    exit: (dir: 1 | -1) => {
      if (reducedMotion) return { opacity: 0, transition: { duration: 0.14 } };
      if (dir === 1) {
        return {
          x: -300,
          y: 14,
          rotate: -14,
          scale: 0.94,
          opacity: 0,
          transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const },
        };
      }
      return {
        x: restX + 14,
        y: restY + 8,
        scale: restScale - 0.04,
        opacity: 0,
        transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const },
      };
    },
  };

  return (
    <motion.article
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      style={{ zIndex: 30 - depth }}
      className="absolute inset-0 will-change-transform"
      aria-hidden={!isTop}
    >
      <motion.div
        drag={isTop ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.8}
        onDragEnd={isTop ? handleDragEnd : undefined}
        style={
          isTop && !reducedMotion
            ? { x, rotate: dragRotate, opacity: dragOpacity, borderColor: item.accent }
            : isTop
              ? { x, borderColor: item.accent }
              : undefined
        }
        className={`relative h-full w-full overflow-hidden rounded-2xl border bg-[#161819] shadow-[0_18px_36px_-18px_rgba(10,12,14,0.6)] will-change-transform ${
          isTop
            ? 'cursor-grab touch-pan-y select-none active:cursor-grabbing'
            : 'pointer-events-none border-white/10 select-none'
        }`}
      >
        <ResilientPoster
          src={item.poster}
          alt={isTop ? `Pôster de ${item.title}` : ''}
          accent={item.accent}
          eager
          className="pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
        />
        {item.cornerLabel && (
          <span className="font-mono-label pointer-events-none absolute top-3 left-3 rounded-full bg-black/80 px-2.5 py-1 text-[11px] font-medium text-white">
            {item.cornerLabel}
          </span>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
          <p className="font-display line-clamp-2 text-base leading-tight font-semibold text-white sm:text-lg">
            {item.title}
          </p>
          {item.caption && <p className="mt-1 truncate text-[11px] text-white/80">{item.caption}</p>}
        </div>
      </motion.div>
    </motion.article>
  );
}

interface PosterDeckProps<T extends PosterDeckItem> {
  items: T[];
  /** Cor da plataforma, usada nos destaques dos controles. */
  accent: string;
  /** Rótulos dos botões, por exemplo "Anime anterior" e "Próximo anime". */
  prevLabel: string;
  nextLabel: string;
  /** Nome do grupo para leitores de tela, por exemplo "animes". */
  groupLabel: string;
  /** Conteúdo do painel ao lado da pilha, para o item em destaque. */
  children: (item: T) => ReactNode;
}

/**
 * Pilha de pôsteres no mesmo estilo do carrossel de viagens: só três cartas
 * ficam montadas por vez, a troca é por arraste, setas, botões ou miniaturas,
 * e nada depende de rolagem ou de cálculo a cada quadro.
 */
export function PosterDeck<T extends PosterDeckItem>({
  items,
  accent,
  prevLabel,
  nextLabel,
  groupLabel,
  children,
}: PosterDeckProps<T>) {
  const reducedMotion = Boolean(useReducedMotion());
  const [deck, setDeck] = useState<T[]>(items);
  // Posição sem limite: a volta completa entra na chave da carta, para que uma
  // carta que ainda está saindo nunca seja reaproveitada ao reaparecer.
  const [activeIndex, setActiveIndex] = useState(0);
  const [generation, setGeneration] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const total = deck.length;
  const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;
  const activeItem = deck[safeIndex];

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => prev + 1);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => prev - 1);
  }, [total]);

  const handleThrow = useCallback(
    (dir: 1 | -1) => {
      if (dir === 1) goNext();
      else goPrev();
    },
    [goNext, goPrev],
  );

  const handleShuffle = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setDeck((prev) => shuffleArray(prev));
    setActiveIndex(0);
    setGeneration((prev) => prev + 1);
  }, [total]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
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

  const visibleStack = useMemo(() => {
    const count = Math.min(3, total);
    const slice: { item: T; depth: number; key: string }[] = [];
    for (let depth = 0; depth < count; depth += 1) {
      const position = activeIndex + depth;
      const item = deck[((position % total) + total) % total];
      slice.push({ item, depth, key: `${item.id}:${generation}:${Math.floor(position / total)}` });
    }
    return slice;
  }, [activeIndex, deck, generation, total]);

  if (!activeItem) return null;

  const controlClass =
    'pressable inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--beyond-border)] bg-[var(--beyond-surface)] px-3 py-2 text-xs font-semibold text-[var(--beyond-text)] hover:border-[var(--beyond-border-strong)] sm:gap-1.5 sm:px-4';

  return (
    <div
      role="group"
      aria-label={`Carrossel de ${groupLabel}: arraste o pôster ou use as setas do teclado`}
      onKeyDown={handleKeyDown}
      className="grid w-full min-w-0 grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-12"
    >
      {/* Pilha de pôsteres */}
      <div className="flex w-full min-w-0 flex-col items-center">
        <div className="relative h-[315px] w-[210px] -translate-x-4 sm:h-[405px] sm:w-[270px]">
          <AnimatePresence initial={false} custom={direction}>
            {visibleStack
              .slice()
              .reverse()
              .map(({ item, depth, key }) => (
                <DeckCard
                  key={key}
                  item={item}
                  isTop={depth === 0}
                  depth={depth}
                  direction={direction}
                  reducedMotion={reducedMotion}
                  onThrow={handleThrow}
                />
              ))}
          </AnimatePresence>
        </div>

        <div className="mt-9 flex w-full flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={goPrev} aria-label={prevLabel} className={controlClass}>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Anterior
          </button>
          <button
            type="button"
            onClick={handleShuffle}
            aria-label={`Embaralhar ${groupLabel}`}
            className="pressable inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-2 text-xs font-semibold text-[var(--beyond-text)] sm:gap-1.5 sm:px-4"
            style={{
              borderColor: `${accent}73`,
              backgroundColor: `color-mix(in srgb, ${accent} 14%, transparent)`,
            }}
          >
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            Embaralhar
          </button>
          <button type="button" onClick={goNext} aria-label={nextLabel} className={controlClass}>
            Próxima
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Painel do item em destaque */}
      <div
        className="relative flex w-full min-w-0 flex-col gap-5 overflow-hidden rounded-2xl border bg-[var(--beyond-surface)] p-5 shadow-sm transition-colors duration-300 sm:p-7"
        style={{ borderColor: `${activeItem.accent}66` }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-1 w-full transition-colors duration-300"
          style={{ backgroundColor: activeItem.accent }}
        />

        <div aria-live="polite" className="min-h-[236px] sm:min-h-[212px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeItem.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              {children(activeItem)}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="border-t border-[var(--beyond-border)] pt-4">
          <div className="mb-2.5 flex items-center justify-between gap-2 text-[11px] text-[var(--beyond-muted)]">
            <span className="font-mono-label tracking-wider uppercase">Acesso rápido</span>
            <span className="font-mono-label">
              {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {deck.map((item, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (isCurrent) return;
                    setDirection(idx >= safeIndex ? 1 : -1);
                    setActiveIndex(idx);
                    setGeneration((prev) => prev + 1);
                  }}
                  title={item.title}
                  aria-label={`Ver ${item.title}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`relative h-[60px] w-10 shrink-0 cursor-pointer overflow-hidden rounded-md border transition-[opacity,transform] duration-200 ${
                    isCurrent
                      ? 'scale-105 opacity-100'
                      : 'border-[var(--beyond-border)] opacity-55 hover:opacity-100'
                  }`}
                  style={
                    isCurrent
                      ? { borderColor: item.accent, boxShadow: `0 0 0 2px ${item.accent}66` }
                      : undefined
                  }
                >
                  <img
                    src={posterThumb(item.poster)}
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
  );
}
