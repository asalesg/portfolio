'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MoveHorizontal, RotateCw, Sparkles, X, ZoomIn } from 'lucide-react';
import { useModal } from '@/components/useModal';
import {
  LEIA_MEMORIAL_SLIDES,
  TATTOO_TRIBUTE,
} from '@/data/beyondCode';

interface HuicholPhotoItem {
  image: string;
  title: string;
  caption: string;
}

/* -------------------------------------------------------------------------- */
/* Huichol Helmet Flip / Zoom Card                                            */
/* -------------------------------------------------------------------------- */
function HuicholHelmetCard({
  photo,
  onZoom,
  reducedMotion,
}: {
  photo: HuicholPhotoItem;
  onZoom: (photo: HuicholPhotoItem) => void;
  reducedMotion: boolean;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative h-[280px] sm:h-[310px] [perspective:1100px]">
      <div
        className={`preserve-3d relative h-full w-full transition-transform ${
          reducedMotion
            ? 'duration-150'
            : 'duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]'
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front Face */}
        <div
          inert={flipped}
          className="backface-hidden absolute inset-0 overflow-hidden rounded-2xl border border-amber-300/25 bg-[#120f0b] shadow-xl"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <img
            src={photo.image}
            alt={photo.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

          <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onZoom(photo)}
              aria-label={`Ampliar ${photo.title}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-amber-200/30 bg-black/70 text-amber-100 transition-colors hover:border-amber-300 hover:text-amber-300"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setFlipped(true)}
              aria-label={`Ver história de ${photo.title}`}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-amber-200/30 bg-black/70 px-2.5 text-[11px] font-medium text-amber-100 transition-colors hover:border-amber-300 hover:text-amber-300"
            >
              <RotateCw className="h-3 w-3" />
              <span>Virar</span>
            </button>
          </div>

          <div className="absolute inset-x-3 bottom-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300">
              Arte Huichol · México
            </p>
            <h4 className="mt-0.5 font-syne text-base font-bold text-white">
              {photo.title}
            </h4>
          </div>
        </div>

        {/* Back Face */}
        <div
          inert={!flipped}
          className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-amber-300/35 bg-gradient-to-br from-[#1f170c] via-[#13100d] to-[#0e121b] p-5 text-amber-50 shadow-xl"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300">
                Star Wars × México
              </span>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                aria-label={`Voltar para a frente de ${photo.title}`}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-amber-300/30 bg-amber-500/10 px-2.5 text-[11px] font-medium text-amber-200 transition-colors hover:bg-amber-500/20"
              >
                <RotateCw className="h-3 w-3" />
                <span>Foto</span>
              </button>
            </div>
            <h4 className="mt-3 font-cinzel text-lg font-bold text-amber-200">
              {photo.title}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-amber-50/80">
              {photo.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onZoom(photo)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-300/30 bg-amber-400/15 px-3 py-2 text-xs font-medium text-amber-100 transition-colors hover:bg-amber-400/25"
          >
            <ZoomIn className="h-3.5 w-3.5" />
            <span>Inspecionar miçangas de perto</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main LeiaMemorial Component — 2 Unique Photos, 60fps GPU Curtain Reveal    */
/* -------------------------------------------------------------------------- */
export function LeiaMemorial() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [zoomedHelmet, setZoomedHelmet] = useState<HuicholPhotoItem | null>(null);

  const portraitSlide = LEIA_MEMORIAL_SLIDES[0];
  const hugSlide = LEIA_MEMORIAL_SLIDES[1] ?? LEIA_MEMORIAL_SLIDES[0];

  const updateSplitFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(4, Math.min(96, pct)));
  };

  useModal(Boolean(zoomedHelmet), () => setZoomedHelmet(null), zoomRef);

  return (
    <section
      id="memorial-leia"
      aria-labelledby="leia-memorial-heading"
      className="relative overflow-hidden border-y border-amber-300/20 bg-gradient-to-b from-[#0b0a12] via-[#130e18] to-[#0a0910] px-4 py-12 text-amber-50 sm:px-8 lg:px-12 lg:py-16"
    >
      {/* Pure CSS Radial Celestial Glow (zero canvas CPU cost, 60fps always) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(560px circle at 50% 14%, rgba(251,191,36,0.22), transparent 68%), radial-gradient(420px circle at 18% 72%, rgba(147,197,253,0.12), transparent 65%), radial-gradient(1.5px 1.5px at 14% 22%, rgba(253,224,71,0.7), transparent), radial-gradient(1.5px 1.5px at 84% 18%, rgba(255,255,255,0.65), transparent), radial-gradient(1.5px 1.5px at 72% 44%, rgba(147,197,253,0.7), transparent), radial-gradient(1.5px 1.5px at 26% 62%, rgba(253,224,71,0.6), transparent), radial-gradient(1.5px 1.5px at 90% 68%, rgba(255,255,255,0.5), transparent)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header — ONLY place mentioning "brega" */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>Princesa Léia ✨</span>
          </div>

          <h2
            id="leia-memorial-heading"
            className="mt-4 bg-gradient-to-r from-amber-100 via-amber-300 to-sky-200 bg-clip-text font-cinzel text-2xl font-bold tracking-wide text-transparent sm:text-5xl"
          >
            Um memorial tão brega quanto o nosso amor
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-amber-100/80 sm:text-base">
            Faço isso pra rir e não chorar, igual ao vídeo de despedida que fiz pra ela no
            Instagram. Arraste a cortina dourada abaixo para alternar entre as duas fotos dela.
          </p>
        </div>

        {/* Smooth 60fps GPU Golden Curtain Comparison Stage (ONLY 2 unique photos — zero repetition!) */}
        <div className="mx-auto mt-10 max-w-4xl">
          <div className="rounded-[28px] bg-gradient-to-br from-amber-300/65 via-yellow-100/25 to-sky-300/55 p-[2px] shadow-[0_24px_60px_-20px_rgba(251,191,36,0.3)]">
            <div className="rounded-[26px] bg-[#0d0b14] p-3.5 sm:p-6">
              {/* Quick Preset Buttons */}
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSplitPct(92)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      splitPct >= 75
                        ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                        : 'border-white/15 bg-white/5 text-amber-100/70 hover:text-white'
                    }`}
                  >
                    Retrato da Léia
                  </button>
                  <button
                    type="button"
                    onClick={() => setSplitPct(50)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      splitPct > 25 && splitPct < 75
                        ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                        : 'border-white/15 bg-white/5 text-amber-100/70 hover:text-white'
                    }`}
                  >
                    Cortina 50/50
                  </button>
                  <button
                    type="button"
                    onClick={() => setSplitPct(8)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      splitPct <= 25
                        ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                        : 'border-white/15 bg-white/5 text-amber-100/70 hover:text-white'
                    }`}
                  >
                    Léia &amp; Luke
                  </button>
                </div>

                <span className="hidden font-mono text-[11px] text-amber-200/65 sm:inline">
                  Arraste a barra dourada ↔
                </span>
              </div>

              {/* Interactive GPU Curtain Stage */}
              <div
                ref={stageRef}
                onPointerDown={(e) => {
                  setIsDragging(true);
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updateSplitFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (!isDragging) return;
                  updateSplitFromClientX(e.clientX);
                }}
                onPointerUp={() => setIsDragging(false)}
                onPointerCancel={() => setIsDragging(false)}
                className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-amber-300/25 bg-[#07060b] touch-pan-y focus-within:ring-2 focus-within:ring-amber-300 sm:aspect-[16/9]"
              >
                {/* Base Layer (Right side): Léia & Luke hugging */}
                <img
                  src={hugSlide.image}
                  alt={hugSlide.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{ objectPosition: hugSlide.objectPosition ?? '50% 45%' }}
                  className="pointer-events-none h-full w-full object-cover"
                />

                {/* Top Clipped Layer (Left side): Princesa Léia portrait */}
                <div
                  style={{
                    clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                    transition: isDragging || prefersReducedMotion ? 'none' : 'clip-path 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="pointer-events-none absolute inset-0"
                >
                  <img
                    src={portraitSlide.image}
                    alt={portraitSlide.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{ objectPosition: portraitSlide.objectPosition ?? '50% 32%' }}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Soft Bottom Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                />

                {/* Corner Labels */}
                <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-amber-300/35 bg-black/65 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-200">
                  Princesa Léia
                </span>
                <span className="pointer-events-none absolute top-3 right-3 rounded-full border border-sky-300/35 bg-black/65 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-200">
                  Léia &amp; Luke
                </span>

                {/* Golden Curtain Divider Handle */}
                <div
                  aria-hidden="true"
                  style={{
                    left: `${splitPct}%`,
                    transition: isDragging || prefersReducedMotion ? 'none' : 'left 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
                >
                  <div className="h-full w-[2px] bg-gradient-to-b from-amber-200 via-amber-400 to-sky-300 shadow-[0_0_16px_rgba(251,191,36,0.9)]" />
                  <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-amber-200 bg-[#14101a] text-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.65)]">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>

                {/* Accessible Range Input Overlay for Keyboard Users */}
                <input
                  type="range"
                  min={4}
                  max={96}
                  value={Math.round(splitPct)}
                  onChange={(e) => setSplitPct(Number(e.target.value))}
                  aria-label="Revelar foto da Léia e foto da Léia abraçada com o Luke"
                  className="sr-only"
                />
              </div>

              {/* Dynamic Affectionate Caption for Active Side */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div
                  className={`rounded-2xl border p-3.5 transition-colors ${
                    splitPct >= 50
                      ? 'border-amber-300/40 bg-amber-400/10'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <h3 className="font-cinzel text-sm font-bold text-amber-200 sm:text-base">
                    {portraitSlide.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-amber-50/80">
                    {portraitSlide.caption}
                  </p>
                </div>
                <div
                  className={`rounded-2xl border p-3.5 transition-colors ${
                    splitPct < 50
                      ? 'border-sky-300/40 bg-sky-400/10'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <h3 className="font-cinzel text-sm font-bold text-sky-200 sm:text-base">
                    {hugSlide.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-amber-50/80">
                    {hugSlide.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Arm Tattoo & Star Wars Origin Tribute */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl border border-amber-300/25 bg-gradient-to-br from-amber-500/[0.08] via-white/[0.03] to-sky-400/[0.06] p-5 sm:p-8 lg:col-span-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300">
                {TATTOO_TRIBUTE.subtitle}
              </p>
              <h3 className="mt-2 font-cinzel text-2xl font-bold text-amber-100 sm:text-3xl">
                {TATTOO_TRIBUTE.title}
              </h3>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {TATTOO_TRIBUTE.names.map((name, idx) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1 font-cinzel text-sm font-bold tracking-wider text-amber-200"
                  >
                    <span>{name}</span>
                    {idx < TATTOO_TRIBUTE.names.length - 1 && (
                      <span className="text-amber-300/60" aria-hidden="true">
                        ✦
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-amber-50/80 sm:text-base">
                {TATTOO_TRIBUTE.story}
              </p>
            </div>

            {TATTOO_TRIBUTE.tattooPhoto && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() =>
                    setZoomedHelmet({
                      image: TATTOO_TRIBUTE.tattooPhoto!,
                      title: 'Luke, Anakin & Léia',
                      caption: 'Tatuagem fine line no meu braço em homenagem aos meus três gatos.',
                    })
                  }
                  aria-label="Ampliar foto da tatuagem dos três gatos no braço"
                  className="group relative mx-auto block aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-amber-300/35 bg-black/30 shadow-lg transition-colors hover:border-amber-300/70 sm:max-w-[360px]"
                >
                  <img
                    src={TATTOO_TRIBUTE.tattooPhoto}
                    alt="Tatuagem fine line no braço de André com os três gatos: Luke, Anakin e Léia"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-amber-200/35 bg-black/65 text-amber-100">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-amber-300/20 bg-white/[0.03] p-5 sm:p-8 lg:col-span-6">
            <div className="mb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300">
                A Origem dos Nomes · Star Wars × México
              </p>
              <h3 className="mt-2 font-syne text-xl font-bold text-white sm:text-2xl">
                Capacetes Huichol de Star Wars
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-amber-50/80 sm:text-base">
                {TATTOO_TRIBUTE.huicholStory}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-amber-100/70 sm:text-sm">
                Toque em <strong>Virar</strong> para ler a história ou na lupa para ver as miçangas mexicanas de perto.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TATTOO_TRIBUTE.huicholPhotos.map((helmet) => (
                <HuicholHelmetCard
                  key={helmet.title}
                  photo={helmet}
                  onZoom={setZoomedHelmet}
                  reducedMotion={prefersReducedMotion}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Huichol Zoom Lightbox */}
      <AnimatePresence>
        {zoomedHelmet && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={zoomedHelmet.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedHelmet(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/85 p-4"
          >
            <motion.div
              ref={zoomRef}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-amber-300/30 bg-[#12100d] p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomedHelmet(null)}
                aria-label="Fechar ampliação"
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:border-amber-300 hover:text-amber-300"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black">
                <img
                  src={zoomedHelmet.image}
                  alt={zoomedHelmet.title}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="mt-4 px-2 pb-1">
                <h4 className="font-cinzel text-lg font-bold text-amber-200">
                  {zoomedHelmet.title}
                </h4>
                <p className="mt-1 text-sm text-amber-50/80">{zoomedHelmet.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
