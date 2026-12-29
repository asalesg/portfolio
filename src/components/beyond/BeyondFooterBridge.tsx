import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';

export function BeyondFooterBridge() {
  return (
    <section
      aria-labelledby="beyond-bridge-heading"
      className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:px-20 lg:pt-12 lg:pb-28"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[var(--beyond-border)] bg-[var(--beyond-surface)] p-6 shadow-xl sm:p-10 lg:p-16">
        {/* Subtle editorial top hairline accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-[var(--beyond-accent)] to-transparent opacity-75"
        />

        <div className="relative z-10 grid items-center gap-7 lg:grid-cols-[1.35fr_auto] lg:gap-12">
          <div className="flex max-w-2xl flex-col gap-3.5">
            <span className="font-mono-label text-xs font-medium tracking-wider uppercase text-[var(--beyond-accent)]">
              O humano por trás do código
            </span>

            <h2
              id="beyond-bridge-heading"
              className="font-display text-2xl leading-[1.14] font-semibold tracking-[-0.025em] text-[var(--beyond-text)] sm:text-4xl"
            >
              Curtiu conhecer o lado B? Agora bora construir algo marcante juntos.
            </h2>

            <p className="text-sm leading-6 text-[var(--beyond-muted)] sm:text-base sm:leading-7">
              Entre viagens, três gatos, maratonas de anime e uma boa vitrola, trago a mesma
              curiosidade e repertório humano para arquitetura de software, produtos digitais e
              agentes de IA.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:flex-col lg:items-stretch">
            <Link
              href="/"
              className="pressable inline-flex items-center justify-center gap-2 rounded-full bg-[var(--beyond-accent)] px-6 py-3.5 text-sm font-semibold text-[#111314] hover:opacity-90"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Voltar ao portfólio</span>
            </Link>

            <Link
              href="/#contato"
              className="pressable inline-flex items-center justify-center gap-2 rounded-full border border-[var(--beyond-border-strong)] bg-[var(--beyond-bg-elevated)] px-6 py-3.5 text-sm font-medium text-[var(--beyond-text)] hover:border-[var(--beyond-accent)]"
            >
              <Mail className="h-4 w-4 opacity-75" aria-hidden="true" />
              <span>Falar comigo</span>
              <ArrowUpRight className="h-4 w-4 opacity-75" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
