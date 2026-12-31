import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Download, Mail, Sparkles } from 'lucide-react';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { Header } from '@/components/Header';
import { HeroPortrait3D } from '@/components/HeroPortrait3D';
import { InteractiveCases } from '@/components/InteractiveCases';
import { KineticMarquee } from '@/components/KineticMarquee';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCES,
  LIFE_HIGHLIGHTS,
  METRICS,
  PROFILE,
  SITE_URL,
  STACK_ROWS,
} from '@/data/profile';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

// Dados estruturados (schema.org): apresentam a página aos buscadores como o perfil de uma pessoa.
const PROFILE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}/#perfil`,
  url: SITE_URL,
  name: `${PROFILE.name} | ${PROFILE.role}`,
  inLanguage: 'pt-BR',
  mainEntity: {
    '@type': 'Person',
    '@id': `${SITE_URL}/#andre-sales`,
    name: PROFILE.name,
    url: SITE_URL,
    image: `${SITE_URL}${PROFILE.portrait}`,
    jobTitle: PROFILE.role,
    description:
      'Software Engineer Full Stack e especialista em agentes de IA, MCP e arquitetura de software.',
    worksFor: { '@type': 'Organization', name: PROFILE.company },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'São Paulo',
      addressRegion: 'SP',
      addressCountry: 'BR',
    },
    knowsAbout: STACK_ROWS.map((row) => row.area),
    sameAs: [PROFILE.linkedin, PROFILE.github],
  },
};

