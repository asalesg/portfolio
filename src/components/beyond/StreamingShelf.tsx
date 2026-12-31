'use client';

import { useState, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Clapperboard,
  Cpu,
  Film,
  Sparkles,
  Star,
  TrendingUp,
  Tv,
  X,
  Youtube,
} from 'lucide-react';
import { useModal } from '@/components/useModal';
import { PosterDeck, RevealText, type PosterDeckItem } from '@/components/beyond/PosterDeck';
import {
  ANIME_LIST,
  ROMCOM_LIST,
  YOUTUBE_CHANNELS,
  type AnimeItem,
  type RomComItem,
  type YouTubeChannel,
} from '@/data/beyondCode';

// Id fixo: com useId dentro de next/dynamic, servidor e cliente geravam ids diferentes.
const tabsId = 'estante';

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
    count: `${ROMCOM_LIST.length} títulos`,
    accent: '#E50914',
    tagline: 'O plot twist do perfil: comédias românticas sem culpa nenhuma, do cinema às séries de maratona.',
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

type AnimeCard = PosterDeckItem & { data: AnimeItem };
type RomComCard = PosterDeckItem & { data: RomComItem };
type RomComFilter = 'all' | RomComItem['type'];

const ANIME_CARDS: AnimeCard[] = ANIME_LIST.map((anime) => ({
  id: anime.id,
  title: anime.titlePt,
  poster: anime.cover,
  accent: anime.accentColor,
  cornerLabel: anime.year ? String(anime.year) : undefined,
  caption: anime.vibe,
  data: anime,
}));

const ROMCOM_CARDS: RomComCard[] = ROMCOM_LIST.map((item) => ({
  id: item.id,
  title: item.titlePt,
  poster: item.artwork,
  accent: item.accent,
  cornerLabel: item.year,
  caption: item.vibe,
  data: item,
}));

const ROMCOM_FILTERS: { id: RomComFilter; label: string; icon: typeof Film }[] = [
  { id: 'all', label: 'Tudo', icon: Clapperboard },
  { id: 'Filme', label: 'Filmes', icon: Film },
  { id: 'Série', label: 'Séries', icon: Tv },
];

const PLATFORM_COLORS: Record<NonNullable<AnimeItem['platform']>, string> = {
  Crunchyroll: '#F47521',
  Netflix: '#E50914',
};

function hasEasterEgg(anime: AnimeItem): boolean {
  return Boolean(anime.easterEggImage) || anime.id.includes('naruto');
}

function ChannelAvatar({ channel }: { channel: YouTubeChannel }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
        style={{ backgroundColor: channel.accent }}
      >
        <Youtube className="h-5 w-5" aria-hidden="true" />
      </span>
    );
  }

  return (
    <img
      src={channel.avatar}
      alt={`Foto de perfil do canal ${channel.name}`}
      width={48}
      height={48}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-full object-cover shadow-sm"
      style={{ boxShadow: `0 0 0 2px ${channel.accent}` }}
    />
  );
}

