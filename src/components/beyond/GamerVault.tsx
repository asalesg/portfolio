'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Flame,
  Gamepad2,
  Heart,
  Monitor,
  Shield,
  Sparkles,
  Swords,
  Zap,
  Moon,
  CircleDot,
} from 'lucide-react';
import { GAME_RELICS, type GameRelic } from '@/data/beyondCode';

type PlatformId = 'PC' | 'Xbox' | 'PS5';

const PLATFORMS: { id: PlatformId; subtitle: string }[] = [
  { id: 'PC', subtitle: 'Teclado mecânico, mods & ultrawide' },
  { id: 'Xbox', subtitle: 'Game Pass & maratonas no sofá' },
  { id: 'PS5', subtitle: 'DualSense, gatilhos & exclusividades' },
];

type WitcherSignId = 'igni' | 'quen' | 'aard' | 'yrden' | 'axii';

interface WitcherSign {
  id: WitcherSignId;
  name: string;
  color: string;
  glow: string;
  effectText: string;
  path: string;
}

const WITCHER_SIGNS: WitcherSign[] = [
  {
    id: 'igni',
    name: 'Igni',
    color: '#F97316',
    glow: 'rgba(249, 115, 22, 0.42)',
    effectText: 'Chama pirocinética lançada. Armadura derretida.',
    path: 'M12 4 L20 19 L4 19 Z',
  },
  {
    id: 'quen',
    name: 'Quen',
    color: '#FACC15',
    glow: 'rgba(250, 204, 21, 0.4)',
    effectText: 'Escudo protetor ativo. Próximo impacto absorvido.',
    path: 'M4 5 L20 5 L12 20 Z',
  },
  {
    id: 'aard',
    name: 'Aard',
    color: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.42)',
    effectText: 'Onda telecinética disparada. Inimigos desequilibrados.',
    path: 'M12 4 L20 19 L14 19 L12 14 L10 19 L4 19 Z',
  },
  {
    id: 'yrden',
    name: 'Yrden',
    color: '#C084FC',
    glow: 'rgba(192, 132, 252, 0.42)',
    effectText: 'Armadilha mágica selada no chão. Espectros revelados.',
    path: 'M12 3 L19 12 L12 21 L5 12 Z',
  },
  {
    id: 'axii',
    name: 'Axii',
    color: '#4ADE80',
    glow: 'rgba(74, 222, 128, 0.4)',
    effectText: 'Sinal mental lançado. Diálogo resolvido sem sacar a espada.',
    path: 'M4 6 L20 6 L12 20 L8 12 L16 12 Z',
  },
];

/* ============================================================================
 * 26-spinning-counter: 3D Drum Odometer for Sonic Ring Counter
 * ============================================================================ */
