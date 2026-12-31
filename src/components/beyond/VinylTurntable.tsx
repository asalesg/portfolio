'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Disc3,
  Music2,
  Pause,
  Play,
  Sparkles,
  Ticket,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CARNAVAL_FUNK_HIGHLIGHTS,
  LOLLA_HIGHLIGHTS,
  VINYL_ALBUMS,
} from '@/data/beyondCode';
import { posterThumb } from '@/components/beyond/PosterDeck';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

/** Trocar de disco interrompe o play() anterior; isso não é uma falha de áudio. */
function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export function VinylTurntable() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [audioError, setAudioError] = useState(false);
  const [failedArt, setFailedArt] = useState<Record<string, boolean>>({});

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isPlayingRef = useRef(false);

  const activeAlbum = VINYL_ALBUMS[activeIdx] ?? VINYL_ALBUMS[0];
  const palette = activeAlbum?.palette ?? {
    bg: '#14171A',
    glow: 'rgba(52, 211, 153, 0.35)',
    accent: '#34D399',
    vinylLabel: '#1A6B5A',
  };

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Create and manage HTMLAudioElement lifecycle cleanly with full unmount cleanup
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.crossOrigin = 'anonymous';
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
      setAudioError(false);
    };
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const onError = () => {
      setIsPlaying(false);
      setAudioError(true);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.src = '';
      audio.load();
      audioRef.current = null;
    };
  }, []);

  // Sync audio source when switching albums
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const shouldAutoPlay = isPlayingRef.current;
    audio.pause();
    setCurrentTime(0);
    setDuration(30);
    setAudioError(false);

    if (!activeAlbum?.previewUrl) {
      audio.src = '';
      setIsPlaying(false);
      return;
    }

    audio.src = activeAlbum.previewUrl;
    audio.muted = isMuted;
    audio.load();

    if (shouldAutoPlay) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((error: unknown) => {
          if (isAbortError(error)) return;
          setIsPlaying(false);
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeAlbum?.id, activeAlbum?.previewUrl]);

  // Sync mute state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !activeAlbum?.previewUrl) {
      setAudioError(true);
      return;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      setAudioError(false);
      if (audio.src !== activeAlbum.previewUrl) {
        audio.src = activeAlbum.previewUrl;
      }
      setIsPlaying(true);
      audio.play()?.catch((error: unknown) => {
        if (isAbortError(error)) return;
        setIsPlaying(false);
        setAudioError(true);
      });
    }
  }, [activeAlbum?.previewUrl, isPlaying]);

  const handleSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current && Number.isFinite(nextTime)) {
      audioRef.current.currentTime = nextTime;
    }
  }, []);

  const selectAlbum = useCallback((index: number) => {
    const wrapped = ((index % VINYL_ALBUMS.length) + VINYL_ALBUMS.length) % VINYL_ALBUMS.length;
    setActiveIdx(wrapped);
  }, []);

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="vitrola"
      aria-labelledby="vinyl-heading"
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-20 lg:py-12"
    >
      {/* Inline keyframes for smooth pausable vinyl spin & equalizer */}
      <style>{`
        @keyframes vinyl-record-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes eq-bounce {
          0%, 100% { transform: scaleY(0.28); }
          50% { transform: scaleY(1); }
        }
      `}</style>

      {/* Dynamic Atmosphere Shell — morphs bg, glow, and border to active album palette */}
      <div
        className="relative overflow-hidden rounded-[1.75rem] border p-4 text-[#F5F3EE] shadow-2xl transition-colors duration-500 sm:rounded-[2rem] sm:p-8 lg:p-12"
        style={{
          backgroundColor: palette.bg,
          borderColor: `${palette.accent}44`,
        }}
      >
        {/* Lightweight Radial Ambient Glow (zero expensive CSS blur filter) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(520px circle at 12% 10%, ${palette.glow}, transparent 65%), radial-gradient(480px circle at 88% 90%, ${palette.glow}, transparent 65%)`,
          }}
        />

        {/* Header */}
        <div className="relative z-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <div
              className="inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 backdrop-blur-sm transition-colors duration-500"
              style={{
                borderColor: `${palette.accent}55`,
                backgroundColor: `${palette.accent}18`,
              }}
            >
              <Disc3
                className="h-3.5 w-3.5"
                style={{ color: palette.accent }}
                aria-hidden="true"
              />
              <span className="font-mono-label text-[11px] font-medium tracking-wider uppercase text-white/90">
                Vitrola Interativa · Prévia Real de 30s
              </span>
            </div>

            <h2
              id="vinyl-heading"
              className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-4xl"
            >
              A trilha sonora que dita o ritmo: do rap ao clássico, do indie ao funk.
            </h2>
            <p className="text-sm leading-6 text-white/70 sm:text-base sm:leading-7">
              Escolha um disco na caixa de vinis, coloque na vitrola e dê play para ouvir um trecho
              real. Tem os álbuns de sempre e as músicas que mais ouvi no ano.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono-label text-xs text-white/60">
              Disco {String(activeIdx + 1).padStart(2, '0')} /{' '}
              {String(VINYL_ALBUMS.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Main Stage: Left = Live Turntable, Right = Record-Store Crate Carousel */}
        <div className="relative z-10 mt-8 grid items-stretch gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
          {/* LEFT: Live Interactive Turntable + Audio Deck (strictly locked height across all records) */}
          <div className="flex min-w-0 flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-black/35 p-4 sm:rounded-3xl sm:p-7">
            {/* Turntable Platter + Tonearm */}
            <div className="relative mx-auto flex aspect-square w-full max-w-[235px] items-center justify-center sm:max-w-[315px]">
              {/* Platter base ring */}
              <div
                className="relative flex h-full w-full items-center justify-center rounded-full border border-white/15 bg-[#0c0d0f] p-3"
                style={{
                  boxShadow: `0 24px 60px -15px rgba(0,0,0,0.85), 0 0 42px -12px ${palette.accent}55`,
                }}
              >
                {/* Spinning 12-inch Vinyl Disc */}
                <div
                  className="relative flex h-full w-full items-center justify-center rounded-full"
                  style={{
                    background:
                      'repeating-radial-gradient(circle at center, #111214 0px, #111214 2px, #1b1d21 3px, #111214 4px)',
                    animation: prefersReducedMotion
                      ? 'none'
                      : 'vinyl-record-spin 7.5s linear infinite',
                    animationPlayState: isPlaying ? 'running' : 'paused',
                  }}
                >
                  {/* Specular light sheen across grooves */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full opacity-35"
                    style={{
                      background:
                        'conic-gradient(from 40deg, transparent 0deg, rgba(255,255,255,0.22) 32deg, transparent 70deg, transparent 190deg, rgba(255,255,255,0.16) 225deg, transparent 265deg)',
                    }}
                  />

                  {/* Center Record Label with real iTunes artwork */}
                  <div
                    className="relative z-10 h-[38%] w-[38%] overflow-hidden rounded-full border-[3px] shadow-inner"
                    style={{ borderColor: palette.vinylLabel }}
                  >
                    {activeAlbum?.artwork && !failedArt[activeAlbum.id] ? (
                      <img
                        src={activeAlbum.artwork}
                        alt={`Capa do álbum ${activeAlbum.album}`}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedArt((prev) => ({ ...prev, [activeAlbum.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center"
                        style={{ backgroundColor: palette.vinylLabel }}
                      >
                        <Music2 className="h-6 w-6 text-white/80" aria-hidden="true" />
                      </div>
                    )}
                    {/* Center Spindle Hole */}
                    <div
                      aria-hidden="true"
                      className="absolute top-1/2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-[#0c0d0f]"
                    />
                  </div>
                </div>
              </div>

              {/* Animated Metallic Tonearm */}
              <div aria-hidden="true" className="pointer-events-none absolute top-2 right-2 z-20">
                <div className="relative h-11 w-11 rounded-full border border-white/25 bg-gradient-to-br from-zinc-600 to-zinc-900 shadow-lg">
                  <div className="absolute inset-2.5 rounded-full bg-zinc-400/80" />
                  <motion.div
                    initial={false}
                    animate={{ rotate: isPlaying ? 26 : 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.15 }
                        : { type: 'spring', stiffness: 120, damping: 18 }
                    }
                    style={{ transformOrigin: '22px 22px' }}
                    className="absolute top-0 left-0 h-44 w-11"
                  >
                    <div className="absolute top-5 left-[20px] h-32 w-1.5 rounded-full bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-600 shadow" />
                    <div
                      className="absolute top-[142px] left-[13px] h-7 w-4 -rotate-12 rounded-sm border border-white/30 bg-zinc-800 shadow-md"
                      style={{
                        borderBottomColor: palette.accent,
                        borderBottomWidth: '3px',
                      }}
                    />
                  </motion.div>
                </div>
              </div>
            </div>

            {/* 04-text-states-swap — Track & Artist Info (fixed 76px height prevents any resize jump) */}
            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="h-[76px] min-w-0 flex-1 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeAlbum?.id}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                      className="flex flex-col gap-1"
                    >
                      <span
                        className="font-mono-label truncate text-[11px] font-medium tracking-wider uppercase"
                        style={{ color: palette.accent }}
                      >
                        {activeAlbum?.vibeTag}
                      </span>
                      <h3 className="font-display truncate text-lg leading-7 font-semibold text-white sm:text-2xl">
                        {activeAlbum?.trackName}
                      </h3>
                      <p className="truncate text-xs leading-5 text-white/70 sm:text-sm">
                        {activeAlbum?.artist} ·{' '}
                        <span className="text-white/50">{activeAlbum?.album}</span>
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Live Animated Equalizer Bars */}
                <div aria-hidden="true" className="flex h-8 items-end gap-1 pt-2">
                  {[0, 1, 2, 3].map((bar) => (
                    <span
                      key={bar}
                      className="w-1 rounded-full transition-colors duration-500"
                      style={{
                        height: '24px',
                        backgroundColor: palette.accent,
                        transformOrigin: 'bottom',
                        transform: isPlaying ? undefined : 'scaleY(0.25)',
                        opacity: isPlaying ? 1 : 0.4,
                        animation:
                          isPlaying && !prefersReducedMotion
                            ? `eq-bounce ${0.55 + bar * 0.14}s ease-in-out ${bar * 0.09}s infinite`
                            : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Audio Controls Row */}
              <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-3">
                  {/* Play / Pause Button with 09-icon-swap blur crossfade */}
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={
                      isPlaying
                        ? `Pausar ${activeAlbum?.trackName}`
                        : `Tocar prévia de ${activeAlbum?.trackName}`
                    }
                    className="pressable relative inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#111314] shadow-lg transition-colors duration-500"
                    style={{ backgroundColor: palette.accent }}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {isPlaying ? (
                        <motion.span
                          key="pause"
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, scale: 0.7, filter: 'blur(4px)' }
                          }
                          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, scale: 0.7, filter: 'blur(4px)' }
                          }
                          transition={{ duration: 0.16 }}
                          className="flex items-center justify-center"
                        >
                          <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="play"
                          initial={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, scale: 0.7, filter: 'blur(4px)' }
                          }
                          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, scale: 0.7, filter: 'blur(4px)' }
                          }
                          transition={{ duration: 0.16 }}
                          className="flex items-center justify-center pl-0.5"
                        >
                          <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>

                  {/* Scrubbable Progress Bar */}
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="relative flex items-center">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full rounded-full transition-[width] duration-100"
                          style={{
                            width: `${progressPct}%`,
                            backgroundColor: palette.accent,
                          }}
                        />
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={duration || 30}
                        step={0.1}
                        value={currentTime}
                        onChange={handleSeek}
                        disabled={!activeAlbum?.previewUrl || audioError}
                        aria-label="Progresso da prévia de áudio"
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                      />
                    </div>
                    <div className="flex items-center justify-between font-mono-label text-[11px] text-white/55">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  {/* Mute Toggle */}
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'Ativar som' : 'Silenciar som'}
                    className="pressable inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:border-white/35 hover:text-white"
                  >
                    {isMuted ? (
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Fixed-height status & streaming link row (prevents vertical layout shift) */}
                <div className="flex h-6 items-center justify-between gap-2 text-xs text-white/60">
                  <span>
                    {!activeAlbum?.previewUrl || audioError
                      ? 'Prévia indisponível agora'
                      : 'Prévia oficial de 30s'}
                  </span>
                  {activeAlbum?.externalUrl && (
                    <a
                      href={activeAlbum.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-my-1.5 inline-flex shrink-0 items-center gap-1 py-1.5 font-medium text-white/85 transition-colors hover:text-white"
                    >
                      <span>Abrir no Apple Music</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Fixed 2-line height story note so all records share identical card height */}
              <p className="line-clamp-2 h-[48px] text-sm leading-6 text-white/75">
                {activeAlbum?.story}
              </p>
            </div>
          </div>

          {/* RIGHT: Carousel Effect #6 — Tactile Record-Store Crate-Digging Sleeve Carousel */}
          <div className="flex min-w-0 flex-col gap-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="font-mono-label text-[11px] tracking-wider uppercase text-white/55">
                  Caixa de Vinis · Crate Digging
                </span>
                <p className="text-sm text-white/80">
                  Puxe um disco para trocar a atmosfera e o som
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectAlbum(activeIdx - 1)}
                  aria-label="Disco anterior"
                  className="pressable inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-white/40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => selectAlbum(activeIdx + 1)}
                  aria-label="Próximo disco"
                  className="pressable inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-white/40"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 3D Perspective Stacked Vinyl Sleeves (fixed square container, mobile-safe) */}
            <div
              className="relative mx-auto h-[255px] w-full max-w-[265px] sm:h-[340px] sm:max-w-[350px]"
              style={{ perspective: '1200px' }}
            >
              {VINYL_ALBUMS.map((album, idx) => {
                const total = VINYL_ALBUMS.length;
                const forwardDist = (idx - activeIdx + total) % total;
                const isFront = forwardDist === 0;
                const isVisible = forwardDist <= 4;

                if (!isVisible) return null;

                const translateY = forwardDist * -14;
                const translateZ = forwardDist * -44;
                const scale = 1 - forwardDist * 0.055;
                const rotateX = forwardDist === 0 ? 0 : -10 - forwardDist * 2;
                const opacity = isFront ? 1 : Math.max(0.28, 1 - forwardDist * 0.22);

                return (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => selectAlbum(idx)}
                    aria-label={`Selecionar disco ${album.displayTitle} de ${album.artist}`}
                    style={{
                      zIndex: total - forwardDist,
                      opacity,
                      transform: prefersReducedMotion
                        ? isFront
                          ? 'none'
                          : `translateY(${translateY}px) scale(${scale})`
                        : `translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`,
                      transition:
                        'transform 420ms cubic-bezier(0.23, 1, 0.32, 1), opacity 300ms ease',
                      borderColor: isFront ? `${album.palette.accent}aa` : 'rgba(255,255,255,0.16)',
                    }}
                    className="group absolute right-4 bottom-0 left-0 aspect-square cursor-pointer overflow-visible rounded-2xl border bg-[#141618] text-left shadow-2xl focus-visible:outline-none sm:right-6"
                  >
                    {/* Peeking Vinyl Record edge on the active sleeve */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 -right-4 bottom-3 -z-10 aspect-square rounded-full border border-white/10 bg-[#0d0e10] transition-transform duration-500 sm:-right-6"
                      style={{
                        transform: isFront ? 'translateX(10px)' : 'translateX(0px)',
                        background:
                          'repeating-radial-gradient(circle at center, #0e0f11 0px, #0e0f11 3px, #1c1e22 4px, #0e0f11 5px)',
                      }}
                    />

                    <div className="relative h-full w-full overflow-hidden rounded-2xl">
                      {album.artwork && !failedArt[album.id] ? (
                        <img
                          src={album.artwork}
                          alt={`Capa do vinil ${album.displayTitle} — ${album.artist}`}
                          loading="lazy"
                          onError={() =>
                            setFailedArt((prev) => ({ ...prev, [album.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div
                          className="flex h-full w-full flex-col justify-between p-5"
                          style={{ backgroundColor: album.palette.vinylLabel }}
                        >
                          <Disc3 className="h-6 w-6 text-white/80" aria-hidden="true" />
                          <div>
                            <p className="font-display text-lg font-semibold text-white">
                              {album.displayTitle}
                            </p>
                            <p className="text-xs text-white/75">{album.artist}</p>
                          </div>
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
                      />

                      {isFront && (
                        <span
                          className="font-mono-label absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase text-[#111314] shadow"
                          style={{ backgroundColor: album.palette.accent }}
                        >
                          No Prato
                        </span>
                      )}

                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <p className="font-display truncate text-lg font-semibold text-white">
                          {album.displayTitle}
                        </p>
                        <p className="truncate text-xs text-white/75">{album.artist}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick-Pick Sleeve Strip (every record accessible in 1 click) */}
            <div className="grid grid-cols-8 gap-1.5 pt-2 sm:grid-cols-10 sm:gap-2">
              {VINYL_ALBUMS.map((album, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={album.id}
                    type="button"
                    onClick={() => selectAlbum(idx)}
                    title={`${album.artist} — ${album.displayTitle}`}
                    aria-label={`${album.artist} — ${album.displayTitle}`}
                    aria-pressed={isSelected}
                    className={`pressable relative aspect-square cursor-pointer overflow-hidden rounded-lg border transition-all ${
                      isSelected ? 'scale-105 opacity-100' : 'border-white/15 opacity-60 hover:opacity-100'
                    }`}
                    style={{
                      borderColor: isSelected ? album.palette.accent : undefined,
                      boxShadow: isSelected ? `0 0 0 2px ${album.palette.accent}` : undefined,
                    }}
                  >
                    <span className="sr-only">
                      {album.artist} — {album.displayTitle}
                    </span>
                    {album.artwork && !failedArt[album.id] ? (
                      <img
                        src={posterThumb(album.artwork)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center"
                        style={{ backgroundColor: album.palette.vinylLabel }}
                      >
                        <Disc3 className="h-4 w-4 text-white/80" aria-hidden="true" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Below the Turntable: Festival & Culture Badges (Lollapalooza + Carnaval & Funk RJ) */}
        <div className="relative z-10 mt-10 grid gap-5 border-t border-white/10 pt-8 md:grid-cols-2">
          {/* Lollapalooza (Indie) */}
          <article className="flex flex-col gap-4 rounded-2xl border border-amber-300/20 bg-white/[0.04] p-6 backdrop-blur-sm">
            <div className="flex flex-col gap-1">
              <span className="font-mono-label inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wider uppercase text-amber-300">
                <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                Festival & Indie
              </span>
              <h3 className="font-display text-xl font-semibold text-white">
                {LOLLA_HIGHLIGHTS.title}
              </h3>
              <p className="text-xs font-medium text-white/60">{LOLLA_HIGHLIGHTS.subtitle}</p>
            </div>
            <p className="text-sm leading-6 text-white/75">{LOLLA_HIGHLIGHTS.story}</p>

            <div className="flex flex-wrap gap-2 pt-1">
              {LOLLA_HIGHLIGHTS.artists.map((artist) => (
                <span
                  key={artist}
                  className="font-mono-label rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-[11px] font-medium text-amber-200"
                >
                  {artist}
                </span>
              ))}
            </div>
          </article>

          {/* Carnaval & Shows de Funk no RJ */}
          <article className="flex flex-col gap-4 rounded-2xl border border-fuchsia-300/20 bg-white/[0.04] p-6 backdrop-blur-sm">
            <div className="flex flex-col gap-1">
              <span className="font-mono-label inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wider uppercase text-fuchsia-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Rio de Janeiro · Energia ao Vivo
              </span>
              <h3 className="font-display text-xl font-semibold text-white">
                {CARNAVAL_FUNK_HIGHLIGHTS.title}
              </h3>
              <p className="text-xs font-medium text-white/60">
                {CARNAVAL_FUNK_HIGHLIGHTS.subtitle}
              </p>
            </div>

            <p className="text-sm leading-6 text-white/75">{CARNAVAL_FUNK_HIGHLIGHTS.story}</p>

            <div className="flex flex-wrap gap-2 pt-1">
              {CARNAVAL_FUNK_HIGHLIGHTS.artists.map((artist) => (
                <span
                  key={artist}
                  className="font-mono-label rounded-full border border-fuchsia-300/30 bg-fuchsia-400/10 px-3 py-1 text-[11px] font-medium text-fuchsia-200"
                >
                  {artist}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
