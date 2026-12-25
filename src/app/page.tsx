import { Header } from '@/components/Header';
import {
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCES,
  LIFE_HIGHLIGHTS,
  METRICS,
  PROFILE,
  STACK_ROWS,
} from '@/data/profile';

export default function HomePage() {
  return (
    <div id="topo" className="min-h-screen">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" tabIndex={-1}>
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-6 pt-12 pb-14 lg:px-20 lg:pt-[72px] lg:pb-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.9fr] lg:gap-16">
            <div className="flex flex-col gap-6">
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="h-2 w-2 rounded-full bg-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span className="font-mono-label text-xs font-medium tracking-widest text-[var(--color-accent)]">
                  SOFTWARE ENGINEER FULL STACK &amp; ESPECIALISTA EM IA · WEVETS · SP
                </span>
              </div>

              <h1 className="font-display text-4xl leading-[1.06] font-semibold tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-[64px]">
                Engenharia, arquitetura e{' '}
                <span className="font-serif-editorial font-normal italic text-[var(--color-accent)]">
                  agentes de IA
                </span>{' '}
                com visão humana.
              </h1>

              <p className="max-w-xl text-base leading-7 text-[var(--color-muted)] sm:text-lg">
                Sou André Sales. Depois de aprofundar arquitetura e criar o catálogo de agentes de
                IA num time de especialistas na XP Inc., hoje sou referência em IA na WeVets —
                implementando agentes em paralelo e servidores MCP em projetos de dados e
                full-stack.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#cases"
                  className="rounded-full bg-[var(--color-accent)] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                >
                  Ver cases de IA
                </a>
                <a
                  href={PROFILE.resumePdf}
                  download="Andre-Sales-Curriculo.pdf"
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]"
                >
                  Baixar Currículo (PDF)
                </a>
              </div>
            </div>

            {/* Portrait + Luke & Anakin corner sprite */}
            <div className="relative mx-auto w-full max-w-[380px] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
              <img
                src={PROFILE.portrait}
                alt="Foto de perfil de André Sales segurando uma xícara de café"
                width={380}
                height={420}
                fetchPriority="high"
                className="aspect-[354/400] w-full rounded-xl object-cover"
              />
              <div className="flex items-center justify-between px-1 pt-3 pb-1">
                <span className="font-mono-label text-[11px] text-[var(--color-muted)]">
                  ANDRÉ SALES · IA &amp; FULL-STACK · SP
                </span>
              </div>
              <img
                src={PROFILE.lukeAnakinSprite}
                alt="Luke e Anakin Skywalker em pixel art ao lado de um notebook"
                width={112}
                height={85}
                className="pixel-art pixel-hover pointer-events-auto absolute -right-4 -bottom-6 hidden h-[85px] w-[112px] object-contain sm:block"
              />
            </div>

            {/* Mobile compact Luke & Anakin strip */}
            <div className="flex items-center gap-3.5 border-t border-[var(--color-border)] pt-4 sm:hidden">
              <img
                src={PROFILE.lukeAnakinSprite}
                alt="Luke e Anakin Skywalker em pixel art"
                width={72}
                height={54}
                className="pixel-art h-[54px] w-[72px] shrink-0 object-contain"
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-display text-sm font-semibold text-[var(--color-text)]">
                  Luke &amp; Anakin 🐱 · 🎧 · ☕
                </span>
                <span className="text-xs leading-4 text-[var(--color-muted)]">
                  Código, música conforme o dia e revisão supervisionada pelos gatos.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics, Sobre & Fora do Código */}
        <section id="sobre" className="border-t border-[var(--color-border)]">
          <div className="mx-auto max-w-7xl px-6 py-14 lg:px-20 lg:py-16">
            <div className="grid gap-8 border-b border-[var(--color-border)] pb-10 sm:grid-cols-3">
              {METRICS.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <span
                    className={`font-serif-editorial text-4xl leading-tight ${
                      item.accent ? 'text-[var(--color-accent)]' : 'text-[var(--color-text)]'
                    }`}
                  >
                    {item.value}
                  </span>
                  <span className="font-mono-label text-xs text-[var(--color-muted)]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid gap-12 pt-12 lg:grid-cols-[1.2fr_0.85fr] lg:gap-16">
              <div className="flex flex-col gap-4">
                <span className="font-mono-label text-xs tracking-widest text-[var(--color-accent)]">
                  01 · SOBRE MIM
                </span>
                <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight text-[var(--color-text)]">
                  Da psicologia à arquitetura e agentes de IA.
                </h2>
                <p className="text-base leading-7 text-[var(--color-muted)]">
                  Comecei minha trajetória na Psicologia (Mackenzie) e Análise do Comportamento
                  (USP) antes de migrar para Engenharia de Software (FIAP e Pós em Front-End). Na XP
                  Inc., aprendi arquitetura na prática em um time de especialistas liderando o
                  catálogo corporativo de agentes de IA; hoje, na WeVets, levo agentes em paralelo e
                  MCP para os projetos para multiplicar a produtividade do time e dos usuários.
                </p>
                <p className="text-base leading-7 text-[var(--color-muted)]">
                  Essa mistura faz eu olhar para código, arquitetura e IA sempre pelo mesmo filtro:
                  resolver problemas reais e deixar a rotina das pessoas mais leve. ✨
                </p>
              </div>

              <aside className="flex flex-col gap-5 border-t border-[var(--color-border)] pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <span className="font-mono-label text-xs tracking-widest text-[var(--color-muted)]">
                  FORMAÇÃO ACADÊMICA
                </span>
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

            {/* Fora do Código — Editorial strip with custom cozy pixel arts */}
            <div className="mt-12 border-t border-[var(--color-border)] pt-9">
              <div className="flex items-center justify-between pb-6">
                <span className="font-mono-label text-xs tracking-widest text-[var(--color-accent)]">
                  FORA DO CÓDIGO · UM POUCO DE MIM
                </span>
                <span className="font-mono-label text-xs text-[var(--color-muted)]" aria-hidden="true">
                  🐱 🎧 ☕ 🧠
                </span>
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
                      className="pixel-art pixel-hover shrink-0 object-contain"
                      style={{ width: item.width, height: item.height }}
                    />
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-base font-semibold text-[var(--color-text)]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-5 text-[var(--color-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experiência & Stack */}
        <section id="experiencia" className="border-t border-[var(--color-border)]">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-20">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-8">
              <div className="flex flex-col gap-2">
                <span className="font-mono-label text-xs tracking-widest text-[var(--color-accent)]">
                  02 · TRAJETÓRIA PROFISSIONAL
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Experiência em{' '}
                  <span className="font-serif-editorial font-normal italic">produção</span>.
                </h2>
              </div>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-label text-xs text-[var(--color-muted)] underline underline-offset-4 hover:text-[var(--color-accent)]"
              >
                LINKEDIN.COM/IN/ASALESG
              </a>
            </div>

            <ol className="divide-y divide-[var(--color-border)]">
              {EXPERIENCES.map((exp) => (
                <li
                  key={`${exp.company}-${exp.period}`}
                  className="grid gap-6 py-8 lg:grid-cols-[18rem_1fr] lg:gap-14"
                >
                  <div className="flex flex-col gap-1">
                    <span
                      className={`font-mono-label text-xs font-medium ${
                        exp.current ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'
                      }`}
                    >
                      {exp.period}
                    </span>
                    <span className="font-display text-xl font-semibold text-[var(--color-text)]">
                      {exp.company}
                    </span>
                    <span className="text-sm text-[var(--color-muted)]">{exp.location}</span>
                  </div>

                  <div className="flex flex-col gap-3">
                    <h3 className="font-display text-2xl font-semibold text-[var(--color-text)]">
                      {exp.role}
                    </h3>
                    <p className="text-[15px] leading-6 text-[var(--color-muted)]">{exp.summary}</p>
                    {exp.highlights && (
                      <ul className="flex flex-col gap-2 pt-1 text-sm leading-6 text-[var(--color-text)]">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet}>• {bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            {/* Stack Técnica */}
            <div className="pt-12">
              <div className="flex flex-col gap-2 pb-6">
                <span className="font-mono-label text-xs tracking-widest text-[var(--color-accent)]">
                  03 · STACK TÉCNICA
                </span>
                <h3 className="font-display text-3xl font-semibold tracking-tight">
                  Ferramentas &amp; Domínio
                </h3>
              </div>

              <div className="border-t border-[var(--color-border)]">
                {STACK_ROWS.map((row) => (
                  <div
                    key={row.area}
                    className="grid items-center gap-2 border-b border-[var(--color-border)] py-4 md:grid-cols-[15rem_1fr_8rem] md:gap-8"
                  >
                    <span className="font-display text-base font-semibold text-[var(--color-text)]">
                      {row.area}
                    </span>
                    <span className="text-[15px] text-[var(--color-muted)]">{row.tools}</span>
                    <span
                      className={`font-mono-label text-xs md:text-right ${
                        row.highlight ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'
                      }`}
                    >
                      {row.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Cases de IA & Arquitetura */}
        <section id="cases" className="border-t border-[var(--color-border)]">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-20">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-10">
              <div className="flex flex-col gap-2">
                <span className="font-mono-label text-xs tracking-widest text-[var(--color-accent)]">
                  04 · CASES DE IA &amp; ARQUITETURA
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Impacto real em{' '}
                  <span className="font-serif-editorial font-normal italic text-[var(--color-accent)]">
                    produção
                  </span>
                  .
                </h2>
              </div>
              <span className="font-mono-label text-xs text-[var(--color-muted)]">
                WEVETS · XP INC.
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {CASE_STUDIES.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono-label text-[11px] font-medium tracking-wider ${
                          item.accentMetric
                            ? 'text-[var(--color-accent)]'
                            : 'text-[var(--color-muted)]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span className="font-mono-label text-[11px] text-[var(--color-muted)]">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="font-display text-[21px] leading-7 font-semibold text-[var(--color-text)]">
                      {item.title}
                    </h3>

                    {/* Minimal Architecture Flow Diagram */}
                    <div className="flex flex-col gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="whitespace-nowrap rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-1.5 py-1 font-mono-label text-[10px] text-[var(--color-text)]">
                          {item.diagramNodes[0]}
                        </span>
                        <span
                          className="font-mono-label text-[10px] text-[var(--color-accent)]"
                          aria-hidden="true"
                        >
                          →
                        </span>
                        <span className="whitespace-nowrap rounded-md border border-[var(--color-accent)] bg-[var(--color-accent-soft)] px-1.5 py-1 font-mono-label text-[10px] font-medium text-[var(--color-accent)]">
                          {item.diagramNodes[1]}
                        </span>
                        <span
                          className="font-mono-label text-[10px] text-[var(--color-accent)]"
                          aria-hidden="true"
                        >
                          →
                        </span>
                        <span className="whitespace-nowrap rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-1.5 py-1 font-mono-label text-[10px] text-[var(--color-text)]">
                          {item.diagramNodes[2]}
                        </span>
                      </div>
                      <span className="font-mono-label text-[10px] leading-4 text-[var(--color-muted)]">
                        {item.diagramCaption}
                      </span>
                    </div>

                    <p className="text-sm leading-6 text-[var(--color-muted)]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-baseline justify-between gap-2 border-t border-[var(--color-border)] pt-4">
                    <span
                      className={`font-serif-editorial text-3xl ${
                        item.accentMetric
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text)]'
                      }`}
                    >
                      {item.metricValue}
                    </span>
                    <span className="font-mono-label text-right text-[11px] text-[var(--color-muted)]">
                      {item.metricLabel}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="border-t border-[var(--color-border)]">
          <div className="mx-auto max-w-7xl px-6 pt-16 pb-10 lg:px-20">
            <div className="flex flex-col justify-between gap-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 lg:flex-row lg:items-center lg:p-12">
              <div className="flex max-w-2xl flex-col gap-3">
                <span className="font-mono-label text-xs tracking-widest text-[var(--color-accent)]">
                  05 · CONTATO
                </span>
                <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
                  Tem um desafio de IA, projeto ou oportunidade?{' '}
                  <span className="font-serif-editorial font-normal italic text-[var(--color-accent)]">
                    Vamos conversar.
                  </span>
                </h2>
                <p className="text-base text-[var(--color-muted)]">
                  Aberto a conversas sobre arquitetura, agentes de IA, MCP, engenharia full-stack e
                  novos projetos.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="rounded-full bg-[var(--color-accent)] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)]"
                >
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-6 py-3.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with Luke & Anakin sleeping perched on the border */}
      <footer className="mx-auto max-w-7xl px-6 pt-2 pb-10 lg:px-20">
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
          <span className="font-mono-label text-xs text-[var(--color-muted)]">
            © {new Date().getFullYear()} ANDRÉ SALES · {PROFILE.location.toUpperCase()}
          </span>

          <span className="text-[13px] text-[var(--color-muted)]">
            Código, café ☕, fone 🎧 e a supervisão de Luke &amp; Anakin 🐱
          </span>

          <div className="flex flex-wrap justify-center gap-5 font-mono-label text-xs">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
            >
              LINKEDIN
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
            >
              GITHUB
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
            >
              E-MAIL
            </a>
            <a
              href={PROFILE.resumePdf}
              download="Andre-Sales-Curriculo.pdf"
              className="text-[var(--color-accent)] transition-opacity hover:opacity-80"
            >
              CURRÍCULO
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