function SpinningCounter({ value, reducedMotion }: { value: number; reducedMotion: boolean }) {
  const digits = String(Math.min(999, Math.max(0, value)))
    .padStart(3, '0')
    .split('')
    .map(Number);

  return (
    <div
      className="inline-flex items-center gap-1 rounded-xl border border-amber-300/40 bg-black/65 px-2.5 py-1.5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.85)]"
      aria-label={`${value} anéis coletados`}
    >
      {digits.map((digit, index) => (
        <div
          key={index}
          className="relative h-8 w-6 overflow-hidden rounded-md bg-gradient-to-b from-[#0C1222] via-[#131F3A] to-[#0C1222] ring-1 ring-amber-400/25"
        >
          <motion.div
            animate={{ y: `-${digit * 10}%` }}
            transition={
              reducedMotion
                ? { duration: 0.08 }
                : { type: 'spring', stiffness: 260, damping: 22, mass: 0.7 }
            }
            className="flex flex-col"
            style={{ height: '1000%' }}
          >
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <span
                key={n}
                className="font-mono-label flex h-8 w-6 items-center justify-center text-lg font-bold tabular-nums text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.7)]"
              >
                {n}
              </span>
            ))}
          </motion.div>
          {/* 3D drum top/bottom shading */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );
}

/* ============================================================================
 * Easter Egg #1: Sonic — Speed-lines + Clickable Floating Golden Rings + Odometer
 * ============================================================================ */
interface RingNode {
  id: number;
  x: number;
  y: number;
  collected: boolean;
}

const INITIAL_RINGS: RingNode[] = [
  { id: 1, x: 16, y: 24, collected: false },
  { id: 2, x: 42, y: 18, collected: false },
  { id: 3, x: 74, y: 28, collected: false },
  { id: 4, x: 26, y: 66, collected: false },
  { id: 5, x: 58, y: 60, collected: false },
  { id: 6, x: 84, y: 70, collected: false },
];

function SonicEasterEgg({ reducedMotion }: { reducedMotion: boolean }) {
  const [rings, setRings] = useState<RingNode[]>(INITIAL_RINGS);
  const [score, setScore] = useState(0);
  const [burst, setBurst] = useState<{ id: number; x: number; y: number } | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const collectRing = (ring: RingNode) => {
    if (ring.collected) return;
    setScore((prev) => prev + 1);
    setBurst({ id: Date.now(), x: ring.x, y: ring.y });
    setRings((prev) => prev.map((r) => (r.id === ring.id ? { ...r, collected: true } : r)));

    const respawnTimer = window.setTimeout(() => {
      const nextX = 14 + Math.floor(Math.random() * 72);
      const nextY = 18 + Math.floor(Math.random() * 58);
      setRings((prev) =>
        prev.map((r) => (r.id === ring.id ? { ...r, x: nextX, y: nextY, collected: false } : r)),
      );
    }, 1150);
    timersRef.current.push(respawnTimer);
  };

  const isSuperSonic = score >= 10;

  return (
    <div className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-sky-400/30 bg-gradient-to-br from-[#07183B] via-[#0A2563] to-[#06102B] p-5">
      {/* Animated Speed-Lines Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {[12, 28, 46, 63, 79, 91].map((top, idx) => (
          <motion.div
            key={top}
            initial={false}
            animate={
              reducedMotion
                ? undefined
                : {
                    x: ['110%', '-130%'],
                    opacity: [0, 0.75, 0],
                  }
            }
            transition={{
              duration: 1.05 + (idx % 3) * 0.35,
              repeat: Infinity,
              ease: 'linear',
              delay: idx * 0.22,
            }}
            style={{ top: `${top}%` }}
            className={`absolute h-[2px] w-36 rounded-full ${
              isSuperSonic
                ? 'bg-gradient-to-r from-transparent via-amber-300 to-transparent'
                : 'bg-gradient-to-r from-transparent via-sky-300 to-transparent'
            }`}
          />
        ))}
      </div>

      {/* Top HUD */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-sky-300/35 bg-sky-400/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sky-200">
            <Zap className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            {isSuperSonic ? 'Super Sonic Ativo!' : 'Green Hill Zone'}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="font-mono-label text-[11px] font-semibold uppercase tracking-widest text-amber-200/90">
            RINGS
          </span>
          <SpinningCounter value={score} reducedMotion={reducedMotion} />
        </div>
      </div>

      {/* Interactive Floating Rings Arena */}
      <div className="relative z-10 my-3 h-[135px] w-full">
        {rings.map((ring) => (
          <AnimatePresence key={ring.id}>
            {!ring.collected && (
              <motion.button
                type="button"
                onClick={() => collectRing(ring)}
                initial={{ scale: 0, opacity: 0 }}
                animate={
                  reducedMotion
                    ? { scale: 1, opacity: 1 }
                    : {
                        scale: 1,
                        opacity: 1,
                        y: [0, -7, 0],
                      }
                }
                exit={{ scale: 1.8, opacity: 0 }}
                transition={{
                  y: { duration: 1.8 + (ring.id % 3) * 0.3, repeat: Infinity, ease: 'easeInOut' },
                  scale: { type: 'spring', stiffness: 400, damping: 20 },
                }}
                style={{ left: `${ring.x}%`, top: `${ring.y}%` }}
                aria-label="Coletar anel dourado do Sonic"
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span className="block h-9 w-9 rounded-full border-[5px] border-amber-300 bg-transparent shadow-[0_0_18px_rgba(251,191,36,0.85),inset_0_0_8px_rgba(251,191,36,0.75)] transition-transform group-hover:scale-125" />
              </motion.button>
            )}
          </AnimatePresence>
        ))}

        {/* Sparkle Burst on Ring Collect */}
        <AnimatePresence>
          {burst && (
            <motion.div
              key={burst.id}
              initial={{ opacity: 1, scale: 0.6 }}
              animate={{ opacity: 0, scale: 1.9, y: -18 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              <span className="font-mono-label flex items-center gap-0.5 text-sm font-bold text-amber-200 drop-shadow-[0_0_10px_rgba(251,191,36,0.95)]">
                <Sparkles className="h-4 w-4 text-amber-300" />
                +1
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="font-mono-label relative z-10 text-[11px] text-sky-200/75">
        Clique nos anéis dourados flutuantes para girar o odômetro 3D.
      </p>
    </div>
  );
}

/* ============================================================================
 * Easter Egg #2: Diablo — Canvas Embers + Gothic Cinzel + Incandescent Rune Seal
 * ============================================================================ */
interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  hue: number;
}

function DiabloEasterEgg({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstQueueRef = useRef(0);
  const [pulseCount, setPulseCount] = useState(0);
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let cachedW = 320;
    let cachedH = 240;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cachedW = Math.max(1, rect.width);
      cachedH = Math.max(1, rect.height);
      canvas.width = Math.max(1, Math.floor(cachedW * dpr));
      canvas.height = Math.max(1, Math.floor(cachedH * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const createEmber = (width: number, height: number, fromCenter = false): Ember => ({
      x: fromCenter ? width * 0.5 + (Math.random() - 0.5) * 40 : Math.random() * width,
      y: fromCenter ? height * 0.55 + (Math.random() - 0.5) * 20 : height + Math.random() * 24,
      vx: (Math.random() - 0.5) * (fromCenter ? 2.4 : 0.65),
      vy: -(fromCenter ? 1.4 + Math.random() * 2.4 : 0.45 + Math.random() * 1.15),
      size: 1.2 + Math.random() * 2.4,
      alpha: 0.45 + Math.random() * 0.55,
      hue: 12 + Math.random() * 28,
    });

    const embers: Ember[] = Array.from({ length: 24 }, () => {
      const e = createEmber(cachedW, cachedH, false);
      e.y = Math.random() * cachedH;
      return e;
    });

    if (reducedMotion) {
      ctx.clearRect(0, 0, cachedW, cachedH);
      for (const e of embers) {
        ctx.beginPath();
        ctx.fillStyle = `hsla(${e.hue}, 95%, 58%, ${e.alpha * 0.65})`;
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    let frameId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, cachedW, cachedH);

      while (burstQueueRef.current > 0 && embers.length < 48) {
        embers.push(createEmber(cachedW, cachedH, true));
        burstQueueRef.current -= 1;
      }

      for (let i = embers.length - 1; i >= 0; i -= 1) {
        const e = embers[i];
        e.x += e.vx + Math.sin(e.y * 0.03) * 0.25;
        e.y += e.vy;
        e.alpha -= 0.0045;

        if (e.y < -12 || e.alpha <= 0.02) {
          if (embers.length > 36) {
            embers.splice(i, 1);
          } else {
            embers[i] = createEmber(cachedW, cachedH, false);
          }
          continue;
        }

        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.size * 3.2);
        grad.addColorStop(0, `hsla(${e.hue + 14}, 100%, 75%, ${e.alpha})`);
        grad.addColorStop(0.5, `hsla(${e.hue}, 95%, 50%, ${e.alpha * 0.7})`);
        grad.addColorStop(1, `hsla(${e.hue}, 95%, 40%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  const triggerHellfire = () => {
    burstQueueRef.current += 20;
    setPulseCount((prev) => prev + 1);
    setIsPulsing(true);
    window.setTimeout(() => setIsPulsing(false), 620);
  };

  return (
    <div className="relative flex min-h-[250px] flex-col items-center justify-between overflow-hidden rounded-2xl border border-red-500/35 bg-gradient-to-b from-[#1A0708] via-[#26090A] to-[#0E0405] p-5 text-center">
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Hellfire pulse wave */}
      <AnimatePresence>
        {isPulsing && !reducedMotion && (
          <motion.div
            key={pulseCount}
            initial={{ scale: 0.35, opacity: 0.9 }}
            animate={{ scale: 2.8, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              background:
                'radial-gradient(circle, rgba(249,115,22,0.42) 0%, rgba(220,38,38,0.18) 55%, transparent 75%)',
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-orange-400 shadow-[0_0_50px_rgba(239,68,68,0.85)]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 flex w-full items-center justify-between">
        <span className="font-cinzel text-[11px] font-bold uppercase tracking-[0.22em] text-red-300/90">
          Santuário · Tristram
        </span>
        <span className="font-mono-label rounded-full border border-red-400/30 bg-red-950/70 px-2.5 py-0.5 text-[10px] text-orange-200">
          Selos: {pulseCount}
        </span>
      </div>

      {/* Clickable Incandescent Rune Seal */}
      <motion.button
        type="button"
        onClick={triggerHellfire}
        whileTap={reducedMotion ? undefined : { scale: 0.92 }}
        className="group relative z-10 my-2 flex h-28 w-28 cursor-pointer items-center justify-center rounded-full border border-red-400/45 bg-black/55 shadow-[0_0_32px_rgba(220,38,38,0.45),inset_0_0_24px_rgba(249,115,22,0.3)] transition-shadow hover:border-orange-300 hover:shadow-[0_0_46px_rgba(249,115,22,0.75)]"
        aria-label="Ativar Selo Rúnico Incandescente de Diablo"
      >
        <svg
          viewBox="0 0 100 100"
          className={`h-[88px] w-[88px] text-orange-400 transition-transform duration-500 ${
            isPulsing ? 'scale-110 text-amber-200' : 'group-hover:rotate-12'
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="50" cy="50" r="42" strokeOpacity="0.6" strokeDasharray="4 4" />
          <circle cx="50" cy="50" r="32" strokeOpacity="0.85" />
          <polygon points="50,12 84,72 16,72" strokeOpacity="0.9" />
          <polygon points="50,88 84,28 16,28" strokeOpacity="0.55" />
          <circle cx="50" cy="50" r="8" fill="currentColor" fillOpacity="0.35" />
        </svg>
        <Flame
          className="pointer-events-none absolute h-6 w-6 text-amber-200 drop-shadow-[0_0_12px_rgba(251,146,60,0.95)]"
          aria-hidden="true"
        />
      </motion.button>

      <p className="font-cinzel relative z-10 text-xs tracking-wide text-orange-200/85">
        {pulseCount === 0
          ? 'Toque o Selo Rúnico para despertar o pulso infernal'
          : pulseCount >= 5
            ? 'O Senhor do Terror despertou nas brasas de Santuário.'
            : 'Pulso infernal liberado! Brasas intensificadas.'}
      </p>
    </div>
  );
}

/* ============================================================================
 * Easter Egg #3: The Witcher 3 — Vibrating Wolf Medallion + 5 Clickable Signs
 * ============================================================================ */
function WitcherEasterEgg({
  reducedMotion,
  activeSign,
  onSelectSign,
}: {
  reducedMotion: boolean;
  activeSign: WitcherSign;
  onSelectSign: (sign: WitcherSign) => void;
}) {
  const [isHumVibrating, setIsHumVibrating] = useState(false);
  const [castKey, setCastKey] = useState(0);

  const triggerMedallion = () => {
    setIsHumVibrating(true);
    window.setTimeout(() => setIsHumVibrating(false), 580);
  };

  const handleCastSign = (sign: WitcherSign) => {
    onSelectSign(sign);
    setCastKey((prev) => prev + 1);
    triggerMedallion();
  };

  return (
    <div
      style={{
        borderColor: `${activeSign.color}55`,
        boxShadow: `inset 0 0 60px ${activeSign.glow}`,
      }}
      className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border bg-[#101317] p-5 transition-colors duration-300"
    >
      {/* Brief Rune Burst overlay */}
      <AnimatePresence>
        {castKey > 0 && !reducedMotion && (
          <motion.div
            key={castKey}
            initial={{ opacity: 0.85, scale: 0.5 }}
            animate={{ opacity: 0, scale: 2.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{ color: activeSign.color }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-24 w-24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d={activeSign.path} />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top: Wolf Medallion + Vibration Readout */}
      <div className="relative z-10 flex items-center gap-4">
        <motion.button
          type="button"
          onClick={triggerMedallion}
          onMouseEnter={triggerMedallion}
          animate={
            isHumVibrating && !reducedMotion
              ? {
                  x: [0, -3, 3, -2, 2, -1, 0],
                  y: [0, 1, -1, 2, -1, 0],
                  rotate: [0, -3, 3, -2, 2, 0],
                }
              : { x: 0, y: 0, rotate: 0 }
          }
          transition={{ duration: 0.42, ease: 'easeInOut' }}
          style={{
            borderColor: `${activeSign.color}88`,
            boxShadow: isHumVibrating ? `0 0 28px ${activeSign.glow}` : undefined,
          }}
          aria-label="Tocar Medalhão da Escola do Lobo"
          className="relative flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-full border bg-gradient-to-b from-zinc-800 to-zinc-950 text-zinc-200 shadow-lg"
        >
          {/* Custom Wolf School Medallion SVG */}
          <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
            <path
              d="M9 11 L17 19 L24 14 L31 19 L39 11 L37 27 L31 35 L24 41 L17 35 L11 27 Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
              fill="rgba(255,255,255,0.06)"
            />
            <polygon points="16,24 21,26 17,28" fill={activeSign.color} />
            <polygon points="32,24 27,26 31,28" fill={activeSign.color} />
            <path d="M21 33 L24 36 L27 33" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </motion.button>

        <div className="min-w-0">
          <span className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
            Escola do Lobo · Sinal {activeSign.name}
          </span>
          <p className="mt-1 text-xs font-medium leading-relaxed text-white/90">
            {isHumVibrating
              ? 'O medalhão está vibrando... Lugar de Poder, com certeza.'
              : activeSign.effectText}
          </p>
        </div>
      </div>

      {/* 5 Clickable Witcher Signs */}
      <div className="relative z-10 mt-4 grid grid-cols-5 gap-2" role="group" aria-label="Sinais de Bruxo">
        {WITCHER_SIGNS.map((sign) => {
          const isSelected = sign.id === activeSign.id;
          return (
            <button
              key={sign.id}
              type="button"
              onClick={() => handleCastSign(sign)}
              aria-pressed={isSelected}
              style={{
                borderColor: isSelected ? sign.color : 'rgba(255,255,255,0.12)',
                backgroundColor: isSelected ? `${sign.color}22` : 'rgba(0,0,0,0.35)',
                color: isSelected ? sign.color : 'rgba(255,255,255,0.75)',
              }}
              className="pressable flex flex-col items-center justify-center gap-1 rounded-xl border py-2.5 text-center transition-colors hover:border-white/35"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d={sign.path} />
              </svg>
              <span className="font-mono-label text-[10px] font-semibold tracking-wider">
                {sign.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * Easter Egg #4: Castlevania — Blood Moon + Retro HUD + Vampire Killer Whip
 * ============================================================================ */
function CastlevaniaEasterEgg({ reducedMotion }: { reducedMotion: boolean }) {
  const [hearts, setHearts] = useState(15);
  const [slashCount, setSlashCount] = useState(0);
  const [isSlashing, setIsSlashing] = useState(false);

  const strikeWhip = () => {
    setHearts((prev) => Math.min(99, prev + 5));
    setSlashCount((prev) => prev + 1);
    setIsSlashing(true);
    window.setTimeout(() => setIsSlashing(false), 380);
  };

  return (
    <div className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border-2 border-red-900/75 bg-gradient-to-b from-[#160509] via-[#21070D] to-[#0D0306] p-5 shadow-[inset_0_0_40px_rgba(153,27,27,0.35)]">
      {/* Ornate Gothic Corner Filigree */}
      <span
        className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l-2 border-t-2 border-amber-400/55"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-2 top-2 h-4 w-4 border-r-2 border-t-2 border-amber-400/55"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-amber-400/55"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-amber-400/55"
        aria-hidden="true"
      />

      {/* Crimson Blood Moon */}
      <motion.div
        animate={
          isSlashing && !reducedMotion
            ? { scale: [1, 1.09, 1], filter: ['brightness(1)', 'brightness(1.4)', 'brightness(1)'] }
            : undefined
        }
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute -right-5 -top-5 h-32 w-32 rounded-full bg-gradient-to-br from-red-500 via-red-700 to-rose-950 opacity-80 shadow-[0_0_55px_rgba(220,38,38,0.75)]"
        aria-hidden="true"
      />

      {/* Diagonal Vampire Killer Whip Slash Streak */}
      <AnimatePresence>
        {isSlashing && (
          <motion.div
            key={slashCount}
            initial={reducedMotion ? { opacity: 0.9, rotate: -18 } : { scaleX: 0, opacity: 1, rotate: -18 }}
            animate={reducedMotion ? { opacity: 0, rotate: -18 } : { scaleX: 1, opacity: 0, rotate: -18 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '0% 50%' }}
            className="pointer-events-none absolute left-[-10%] top-1/2 z-20 h-1.5 w-[125%] rounded-full bg-gradient-to-r from-transparent via-amber-100 to-red-400 shadow-[0_0_24px_rgba(253,224,71,0.95),0_0_40px_rgba(239,68,68,0.9)]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Retro Castlevania HUD */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-400/25 bg-black/60 px-3.5 py-2.5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="font-mono-label w-6 text-[10px] font-bold text-red-300">HP</span>
            <div className="flex gap-0.5" aria-label="HP cheio">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-1.5 rounded-[1px] ${i < 10 ? 'bg-red-500' : 'bg-red-950'}`}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-label w-6 text-[10px] font-bold text-sky-300">MP</span>
            <div className="flex gap-0.5" aria-label="MP em 75%">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2 w-1.5 rounded-[1px] ${i < 9 ? 'bg-sky-400' : 'bg-sky-950'}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-950/60 px-3 py-1.5">
          <Heart className="h-4 w-4 fill-rose-400 text-rose-300" aria-hidden="true" />
          <span className="font-mono-label text-xs font-bold tabular-nums text-rose-100">
            HEARTS {String(hearts).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Action Area */}
      <div className="relative z-10 mt-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <span className="font-cinzel flex items-center gap-1.5 text-xs font-bold tracking-widest text-amber-200/90">
            <Moon className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
            DRACULA&apos;S KEEP · STAGE 01
          </span>
          <p className="mt-1 text-xs text-rose-100/75">
            {slashCount === 0
              ? 'Quebre os candelabros com o chicote para coletar corações.'
              : `Chicoteada #${slashCount}: +5 corações coletados sob a Lua de Sangue!`}
          </p>
        </div>

        <button
          type="button"
          onClick={strikeWhip}
          className="pressable inline-flex shrink-0 items-center gap-2 rounded-xl border border-amber-300/50 bg-gradient-to-r from-red-700 to-rose-800 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-amber-100 shadow-[0_8px_24px_-8px_rgba(220,38,38,0.85)] hover:from-red-600 hover:to-rose-700"
        >
          <Swords className="h-4 w-4 text-amber-300" aria-hidden="true" />
          Vampire Killer
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * Main Component: GamerVault
 * ============================================================================ */
export function GamerVault() {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const [activeIndex, setActiveIndex] = useState(0);
  const [witcherSign, setWitcherSign] = useState<WitcherSign>(WITCHER_SIGNS[0]);

  const activeRelic: GameRelic = GAME_RELICS[activeIndex] ?? GAME_RELICS[0];

  const stageAccent =
    activeRelic.id === 'witcher' ? witcherSign.color : activeRelic.accent;

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % GAME_RELICS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + GAME_RELICS.length) % GAME_RELICS.length);
    }
  }, []);

  const getRelicIcon = (id: GameRelic['id']) => {
    switch (id) {
      case 'sonic':
        return Zap;
      case 'diablo':
        return Flame;
      case 'witcher':
        return Shield;
      case 'castlevania':
        return Moon;
    }
  };

  return (
    <section
      id="games"
      aria-labelledby="gamer-vault-heading"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="mx-auto max-w-7xl px-4 py-10 outline-none sm:px-6 sm:py-12 lg:px-20 lg:py-12"
    >
      <div
        style={{
          borderColor: `${stageAccent}80`,
          boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.72), 0 0 0 1px ${stageAccent}45, 0 0 38px -14px ${stageAccent}55`,
        }}
        className="relative overflow-hidden rounded-3xl border bg-[#0F1216] p-4 text-white transition-[border-color,box-shadow] duration-500 sm:p-8 lg:p-10"
      >
      {/* Dynamic Ambient Aura matching the active game (and active Witcher Sign!) */}
      <div
        style={{
          background: `radial-gradient(620px circle at 82% 18%, ${stageAccent}28, transparent 62%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-all duration-500"
        aria-hidden="true"
      />

      {/* Header + Multiplatform Console Pills */}
      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/80">
            <Gamepad2
              style={{ color: stageAccent }}
              className="h-3.5 w-3.5 transition-colors duration-500"
              aria-hidden="true"
            />
            Cofre Gamer · Multiplataforma
          </span>

          <h2
            id="gamer-vault-heading"
            className="font-syne mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Quatro relíquias que moram na minha história
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-white/70 sm:text-[15px]">
            Do Mega Drive até o setup atual: selecione uma relíquia abaixo e teste o easter egg
            interativo de cada universo direto no palco.
          </p>
        </div>

        {/* Static Multiplatform Heritage Badge (no fake non-functional buttons) */}
        <div
          style={{ borderColor: `${stageAccent}35` }}
          className="flex flex-col items-start gap-1.5 rounded-2xl border bg-black/40 px-4 py-3 transition-colors duration-500 lg:items-end"
        >
          <div className="inline-flex items-center gap-2 font-mono-label text-xs font-semibold text-white/90">
            <Gamepad2
              style={{ color: stageAccent }}
              className="h-4 w-4 transition-colors duration-500"
              aria-hidden="true"
            />
            <span>Vividos no PlayStation</span>
          </div>
          <span className="font-mono-label text-[11px] text-white/60">
            Setup atual: PC · Xbox · PS5
          </span>
        </div>
      </div>

      {/* 4 Tactile Cartridge / Relic Tabs */}
      <div
        role="tablist"
        aria-label="Selecionar relíquia gamer"
        className="relative z-10 mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        {GAME_RELICS.map((relic, index) => {
          const Icon = getRelicIcon(relic.id);
          const isSelected = index === activeIndex;
          return (
            <button
              key={relic.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(index)}
              style={
                {
                  borderColor: isSelected ? `${relic.accent}99` : 'rgba(255,255,255,0.1)',
                  '--tw-ring-color': relic.accent,
                } as React.CSSProperties
              }
              className={`pressable group relative flex flex-col items-start overflow-hidden rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                isSelected
                  ? 'bg-white/[0.08] shadow-[0_14px_34px_-16px_rgba(0,0,0,0.8)]'
                  : 'bg-white/[0.025] hover:bg-white/[0.05]'
              }`}
            >
              {/* Cartridge top notch accent bar */}
              <span
                style={{ backgroundColor: relic.accent }}
                className={`absolute inset-x-0 top-0 h-1 transition-opacity ${
                  isSelected ? 'opacity-100' : 'opacity-30 group-hover:opacity-65'
                }`}
                aria-hidden="true"
              />

              <div className="flex w-full items-center justify-between gap-2">
                <span
                  style={{
                    color: relic.accent,
                    backgroundColor: `${relic.accent}1A`,
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono-label text-[10px] uppercase tracking-widest text-white/45">
                  0{index + 1}
                </span>
              </div>

              <span
                className={`mt-3 text-sm font-bold tracking-tight text-white sm:text-base ${
                  relic.id === 'diablo' || relic.id === 'castlevania' ? 'font-cinzel' : 'font-syne'
                }`}
              >
                {relic.title}
              </span>
              <span className="mt-0.5 line-clamp-1 text-[11px] text-white/55">
                {relic.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Relic Stage — Carousel Effect #3: Diagonal Clip-Path Wipe + Scale Settle */}
      <div
        style={{ borderColor: `${stageAccent}38` }}
        className="relative z-10 mt-6 overflow-hidden rounded-2xl border bg-black/40 transition-colors duration-500"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRelic.id}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : {
                    clipPath: 'polygon(0% 0%, 16% 0%, 0% 100%, 0% 100%)',
                    scale: 1.035,
                    opacity: 0.75,
                  }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : {
                    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                    scale: 1,
                    opacity: 1,
                  }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : {
                    clipPath: 'polygon(100% 0%, 100% 0%, 84% 100%, 100% 100%)',
                    scale: 0.985,
                    opacity: 0.5,
                  }
            }
            transition={
              reducedMotion
                ? { duration: 0.16 }
                : { duration: 0.44, ease: [0.22, 1, 0.36, 1] }
            }
            className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-center lg:gap-8"
          >
            {/* Left: Relic Editorial Info */}
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{
                    borderColor: `${stageAccent}55`,
                    color: stageAccent,
                    backgroundColor: `${stageAccent}18`,
                  }}
                  className="font-mono-label rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
                >
                  {activeRelic.franchise}
                </span>

                <span className="font-mono-label rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-white/80">
                  Jogado no PlayStation
                </span>
              </div>

              <div>
                <h3
                  className={`text-2xl font-bold tracking-tight text-white sm:text-3xl ${
                    activeRelic.id === 'diablo' || activeRelic.id === 'castlevania'
                      ? 'font-cinzel'
                      : 'font-syne'
                  }`}
                >
                  {activeRelic.title}
                </h3>
                <p
                  style={{ color: stageAccent }}
                  className="mt-1 text-xs font-semibold uppercase tracking-wider"
                >
                  {activeRelic.subtitle} · {activeRelic.era}
                </p>
              </div>

              <p className="text-sm font-medium italic text-white/90">
                &ldquo;{activeRelic.favoriteMemory}&rdquo;
              </p>

              <p className="text-sm leading-7 text-white/75">{activeRelic.story}</p>

              <div className="mt-1 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-white/75">
                <CircleDot
                  style={{ color: stageAccent }}
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-white">Easter egg:</strong>{' '}
                  {activeRelic.easterEggHint}
                </span>
              </div>
            </div>

            {/* Right: Live Per-Game Interactive Easter Egg Stage */}
            <div>
              {activeRelic.id === 'sonic' && <SonicEasterEgg reducedMotion={reducedMotion} />}
              {activeRelic.id === 'diablo' && <DiabloEasterEgg reducedMotion={reducedMotion} />}
              {activeRelic.id === 'witcher' && (
                <WitcherEasterEgg
                  reducedMotion={reducedMotion}
                  activeSign={witcherSign}
                  onSelectSign={setWitcherSign}
                />
              )}
              {activeRelic.id === 'castlevania' && (
                <CastlevaniaEasterEgg reducedMotion={reducedMotion} />
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      </div>
    </section>
  );
}
