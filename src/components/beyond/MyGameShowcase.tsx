import { ArrowUpRight, Crown, Gamepad2, PawPrint, Play } from 'lucide-react';
import { MY_GAME } from '@/data/beyondCode';

export function MyGameShowcase() {
  const { accent } = MY_GAME;

  return (
    <section
      id="meu-jogo"
      aria-labelledby="my-game-heading"
      className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-12 lg:px-20"
    >
      <div
        style={{
          borderColor: `${accent}66`,
          boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.72), 0 0 38px -14px ${accent}55`,
        }}
        className="relative overflow-hidden rounded-3xl border bg-[#0F1614] p-4 text-white sm:p-8 lg:p-10"
      >
        <div
          style={{
            background: `radial-gradient(620px circle at 85% 30%, ${accent}26, transparent 65%)`,
          }}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 grid gap-9 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
          <div className="flex min-w-0 flex-col">
            <span className="font-mono-label inline-flex items-center gap-1.5 self-start rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/80">
              <Gamepad2 style={{ color: accent }} className="h-3.5 w-3.5" aria-hidden="true" />
              Jogo autoral
            </span>

            <h2
              id="my-game-heading"
              className="font-syne mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {MY_GAME.title}, o jogo que eu criei
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/75 sm:text-[15px]">
              {MY_GAME.description}
            </p>

            <ul className="mt-5 flex flex-col gap-2">
              {MY_GAME.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="font-syne flex items-start gap-2.5 text-base font-bold leading-6 text-white"
                >
                  <PawPrint
                    style={{ color: accent }}
                    className="mt-1 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {/* Real cats next to their in-game versions */}
            <p className="mt-6 flex items-start gap-2 text-sm leading-6 text-white/75">
              <Crown className="mt-1 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
              <span>{MY_GAME.heroesNote}</span>
            </p>
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
              {MY_GAME.heroes.map((hero) => (
                <li
                  key={hero.id}
                  style={{ borderColor: `${hero.accent}40` }}
                  className="flex flex-col items-center rounded-2xl border bg-white/[0.04] px-2 py-3 text-center"
                >
                  <div className="relative">
                    <img
                      src={hero.sprite}
                      alt={`${hero.name} em pixel art no jogo`}
                      width={160}
                      height={160}
                      loading="lazy"
                      decoding="async"
                      className="h-20 w-20 object-contain [image-rendering:pixelated] sm:h-24 sm:w-24"
                    />
                    <img
                      src={hero.photo}
                      alt={`Foto do gato real que inspirou ${hero.name}`}
                      loading="lazy"
                      decoding="async"
                      style={{ borderColor: hero.accent }}
                      className="absolute -bottom-1 -left-1 h-8 w-8 rounded-full border-2 object-cover sm:-left-3 sm:h-10 sm:w-10"
                    />
                  </div>
                  <h3 className="font-syne mt-2.5 text-sm font-bold text-white sm:text-base">
                    {hero.name}
                  </h3>
                  <p className="text-[11px] leading-4 text-white/65">{hero.role}</p>
                  <p style={{ color: hero.accent }} className="mt-1 text-[11px] font-semibold">
                    {hero.strength}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a
                href={MY_GAME.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: accent }}
                className="pressable inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[#0B1210] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Jogar agora</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">(abre em nova aba)</span>
              </a>
              <p className="font-mono-label text-center text-[11px] leading-5 text-white/60 sm:text-left">
                Feito com {MY_GAME.stack.join(' · ')}
              </p>
            </div>
          </div>

          {/* Real in-game screenshots */}
          <div className="relative mx-auto flex w-full max-w-[400px] items-center justify-center py-3">
            <img
              src={MY_GAME.screenshots.home}
              alt="Tela inicial do jogo Jornada dos Gatinhos, com os heróis em pixel art"
              width={520}
              height={1040}
              loading="lazy"
              decoding="async"
              className="w-[52%] translate-x-[8%] -rotate-6 rounded-[1.5rem] border-4 border-[#26302C] shadow-2xl"
            />
            <img
              src={MY_GAME.screenshots.gameplay}
              alt="Partida em andamento: Luke enfrenta ratos com magia na Fase 1"
              width={520}
              height={1040}
              loading="lazy"
              decoding="async"
              className="relative w-[52%] -translate-x-[8%] translate-y-4 rotate-3 rounded-[1.5rem] border-4 border-[#26302C] shadow-2xl"
            />
          </div>
        </div>

        {/* What the trio stands for */}
        <div className="relative z-10 mt-12 border-t border-white/10 pt-9 sm:mt-14 sm:pt-10">
          <h3 className="font-syne text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {MY_GAME.heroesMeaning.title}
          </h3>
          <p className="mt-3 max-w-3xl text-base leading-8 text-white/85 sm:text-lg sm:leading-9">
            {MY_GAME.heroesMeaning.text}
          </p>
          <p className="font-syne mt-3 text-lg font-bold leading-8 text-[#7DD3FC] sm:text-xl">
            {MY_GAME.heroesMeaning.closing}
          </p>
        </div>

        {/* Game systems, each with a real in-game screen */}
        <div className="relative z-10 mt-12 border-t border-white/10 pt-9 sm:mt-14 sm:pt-10">
          <h3 className="font-syne text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Muito além da campanha
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/75 sm:text-[15px]">
            {MY_GAME.featuresIntro}
          </p>

          <ul className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
            {MY_GAME.features.map((feature) => (
              <li key={feature.id} className="flex min-w-0 flex-col">
                <img
                  src={feature.image}
                  alt={feature.imageAlt}
                  width={716}
                  height={790}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[716/790] w-full rounded-2xl border border-white/15 object-cover object-top"
                />
                <h4 className="font-syne mt-4 text-lg font-bold text-white">{feature.title}</h4>
                <p className="mt-1.5 text-sm leading-6 text-white/75">{feature.description}</p>
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {MY_GAME.extras.map((extra) => (
              <div key={extra.title}>
                <dt style={{ color: accent }} className="font-syne text-base font-bold">
                  {extra.title}
                </dt>
                <dd className="mt-1 text-sm leading-6 text-white/75">{extra.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
