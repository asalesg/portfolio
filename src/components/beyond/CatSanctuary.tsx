'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Sparkles,
  X,
} from 'lucide-react';
import { useModal } from '@/components/useModal';
import { CAT_PHOTOS, type CatId, type CatPhoto } from '@/data/beyondCode';

const FILTERS: { id: CatId; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'luke', label: 'Luke' },
  { id: 'anakin', label: 'Anakin' },
  { id: 'leia', label: 'Léia ✨' },
];

const CAT_BADGE_LABELS: Record<Exclude<CatId, 'all'>, string> = {
  luke: 'Luke',
  anakin: 'Anakin',
  leia: 'Léia ✨',
};

const STORAGE_KEY = 'beyond-code-cat-pets';

const PARTICLE_ANGLES = [0, 60, 120, 180, 240, 300];

interface PetButtonProps {
  count: number;
  onPet: () => void;
  reducedMotion: boolean;
}

function PetButton({ count, onPet, reducedMotion }: PetButtonProps) {
  const [burstKey, setBurstKey] = useState(0);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onPet();
    if (!reducedMotion) {
      setBurstKey((prev) => prev + 1);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Fazer carinho — ${count} carinhos registrados`}
      className="pressable relative inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/65 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:border-rose-400 hover:bg-rose-500/25"
    >
      <motion.span
        key={`heart-${burstKey}`}
        initial={reducedMotion || burstKey === 0 ? false : { scale: 0.7 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 480, damping: 18 }}
        className="inline-flex"
      >
        <Heart
          className={`h-3.5 w-3.5 ${
            count > 0 ? 'fill-rose-400 text-rose-400' : 'text-rose-200'
          }`}
          aria-hidden="true"
        />
      </motion.span>
      <span>Carinho</span>
      <span className="font-mono text-[11px] tabular-nums opacity-90">{count}</span>

      {/* Radial Particle Burst */}
      {!reducedMotion && burstKey > 0 && (
        <span
          key={`burst-${burstKey}`}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {PARTICLE_ANGLES.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <motion.span
                key={deg}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(rad) * 24,
                  y: Math.sin(rad) * 24,
                  opacity: 0,
                  scale: 0.25,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-1.5 w-1.5 rounded-full bg-rose-400"
              />
            );
          })}
        </span>
      )}
    </button>
  );
}

export function CatSanctuary() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [filter, setFilter] = useState<CatId>('all');
  const [activeId, setActiveId] = useState<string>(CAT_PHOTOS[0]?.id ?? '');
  const [pets, setPets] = useState<Record<string, number>>({});
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, number>;
        if (parsed && typeof parsed === 'object') setPets(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const filteredPhotos = useMemo(() => {
    if (filter === 'all') return CAT_PHOTOS;
    return CAT_PHOTOS.filter((photo) => photo.cats.includes(filter));
  }, [filter]);

  // Keep activeId valid when switching filters
  useEffect(() => {
    if (filteredPhotos.length > 0 && !filteredPhotos.some((p) => p.id === activeId)) {
      setActiveId(filteredPhotos[0].id);
    }
  }, [filteredPhotos, activeId]);

  const handlePet = useCallback((id: string) => {
    setPets((prev) => {
      const next = { ...prev, [id]: (prev[id] ?? 0) + 1 };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const lightboxIndex = useMemo(
    () => (lightboxId ? filteredPhotos.findIndex((p) => p.id === lightboxId) : -1),
    [filteredPhotos, lightboxId]
  );
  const lightboxPhoto: CatPhoto | null =
    lightboxIndex >= 0 ? filteredPhotos[lightboxIndex] : null;

  const goPrevLightbox = useCallback(() => {
    if (filteredPhotos.length === 0) return;
    setLightboxId((curr) => {
      const idx = filteredPhotos.findIndex((p) => p.id === curr);
      return filteredPhotos[(idx - 1 + filteredPhotos.length) % filteredPhotos.length].id;
    });
  }, [filteredPhotos]);

  const goNextLightbox = useCallback(() => {
    if (filteredPhotos.length === 0) return;
    setLightboxId((curr) => {
      const idx = filteredPhotos.findIndex((p) => p.id === curr);
      return filteredPhotos[(idx + 1) % filteredPhotos.length].id;
    });
  }, [filteredPhotos]);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrevLightbox();
      else if (e.key === 'ArrowRight') goNextLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxPhoto, goPrevLightbox, goNextLightbox]);

  useModal(Boolean(lightboxPhoto), () => setLightboxId(null), lightboxRef);

  const totalPets = useMemo(
    () => Object.values(pets).reduce((acc, n) => acc + n, 0),
    [pets]
  );

  const activePhoto =
    filteredPhotos.find((p) => p.id === activeId) ?? filteredPhotos[0] ?? CAT_PHOTOS[0];

  return (
    <section
      id="santuario"
      aria-labelledby="sanctuary-heading"
      className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-20 lg:py-14"
    >
      {/* Clean Editorial Header */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[var(--beyond-accent)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>01 · O Santuário Felino</span>
          </p>
          <h2
            id="sanctuary-heading"
            className="mt-2.5 font-syne text-3xl font-extrabold tracking-tight text-[var(--beyond-text)] sm:text-5xl"
          >
            Luke, Anakin &amp; Léia
          </h2>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--beyond-muted)] sm:text-base">
            O centro da minha rotina e a melhor parte de estar em casa. Passe o mouse (ou toque no
            celular) para expandir cada retrato na galeria acordeão.
          </p>
        </div>

        {/* Filter Pills + Pets Counter */}
        <div className="flex flex-col items-start gap-2.5 md:items-end">
          <div
            role="tablist"
            aria-label="Filtrar fotos por gato"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[var(--beyond-border)] bg-[var(--beyond-surface)] p-1.5"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item.id;
              const count =
                item.id === 'all'
                  ? CAT_PHOTOS.length
                  : CAT_PHOTOS.filter((p) =>
                      p.cats.includes(item.id as Exclude<CatId, 'all'>)
                    ).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:py-2 sm:text-sm ${
                    isActive
                      ? 'text-[var(--beyond-text)]'
                      : 'text-[var(--beyond-muted)] hover:text-[var(--beyond-text)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cat-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.1 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-xl border border-[var(--beyond-accent)] bg-[var(--beyond-accent-soft)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  <span className="relative z-10 font-mono text-[10px] opacity-75">{count}</span>
                </button>
              );
            })}
          </div>

          {totalPets > 0 && (
            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--beyond-accent)]">
              <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>
                {totalPets} {totalPets === 1 ? 'carinho recebido' : 'carinhos recebidos'} até agora
              </span>
            </p>
          )}
        </div>
      </div>

      {/* DESKTOP AWWWARDS EFFECT: Architectural Expanding Accordion Gallery (uniform height, zero tilt repetition) */}
      <div
        className="mt-9 hidden h-[470px] w-full gap-2.5 lg:flex"
        role="region"
        aria-label="Galeria acordeão expansível dos gatos"
      >
        {filteredPhotos.map((photo, index) => {
          const isExpanded = photo.id === activePhoto?.id;
          return (
            <div
              key={photo.id}
              onMouseEnter={() => setActiveId(photo.id)}
              onClick={() => {
                if (isExpanded) setLightboxId(photo.id);
                else setActiveId(photo.id);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isExpanded) setLightboxId(photo.id);
                  else setActiveId(photo.id);
                }
              }}
              aria-expanded={isExpanded}
              aria-label={`${photo.name}: ${photo.caption}`}
              style={{
                flexGrow: isExpanded ? 5.2 : 1,
                flexBasis: 0,
                transition: prefersReducedMotion
                  ? 'none'
                  : 'flex-grow 520ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease',
              }}
              className={`group relative h-full min-w-[68px] cursor-pointer overflow-hidden rounded-3xl border bg-[#121110] ${
                isExpanded
                  ? 'border-[var(--beyond-accent)] shadow-2xl'
                  : 'border-[var(--beyond-border)] hover:border-[var(--beyond-border-strong)]'
              }`}
            >
              {/* Crisp GPU-scaled photo */}
              <img
                src={photo.image}
                alt={`${photo.name}: ${photo.caption}`}
                loading="lazy"
                decoding="async"
                style={{
                  objectPosition: photo.focalPoint ?? '50% 40%',
                  transform: isExpanded ? 'scale(1)' : 'scale(1.08)',
                  filter: isExpanded ? 'brightness(1)' : 'brightness(0.55) saturate(0.75)',
                  transition: prefersReducedMotion
                    ? 'none'
                    : 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), filter 420ms ease',
                }}
                className="h-full w-full object-cover"
              />

              {/* Subtle gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/20"
              />

              {/* Collapsed Spine Label (Awwwards vertical typography) */}
              <div
                aria-hidden={isExpanded}
                style={{
                  opacity: isExpanded ? 0 : 1,
                  transition: 'opacity 220ms ease',
                }}
                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-5"
              >
                <span className="font-mono text-[11px] font-medium text-white/70">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  style={{ writingMode: 'vertical-rl' }}
                  className="rotate-180 font-syne text-sm font-bold tracking-wider uppercase text-white/90"
                >
                  {photo.badge ?? photo.name}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
              </div>

              {/* Expanded Editorial Overlay */}
              <div
                inert={!isExpanded}
                style={{
                  opacity: isExpanded ? 1 : 0,
                  transform: isExpanded ? 'translateY(0)' : 'translateY(12px)',
                  transition: prefersReducedMotion
                    ? 'opacity 150ms ease'
                    : 'opacity 320ms ease 120ms, transform 380ms cubic-bezier(0.22, 1, 0.36, 1) 80ms',
                }}
                className={`absolute inset-0 flex flex-col justify-between p-5 ${
                  isExpanded ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {photo.cats.map((catKey) => (
                      <span
                        key={catKey}
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                          catKey === 'leia'
                            ? 'border-amber-300/50 bg-amber-950/75 text-amber-100'
                            : 'border-white/25 bg-black/60 text-white'
                        }`}
                      >
                        {CAT_BADGE_LABELS[catKey]}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxId(photo.id);
                    }}
                    aria-label={`Ampliar foto de ${photo.name}`}
                    className="pressable inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:border-[var(--beyond-accent)] hover:text-[var(--beyond-accent)]"
                  >
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0 max-w-md">
                    <h3 className="font-syne text-2xl font-bold leading-tight text-white">
                      {photo.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-white/85">
                      {photo.caption}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <PetButton
                      count={pets[photo.id] ?? 0}
                      onPet={() => handlePet(photo.id)}
                      reducedMotion={prefersReducedMotion}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* MOBILE / TABLET LAYOUT: Crisp Uniform Editorial Stage + Thumbnail Strip (100% aligned on 375px phones!) */}
      <div className="mt-7 flex flex-col gap-4 lg:hidden">
        {activePhoto && (
          <div className="overflow-hidden rounded-3xl border border-[var(--beyond-border)] bg-[var(--beyond-surface)] shadow-xl">
            <div
              onClick={() => setLightboxId(activePhoto.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxId(activePhoto.id);
                }
              }}
              className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#121110]"
            >
              <img
                src={activePhoto.image}
                alt={`${activePhoto.name}: ${activePhoto.caption}`}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: activePhoto.focalPoint ?? '50% 40%' }}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15"
              />
              <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                {activePhoto.cats.map((catKey) => (
                  <span
                    key={catKey}
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      catKey === 'leia'
                        ? 'border-amber-300/50 bg-amber-950/80 text-amber-100'
                        : 'border-white/25 bg-black/65 text-white'
                    }`}
                  >
                    {CAT_BADGE_LABELS[catKey]}
                  </span>
                ))}
              </div>
              <div className="absolute right-3 bottom-3">
                <PetButton
                  count={pets[activePhoto.id] ?? 0}
                  onPet={() => handlePet(activePhoto.id)}
                  reducedMotion={prefersReducedMotion}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-syne text-lg font-bold text-[var(--beyond-text)]">
                  {activePhoto.name}
                </h3>
                <button
                  type="button"
                  onClick={() => setLightboxId(activePhoto.id)}
                  className="-my-1 py-1 font-mono text-[11px] font-medium text-[var(--beyond-accent)] underline underline-offset-2"
                >
                  Ampliar
                </button>
              </div>
              <p className="text-xs leading-relaxed text-[var(--beyond-muted)] sm:text-sm">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        )}

        {/* Uniform Horizontal Selector Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {filteredPhotos.map((photo) => {
            const isSelected = photo.id === activePhoto?.id;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveId(photo.id)}
                aria-label={`Selecionar foto: ${photo.name}`}
                aria-current={isSelected ? 'true' : undefined}
                className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'scale-[1.03] border-[var(--beyond-accent)] opacity-100 shadow-md'
                    : 'border-transparent opacity-60 hover:opacity-95'
                }`}
              >
                <img
                  src={photo.image.replace('/imagens/alem-do-codigo/', '/imagens/alem-do-codigo/thumbs/')}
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

      {/* Section Footer Quick Guide (mentioned once, with humor!) */}
      <p className="mt-5 text-center text-xs text-[var(--beyond-muted)] sm:text-left sm:text-sm">
        Pra ninguém mais confundir: o <strong className="font-semibold text-[var(--beyond-text)]">Luke</strong> é o laranja mais escuro e o{' '}
        <strong className="font-semibold text-[var(--beyond-text)]">Anakin</strong> é o amarelinho mais claro HAHAHHAA
      </p>

      {/* Tactile Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Foto de ${lightboxPhoto.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxId(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 sm:p-6"
          >
            <motion.div
              ref={lightboxRef}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[88dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl border border-white/15 bg-[#121110] shadow-2xl md:grid-cols-12 md:overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Fechar foto"
                className="absolute right-3.5 top-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white hover:border-[var(--beyond-accent)] hover:text-[var(--beyond-accent)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex aspect-[4/3] items-center justify-center bg-black md:col-span-7 md:aspect-auto md:min-h-[440px]">
                <img
                  src={lightboxPhoto.image}
                  alt={`${lightboxPhoto.name}: ${lightboxPhoto.caption}`}
                  decoding="async"
                  className="max-h-[46dvh] w-full object-contain p-2 md:max-h-[80dvh]"
                />
                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrevLightbox}
                      aria-label="Foto anterior"
                      className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:border-[var(--beyond-accent)]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNextLightbox}
                      aria-label="Próxima foto"
                      className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:border-[var(--beyond-accent)]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-5 p-5 text-white md:col-span-5 md:p-7">
                <div>
                  <div className="flex flex-wrap gap-1.5">
                    {lightboxPhoto.cats.map((catKey) => (
                      <span
                        key={catKey}
                        className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-amber-200"
                      >
                        {CAT_BADGE_LABELS[catKey]}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-3 font-syne text-2xl font-bold text-white">
                    {lightboxPhoto.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                    {lightboxPhoto.note}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="font-mono text-xs text-white/50">
                    {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredPhotos.length).padStart(2, '0')}
                  </span>
                  <PetButton
                    count={pets[lightboxPhoto.id] ?? 0}
                    onPet={() => handlePet(lightboxPhoto.id)}
                    reducedMotion={prefersReducedMotion}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