export function StreamingShelf() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TabId>('crunchyroll');
  const [romComFilter, setRomComFilter] = useState<RomComFilter>('all');
  const [narutoModalOpen, setNarutoModalOpen] = useState(false);
  const narutoModalRef = useRef<HTMLDivElement>(null);

  const narutoItem = ANIME_LIST.find(hasEasterEgg) ?? ANIME_LIST[0];
  const romComCards =
    romComFilter === 'all'
      ? ROMCOM_CARDS
      : ROMCOM_CARDS.filter((card) => card.data.type === romComFilter);

  useModal(narutoModalOpen, () => setNarutoModalOpen(false), narutoModalRef);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const step = e.key === 'ArrowRight' ? 1 : -1;
    const next = TABS[(idx + step + TABS.length) % TABS.length];
    setActiveTab(next.id);
    document.getElementById(`${tabsId}-tab-${next.id}`)?.focus();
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
              <PosterDeck
                items={ANIME_CARDS}
                accent="#F47521"
                prevLabel="Anime anterior"
                nextLabel="Próximo anime"
                groupLabel="animes"
              >
                {({ data: anime }) => {
                  const platform = anime.platform ?? 'Crunchyroll';
                  return (
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="font-mono-label inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
                          style={{ backgroundColor: PLATFORM_COLORS[platform] }}
                        >
                          <Tv className="h-3 w-3" aria-hidden="true" />
                          {platform}
                        </span>
                        {anime.score !== null && (
                          <span
                            className="font-mono-label inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#111314]"
                            style={{ backgroundColor: anime.accentColor }}
                          >
                            <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                            {anime.score}%
                          </span>
                        )}
                        <span className="font-mono-label text-[11px] tracking-wider uppercase text-[var(--beyond-muted)]">
                          {anime.vibe}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-xl leading-tight font-semibold text-[var(--beyond-text)] sm:text-2xl">
                          <RevealText text={anime.titlePt} />
                        </h3>
                        {anime.titleOriginal !== anime.titlePt && (
                          <p className="font-mono-label mt-1 text-xs text-[var(--beyond-muted)]">
                            {anime.titleOriginal}
                          </p>
                        )}
                      </div>

                      <p className="max-w-2xl text-sm leading-6 text-[var(--beyond-muted)]">
                        {anime.note}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {anime.genres.map((genre) => (
                          <span
                            key={genre}
                            className="font-mono-label rounded-full border border-[var(--beyond-border)] bg-[var(--beyond-bg-elevated)] px-2.5 py-0.5 text-[11px] text-[var(--beyond-muted)]"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>

                      {hasEasterEgg(anime) && (
                        <button
                          type="button"
                          onClick={() => setNarutoModalOpen(true)}
                          className="pressable mt-1 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#F47521] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#e56816]"
                        >
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                          <span>Ver cena favorita</span>
                        </button>
                      )}
                    </div>
                  );
                }}
              </PosterDeck>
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
              <div
                role="group"
                aria-label="Filtrar por tipo"
                className="flex flex-wrap items-center gap-2"
              >
                {ROMCOM_FILTERS.map((filter) => {
                  const isSelected = romComFilter === filter.id;
                  const Icon = filter.icon;
                  const count =
                    filter.id === 'all'
                      ? ROMCOM_CARDS.length
                      : ROMCOM_CARDS.filter((card) => card.data.type === filter.id).length;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setRomComFilter(filter.id)}
                      className={`pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#E50914] bg-[#E50914] text-white'
                          : 'border-[var(--beyond-border)] bg-[var(--beyond-surface)] text-[var(--beyond-muted)] hover:text-[var(--beyond-text)]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{filter.label}</span>
                      <span className="font-mono-label text-[10px] opacity-80">{count}</span>
                    </button>
                  );
                })}
              </div>

              <PosterDeck
                key={romComFilter}
                items={romComCards}
                accent="#E50914"
                prevLabel="Título anterior"
                nextLabel="Próximo título"
                groupLabel="filmes e séries"
              >
                {({ data: movie }) => (
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full bg-[#E50914] px-2.5 py-1 text-[11px] font-semibold text-white">
                        {movie.type === 'Filme' ? (
                          <Film className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Tv className="h-3 w-3" aria-hidden="true" />
                        )}
                        {movie.type}
                      </span>
                      <span className="font-mono-label rounded-full border border-[var(--beyond-border)] bg-[var(--beyond-bg-elevated)] px-2.5 py-1 text-[11px] text-[var(--beyond-muted)]">
                        {movie.year}
                      </span>
                      <span className="font-mono-label text-[11px] tracking-wider uppercase text-[var(--beyond-muted)]">
                        {movie.vibe}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl leading-tight font-semibold text-[var(--beyond-text)] sm:text-2xl">
                        <RevealText text={movie.titlePt} />
                      </h3>
                      {movie.titleOriginal !== movie.titlePt && (
                        <p className="font-mono-label mt-1 text-xs text-[var(--beyond-muted)]">
                          {movie.titleOriginal}
                        </p>
                      )}
                    </div>

                    <p className="max-w-2xl text-sm leading-6 text-[var(--beyond-muted)]">
                      {movie.note}
                    </p>

                    {movie.url && (
                      <a
                        href={movie.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-1 text-xs font-medium text-[#E50914] hover:underline"
                      >
                        <span>Ver título</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </PosterDeck>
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
              className="grid gap-6 lg:grid-cols-2"
            >
              {/* Group 1: Tech & Hardware */}
              <div className="flex flex-col gap-4 rounded-3xl border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-bg-subtle)_70%,transparent)] p-5 sm:p-6">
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

                <div className="flex flex-1 flex-col gap-3.5">
                  {techChannels.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onPointerMove={handleSpotlightMove}
                      className="editorial-card editorial-card-interactive spotlight-card group relative flex flex-1 flex-col gap-3 rounded-2xl p-5"
                    >
                      <div className="relative z-10 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <ChannelAvatar channel={channel} />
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
                      <p className="relative z-10 mt-auto border-t border-[var(--color-border)] pt-3 text-xs leading-5 text-[var(--color-muted)]">
                        <span className="font-mono-label mr-1.5 tracking-wider uppercase text-[var(--color-accent)]">
                          Por que assisto
                        </span>
                        {channel.whyIWatch}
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
                      className="spotlight-card group relative flex flex-1 flex-col gap-3 rounded-2xl border border-white/10 bg-[var(--color-contrast-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25"
                    >
                      <div className="relative z-10 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <ChannelAvatar channel={channel} />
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
                      <p className="relative z-10 mt-auto border-t border-white/10 pt-3 text-xs leading-5 text-[var(--color-contrast-muted)]">
                        <span className="font-mono-label mr-1.5 tracking-wider uppercase text-emerald-300">
                          Por que assisto
                        </span>
                        {channel.whyIWatch}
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
              ref={narutoModalRef}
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
              className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#e4865d]/35 bg-[#141517] text-[#F5F3EE] shadow-2xl"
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
                  loading="lazy"
                  decoding="async"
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
