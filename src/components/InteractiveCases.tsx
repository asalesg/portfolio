'use client';

import { useState } from 'react';
import type { CaseStudyItem } from '@/data/profile';

interface InteractiveCasesProps {
  featuredCase: CaseStudyItem;
  secondaryCases: CaseStudyItem[];
}

function handleSpotlightMove(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  e.currentTarget.style.setProperty('--spot-x', `${x}px`);
  e.currentTarget.style.setProperty('--spot-y', `${y}px`);
}

function CaseCard({ item, panoramic = false }: { item: CaseStudyItem; panoramic?: boolean }) {
  const [activeIdx, setActiveIdx] = useState<number>(1);
  const activeNode = item.diagramNodes[activeIdx] ?? item.diagramNodes[0];

  if (panoramic) {
    return (
      <article
        onPointerMove={handleSpotlightMove}
        className="editorial-card editorial-card-interactive spotlight-card case-card flex min-w-0 flex-col justify-between gap-8 rounded-2xl p-7 lg:col-span-2 lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-10 lg:p-10"
      >
        <div className="relative z-10 flex min-w-0 flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xs font-medium text-[var(--color-accent)]">
              {item.index}
            </span>
            <span
              className="h-1 w-1 rounded-full bg-[var(--color-border-strong)]"
              aria-hidden="true"
            />
            <span className="text-xs font-medium text-[var(--color-muted)]">{item.category}</span>
          </div>

          <h3 className="font-display text-2xl leading-tight font-semibold tracking-[-0.02em] text-[var(--color-text)] sm:text-[28px]">
            {item.title}
          </h3>

          <p className="text-[15px] leading-7 text-[var(--color-muted)]">{item.description}</p>

          <div className="flex items-baseline gap-4 border-t border-[var(--color-border)] pt-5">
            <span className="font-display text-3xl font-semibold tracking-tight tabular-nums text-[var(--color-accent)]">
              {item.metricValue}
            </span>
            <span className="text-xs font-medium text-[var(--color-muted)]">
              {item.metricLabel}
            </span>
          </div>
        </div>

        {/* Interactive Architecture Inspector */}
        <div className="relative z-10 flex flex-col gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 lg:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-label text-[11px] font-medium text-[var(--color-muted)]">
              Arquitetura interativa
            </span>
            <span className="font-mono-label text-[10px] text-[var(--color-accent)]">
              {item.diagramCaption}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={`Etapas de ${item.title}`}>
            {item.diagramNodes.map((node, i) => {
              const isSelected = i === activeIdx;
              return (
                <div key={node.label} className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIdx(i)}
                    translate="no"
                    className={`pressable cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 font-mono-label text-xs ${
                      isSelected
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)] font-medium text-[var(--color-on-accent)] shadow-sm'
                        : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)]'
                    }`}
                  >
                    {node.label}
                  </button>
                  {i < item.diagramNodes.length - 1 && (
                    <span
                      className={`diagram-arrow font-mono-label text-xs ${
                        i < activeIdx ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'
                      }`}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div
            key={activeNode.label}
            role="tabpanel"
            className="min-h-[64px] rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-xs leading-5 text-[var(--color-text)]"
          >
            <span className="font-mono-label mr-2 font-medium text-[var(--color-accent)]" translate="no">
              [{activeNode.label}]
            </span>
            <span className="text-[var(--color-muted)]">{activeNode.detail}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onPointerMove={handleSpotlightMove}
      className="editorial-card editorial-card-interactive spotlight-card case-card flex min-w-0 flex-col justify-between gap-6 rounded-2xl p-7 lg:p-8"
    >
      <div className="relative z-10 flex min-w-0 flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-mono-label text-xs font-medium ${
              item.accentMetric ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'
            }`}
          >
            {item.index}
          </span>
          <span className="text-xs text-[var(--color-muted)]">{item.category}</span>
        </div>

        <h3 className="font-display text-2xl leading-tight font-semibold tracking-[-0.02em] text-[var(--color-text)]">
          {item.title}
        </h3>

        <div className="flex flex-col gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={`Etapas de ${item.title}`}>
            {item.diagramNodes.map((node, i) => {
              const isSelected = i === activeIdx;
              return (
                <div key={node.label} className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIdx(i)}
                    translate="no"
                    className={`pressable cursor-pointer whitespace-nowrap rounded-md border px-2.5 py-1 font-mono-label text-[11px] ${
                      isSelected
                        ? 'border-[var(--color-accent)] bg-[var(--color-accent)] font-medium text-[var(--color-on-accent)]'
                        : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)]'
                    }`}
                  >
                    {node.label}
                  </button>
                  {i < item.diagramNodes.length - 1 && (
                    <span
                      className="diagram-arrow font-mono-label text-[11px] text-[var(--color-accent)]"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <p role="tabpanel" className="min-h-[40px] text-xs leading-5 text-[var(--color-muted)]">
            {activeNode.detail}
          </p>
        </div>

        <p className="text-sm leading-6 text-[var(--color-muted)]">{item.description}</p>
      </div>

      <div className="relative z-10 flex items-baseline justify-between gap-3 border-t border-[var(--color-border)] pt-5">
        <span
          className={`font-display text-2xl font-semibold tracking-tight tabular-nums ${
            item.accentMetric ? 'text-[var(--color-accent)]' : 'text-[var(--color-text)]'
          }`}
        >
          {item.metricValue}
        </span>
        <span className="text-right text-xs text-[var(--color-muted)]">{item.metricLabel}</span>
      </div>
    </article>
  );
}

export function InteractiveCases({ featuredCase, secondaryCases }: InteractiveCasesProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <CaseCard item={featuredCase} panoramic />
      {secondaryCases.map((item) => (
        <CaseCard key={item.title} item={item} />
      ))}
    </div>
  );
}