export default function HomePage() {
  const featuredCase = CASE_STUDIES.find((c) => c.featured) ?? CASE_STUDIES[0];
  const secondaryCases = CASE_STUDIES.filter((c) => c !== featuredCase);

  return (
    <div id="topo" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PROFILE_JSON_LD).replace(/</g, '\\u003c'),
        }}
      />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--color-on-accent)]"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" tabIndex={-1}>
        {/* Hero — Choreographed one-shot entrance + 3D Spring Tilt Portrait */}
        <section className="mx-auto max-w-7xl px-6 pt-12 pb-16 lg:px-20 lg:pt-20 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.85fr] lg:gap-20">
            <div className="flex min-w-0 flex-col gap-6">
              <div className="hero-pill inline-flex w-fit items-center gap-2.5 rounded-full border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_80%,transparent)] px-3.5 py-1.5 shadow-[var(--shadow-card)]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[var(--color-text)] sm:text-[13px]">
                  {PROFILE.role} · <span className="text-[var(--color-accent)]">{PROFILE.company}</span> ({PROFILE.locationShort})
                </span>
              </div>

              <div className="hero-lead flex flex-col gap-5">
                <h1 className="font-display text-[clamp(2.35rem,5vw,4.15rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-[var(--color-text)]">
                  Engenharia, arquitetura e agentes de IA com visão humana.
                </h1>

                <p className="max-w-xl text-base leading-7 text-[var(--color-muted)] sm:text-[17px] sm:leading-[1.7]">
                  Sou {PROFILE.name}. Depois de aprofundar arquitetura e criar o catálogo de agentes
                  de IA em um time de especialistas na XP Inc., hoje sou referência em IA na{' '}
                  {PROFILE.company}, implementando agentes em paralelo e servidores MCP em projetos
                  de dados e full-stack.
                </p>
              </div>

              <div className="hero-cta flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#cases"
                  className="pressable inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3.5 text-sm font-medium text-[var(--color-on-accent)] hover:bg-[var(--color-accent-hover)]"
                >
                  <span>Ver cases de IA</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.resumePdf}
                  download="Andre-Sales-Curriculo.pdf"
                  className="pressable inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3.5 text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-accent)]"
                >
                  <Download className="h-4 w-4 opacity-75" aria-hidden="true" />
                  <span>Baixar Currículo (PDF)</span>
                </a>
              </div>
            </div>

            <HeroPortrait3D
              portraitSrc={PROFILE.portrait}
              catsSrc={PROFILE.lukeAnakinSprite}
              caption={`${PROFILE.name} · IA & Full-Stack · ${PROFILE.locationShort}`}
            />
          </div>
        </section>

        {/* Kinetic Editorial Marquee */}
        <KineticMarquee />

        {/* Metrics Rail + Sobre & Fora do Código */}
        <section id="sobre" className="bg-[color-mix(in_srgb,var(--color-bg-subtle)_55%,transparent)]">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-20 lg:py-24">
            <ScrollReveal>
              <div className="editorial-card grid divide-y divide-[var(--color-border)] rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {METRICS.map((item) => (
                  <div key={item.label} className="flex min-w-0 flex-col gap-1.5 p-6 lg:p-8">
                    <span
                      className={`font-display text-3xl leading-tight font-semibold tracking-[-0.02em] tabular-nums ${
                        item.accent ? 'text-[var(--color-accent)]' : 'text-[var(--color-text)]'
                      }`}
                    >
                      {item.value}
                    </span>
                    <span className="text-sm leading-5 text-[var(--color-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={60}>
              <div className="grid gap-12 pt-16 lg:grid-cols-[1.25fr_0.85fr] lg:gap-16">
                <div className="flex min-w-0 flex-col gap-5">
                  <h2 className="font-display text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-[var(--color-text)] sm:text-4xl">
                    Da psicologia à arquitetura e agentes de IA.
                  </h2>
                  <p className="text-base leading-7 text-[var(--color-muted)]">
                    Comecei minha trajetória na Psicologia (Mackenzie) e Análise do Comportamento
                    (USP) antes de migrar para Engenharia de Software (FIAP e Pós em Front-End). Na
                    XP Inc., aprendi arquitetura na prática em um time de especialistas liderando o
                    catálogo corporativo de agentes de IA; hoje, na WeVets, levo agentes em paralelo
                    e MCP para os projetos para multiplicar a produtividade do time e dos usuários.
                  </p>
                  <p className="text-base leading-7 text-[var(--color-muted)]">
                    Essa mistura faz eu olhar para código, arquitetura e IA sempre pelo mesmo
                    filtro: resolver problemas reais e deixar a rotina das pessoas mais leve. ✨
                  </p>
                </div>

                <aside className="flex min-w-0 flex-col gap-5 border-t border-[var(--color-border)] pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <h3 className="font-display text-sm font-semibold tracking-tight text-[var(--color-text)]">
                    Formação acadêmica
                  </h3>
                  {EDUCATION.map((edu) => (
                    <div key={edu.title} className="flex flex-col gap-1">
                      <span className="font-mono-label text-[11px] text-[var(--color-accent)]">
                        {edu.period}
                      </span>
                      <span className="text-[15px] font-semibold text-[var(--color-text)]">
                        {edu.title}
                      </span>
                      <span className="text-sm text-[var(--color-muted)]">{edu.institution}</span>
                    </div>
                  ))}
                </aside>
              </div>
            </ScrollReveal>

            {/* Fora do Código */}
            <ScrollReveal delayMs={90}>
              <div className="mt-16 border-t border-[var(--color-border)] pt-10">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-7">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--color-text)]">
                      Fora do código
                    </h3>
                    <span className="text-sm text-[var(--color-muted)]" aria-hidden="true">
                      🐱 🎧 ☕ 🧠
                    </span>
                  </div>
                  <Link
                    href="/alem-do-codigo"
                    className="pressable inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--color-accent)_40%,transparent)] bg-[var(--color-accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--color-accent)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-on-accent)]"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Explorar o André fora do terminal</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid gap-8 md:grid-cols-3 md:gap-9">
                  {LIFE_HIGHLIGHTS.map((item, idx) => (
                    <div
                      key={item.title}
                      className={`flex items-center gap-5 ${
                        idx > 0 ? 'md:border-l md:border-[var(--color-border)] md:pl-7' : ''
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        loading="lazy"
                        className="pixel-art pixel-sprite shrink-0 object-contain"
                        style={{ width: item.width, height: item.height }}
                      />
                      <div className="flex min-w-0 flex-col gap-1">
                        <h4 className="font-display text-base font-semibold text-[var(--color-text)]">
                          {item.title}
                        </h4>
                        <p className="text-sm leading-5 text-[var(--color-muted)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Cases de IA & Arquitetura — Interactive Spotlight Bento */}
        <section id="cases" className="border-t border-[var(--color-border)]">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-20 lg:py-28">
            <ScrollReveal>
              <div className="flex flex-wrap items-end justify-between gap-4 pb-12">
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-[var(--color-accent)]">
                    Cases de IA e arquitetura
                  </span>
                  <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                    Impacto real em produção.
                  </h2>
                </div>
                <span className="font-mono-label text-xs text-[var(--color-muted)]">
                  WeVets · XP Inc.
                </span>
              </div>

              <InteractiveCases featuredCase={featuredCase} secondaryCases={secondaryCases} />
            </ScrollReveal>
          </div>
        </section>

        {/* Experiência & Stack — Swiss Sticky Editorial Grid */}
        <section
          id="experiencia"
          className="border-t border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-bg-subtle)_55%,transparent)]"
        >
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-20 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[19rem_1fr] lg:gap-16">
              <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
                <h2 className="font-display text-3xl leading-[1.12] font-semibold tracking-[-0.02em] sm:text-4xl">
                  Experiência em produção.
                </h2>
                <p className="text-sm leading-6 text-[var(--color-muted)]">
                  Evolução de engenharia full-stack até arquitetura de IA, plataformas de dados e
                  agentes em escala corporativa.
                </p>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  translate="no"
                  className="-my-1.5 inline-flex w-fit items-center gap-1.5 py-1.5 font-mono-label text-xs text-[var(--color-accent)] underline underline-offset-4 transition-opacity hover:opacity-80"
                >
                  <span>linkedin.com/in/asalesg</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <ol className="relative flex flex-col divide-y divide-[var(--color-border)] border-t border-[var(--color-border)] lg:border-t-0">
                {EXPERIENCES.map((exp, idx) => (
                  <li
                    key={`${exp.company}-${exp.period}`}
                    className={`flex min-w-0 flex-col gap-3 ${idx === 0 ? 'pt-8 pb-9 lg:pt-0' : 'py-9'}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {exp.current && (
                          <span
                            className="h-2 w-2 rounded-full bg-[var(--color-accent)]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="font-display text-xl font-semibold text-[var(--color-text)]">
                          {exp.company}
                        </span>
                        <span className="text-sm text-[var(--color-muted)]">· {exp.location}</span>
                      </div>
                      <span
                        className={`font-mono-label text-xs font-medium ${
                          exp.current ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'
                        }`}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-medium text-[var(--color-text)]">
                      {exp.role}
                    </h3>

                    <p className="text-[15px] leading-6 text-[var(--color-muted)]">{exp.summary}</p>

                    {exp.highlights && (
                      <ul className="flex flex-col gap-2 pt-1 text-sm leading-6 text-[var(--color-text)]">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5">
                            <span
                              className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </div>

            <ScrollReveal>
              <div className="mt-16 border-t border-[var(--color-border)] pt-14">
                <div className="pb-6">
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                    Stack técnica &amp; domínio
                  </h3>
                </div>

                <div className="editorial-card overflow-hidden rounded-2xl">
                  {STACK_ROWS.map((row, idx) => (
                    <div
                      key={row.area}
                      className={`grid items-center gap-2 px-6 py-4 transition-colors duration-150 hover:bg-[color-mix(in_srgb,var(--color-bg-subtle)_60%,transparent)] md:grid-cols-[15rem_1fr_8rem] md:gap-8 ${
                        idx > 0 ? 'border-t border-[var(--color-border)]' : ''
                      }`}
                    >
                      <span className="font-display text-base font-semibold text-[var(--color-text)]">
                        {row.area}
                      </span>
                      <span className="text-[15px] text-[var(--color-muted)]">{row.tools}</span>
                      <span
                        className={`text-xs font-medium md:text-right ${
                          row.highlight ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'
                        }`}
                      >
                        {row.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Contato — High-Contrast Sculptural Block */}
        <section id="contato" className="border-t border-[var(--color-border)]">
          <div className="mx-auto max-w-7xl px-6 pt-20 pb-12 lg:px-20 lg:pt-24">
            <ScrollReveal>
              <div className="flex flex-col justify-between gap-8 rounded-3xl border border-[var(--color-contrast-border)] bg-[var(--color-contrast-bg)] p-8 text-[var(--color-contrast-text)] shadow-[var(--shadow-portrait)] lg:flex-row lg:items-center lg:p-14">
                <div className="flex min-w-0 max-w-xl flex-col gap-3.5">
                  <h2 className="font-display text-3xl leading-[1.12] font-semibold tracking-[-0.02em] sm:text-4xl">
                    Tem um desafio de IA, projeto ou oportunidade? Vamos conversar.
                  </h2>
                  <p className="text-base leading-7 text-[var(--color-contrast-muted)]">
                    Aberto a conversas sobre arquitetura, agentes de IA, MCP, engenharia full-stack
                    e novos projetos.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="pressable inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-[var(--color-on-accent)] hover:bg-[var(--color-accent-hover)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Enviar e-mail</span>
                  </a>
                  <CopyEmailButton email={PROFILE.email} variant="contrast" />
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable inline-flex items-center gap-1.5 rounded-full border border-[var(--color-contrast-border)] bg-transparent px-5 py-3 text-sm font-medium text-[var(--color-contrast-text)] hover:border-white/30"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4 opacity-75" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* Footer with Luke & Anakin sleeping perched on the border */}
      <footer className="mx-auto max-w-7xl px-6 pt-2 pb-12 lg:px-20">
        <div className="flex justify-center">
          <img
            src={PROFILE.lukeAnakinSleeping}
            alt="Luke e Anakin dormindo juntinhos em pixel art"
            width={156}
            height={64}
            loading="lazy"
            className="pixel-art block h-16 w-[156px] object-contain"
          />
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6 text-center md:flex-row md:text-left">
          <span className="text-xs text-[var(--color-muted)]">
            © 2026 {PROFILE.name} · {PROFILE.location}
          </span>

          <span className="text-[13px] text-[var(--color-muted)]">
            Código, café ☕, fone 🎧 e a supervisão de Luke &amp; Anakin 🐱
          </span>

          <div className="flex flex-wrap justify-center gap-5 text-xs font-medium">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="-my-1.5 py-1.5 text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="-my-1.5 py-1.5 text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="-my-1.5 py-1.5 text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
            >
              E-mail
            </a>
            <a
              href={PROFILE.resumePdf}
              download="Andre-Sales-Curriculo.pdf"
              className="-my-1.5 py-1.5 text-[var(--color-accent)] transition-opacity hover:opacity-80"
            >
              Currículo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
