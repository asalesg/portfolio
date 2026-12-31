'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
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

/**
 * Título que sobe palavra por palavra de trás de uma máscara. Use dentro de um
 * bloco que remonta a cada item (o painel do PosterDeck já faz isso).
 */
export function RevealText({ text }: { text: string }) {
  const reducedMotion = Boolean(useReducedMotion());
  if (reducedMotion) return <>{text}</>;
  const words = text.split(' ');
  return (
    <>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '112%', rotate: 4 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.55, delay: 0.05 + idx * 0.045, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </>
  );
}

/** Quantas cartas ficam montadas de cada lado da central (a última é invisível). */
const SIDE_CARDS = 3;

interface ArcCardProps {
  item: PosterDeckItem;
  offset: number;
  step: number;
  reducedMotion: boolean;
  onSelect: () => void;
}

function ArcCard({ item, offset, step, reducedMotion, onSelect }: ArcCardProps) {
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const abs = Math.abs(offset);
  const isCenter = offset === 0;

  // Inclinação e brilho seguem o mouse direto no estilo, sem renderizar de novo.
  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = tiltRef.current;
    if (!el || !isCenter || reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.transform = `rotateX(${((0.5 - py) * 12).toFixed(2)}deg) rotateY(${((px - 0.5) * 14).toFixed(2)}deg)`;
    el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-o', '1');
  };

  const resetTilt = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.transform = '';
    el.style.setProperty('--glare-o', '0');
  };

  useEffect(() => {
    if (!isCenter) resetTilt();
  }, [isCenter]);

  // Arco: as cartas laterais giram para dentro e recuam, como num carrossel curvo.
  const target = {
    x: offset * step * (1 - abs * 0.06),
    z: reducedMotion ? 0 : -abs * 150,
    rotateY: reducedMotion ? 0 : -offset * 26,
    scale: 1 - abs * 0.09,
    opacity: abs === 0 ? 1 : abs === 1 ? 0.9 : abs === 2 ? 0.45 : 0,
  };

  return (
    <motion.button
      type="button"
      data-center={isCenter ? 'true' : undefined}
      tabIndex={abs > 2 ? -1 : 0}
      aria-hidden={abs > 2 ? true : undefined}
      aria-label={isCenter ? `${item.title} (em destaque)` : `Ver ${item.title}`}
      aria-current={isCenter ? 'true' : undefined}
      onClick={onSelect}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      initial={{ ...target, opacity: 0, scale: target.scale * 0.86 }}
      animate={target}
      transition={
        reducedMotion
          ? { duration: 0.14 }
          : { type: 'spring', stiffness: 210, damping: 27, mass: 0.9 }
      }
      style={{ zIndex: 10 - abs, transformStyle: 'preserve-3d', pointerEvents: abs > 2 ? 'none' : undefined }}
      className={`absolute top-1/2 left-1/2 -mt-[150px] -ml-[100px] h-[300px] w-[200px] rounded-2xl text-left will-change-transform focus-visible:outline-none sm:-mt-[195px] sm:-ml-[130px] sm:h-[390px] sm:w-[260px] ${
        isCenter ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
      }`}
    >
      <div
        ref={tiltRef}
        className="relative h-full w-full overflow-hidden rounded-2xl border bg-[#161819] transition-[transform,box-shadow,border-color] duration-300 ease-out"
        style={{
          borderColor: isCenter ? item.accent : 'rgba(255,255,255,0.12)',
          boxShadow: isCenter
            ? `0 30px 60px -28px ${item.accent}, 0 18px 36px -18px rgba(10,12,14,0.7)`
            : '0 14px 28px -18px rgba(10,12,14,0.6)',
        }}
      >
        <ResilientPoster
          src={item.poster}
          alt=""
          accent={item.accent}
          eager
          className="pointer-events-none select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
        />
        {/* Brilho que acompanha o mouse na carta central */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-opacity duration-300"
          style={{
            opacity: 'var(--glare-o, 0)',
            background:
              'radial-gradient(260px circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.85), transparent 65%)',
          }}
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
      </div>
    </motion.button>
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
  /** Conteúdo do painel abaixo do carrossel, para o item em destaque. */
  children: (item: T) => ReactNode;
}

/**
 * Carrossel em arco 3D. Só sete cartas ficam montadas, a troca é por estado
 * (arraste, setas, botões, clique ou miniaturas) e cada movimento anima apenas
 * transform e opacity com mola, sem depender de rolagem.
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
  // Posição sem limite: a volta completa entra na chave da carta, para que a
  // mesma carta possa sair por um lado e voltar pelo outro sem atravessar o palco.
  const [activeIndex, setActiveIndex] = useState(0);
  const [step, setStep] = useState(190);
  const trackX = useMotionValue(0);
  const didPanRef = useRef(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 640px)');
    const sync = () => setStep(query.matches ? 190 : 138);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const total = deck.length;
  const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;
  const activeItem = deck[safeIndex];

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => prev + 1);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => prev - 1);
  }, [total]);

  const handleShuffle = useCallback(() => {
    if (total <= 1) return;
    setDeck((prev) => shuffleArray(prev));
    setActiveIndex(0);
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

  const handlePan = (_event: PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 6) didPanRef.current = true;
    if (!reducedMotion) trackX.set(info.offset.x * 0.4);
  };

  const handlePanEnd = (_event: PointerEvent, info: PanInfo) => {
    animate(trackX, 0, { type: 'spring', stiffness: 260, damping: 30 });
    if (info.offset.x < -56 || info.velocity.x < -380) goNext();
    else if (info.offset.x > 56 || info.velocity.x > 380) goPrev();
    // O clique que vem logo depois do arraste não deve selecionar outra carta.
    window.setTimeout(() => {
      didPanRef.current = false;
    }, 60);
  };

  const visibleCards = useMemo(() => {
    if (total === 0) return [];
    const side = Math.min(SIDE_CARDS, Math.floor((total - 1) / 2));
    const cards: { item: T; offset: number; key: string }[] = [];
    for (let offset = -side; offset <= side; offset += 1) {
      const position = activeIndex + offset;
      const item = deck[((position % total) + total) % total];
      cards.push({ item, offset, key: `${item.id}:${Math.floor(position / total)}` });
    }
    return cards;
  }, [activeIndex, deck, total]);

  if (!activeItem) return null;

  const controlClass =
    'pressable inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--beyond-border)] bg-[var(--beyond-surface)] px-3 py-2 text-xs font-semibold text-[var(--beyond-text)] hover:border-[var(--beyond-border-strong)] sm:gap-1.5 sm:px-4';

  return (
    <div
      role="group"
      aria-label={`Carrossel de ${groupLabel}: arraste os pôsteres ou use as setas do teclado`}
      onKeyDown={handleKeyDown}
      className="flex w-full min-w-0 flex-col gap-6"
    >
      {/* Palco em arco */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 bottom-6 rounded-[2rem] opacity-30 transition-[background] duration-700"
          style={{
            background: `radial-gradient(ellipse 46% 60% at 50% 50%, ${activeItem.accent}, transparent 72%)`,
          }}
        />
        <motion.div
          onPan={handlePan}
          onPanEnd={handlePanEnd}
          style={{ perspective: '1300px' }}
          className="relative h-[350px] w-full touch-pan-y overflow-hidden select-none sm:h-[450px]"
        >
          <motion.div
            style={{ x: trackX, transformStyle: 'preserve-3d' }}
            className="absolute inset-0"
          >
            {visibleCards.map(({ item, offset, key }) => (
              <ArcCard
                key={key}
                item={item}
                offset={offset}
                step={step}
                reducedMotion={reducedMotion}
                onSelect={() => {
                  if (didPanRef.current) return;
                  if (offset !== 0) setActiveIndex((prev) => prev + offset);
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="flex w-full flex-wrap items-center justify-center gap-2">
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

      {/* Painel do item em destaque */}
      <div
        className="relative grid w-full min-w-0 gap-6 overflow-hidden rounded-2xl border bg-[var(--beyond-surface)] p-5 shadow-sm transition-colors duration-500 sm:p-7 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-10"
        style={{ borderColor: `${activeItem.accent}66` }}
      >
        <motion.div
          key={activeItem.id}
          aria-hidden="true"
          initial={reducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute top-0 left-0 h-1 w-full origin-left"
          style={{ backgroundColor: activeItem.accent }}
        />

        <div aria-live="polite" className="min-h-[236px] sm:min-h-[200px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeItem.id}
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {children(activeItem)}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="border-t border-[var(--beyond-border)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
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
                    // Vai pelo caminho mais curto, para a esquerda ou para a direita.
                    let delta = idx - safeIndex;
                    if (delta > total / 2) delta -= total;
                    if (delta < -total / 2) delta += total;
                    setActiveIndex((prev) => prev + delta);
                  }}
                  title={item.title}
                  aria-label={`Ir para ${item.title}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`relative h-[60px] w-10 shrink-0 cursor-pointer overflow-hidden rounded-md border transition-[opacity,transform] duration-200 ${
                    isCurrent
                      ? 'scale-105 opacity-100'
                      : 'border-[var(--beyond-border)] opacity-55 hover:-translate-y-0.5 hover:opacity-100'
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
