'use client';

import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '@/data/profile';

const NAV_ITEMS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Cases de IA', href: '#cases' },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      setDark(true);
    }
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('portfolio-theme', 'light');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-20">
          <a href="#topo" className="inline-flex items-center gap-2.5">
            <span className="font-mono-label text-[13px] font-medium tracking-wider text-[var(--color-accent)]">
              AS/
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-[var(--color-text)]">
              {PROFILE.name}
            </span>
          </a>

          <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3.5">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-label hidden text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)] sm:inline"
            >
              LINKEDIN
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-label hidden text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)] sm:inline"
            >
              GITHUB
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]"
            >
              {dark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#contato"
              className="hidden rounded-full bg-[var(--color-text)] px-4 py-2 text-xs font-medium text-[var(--color-surface)] transition-opacity hover:opacity-90 sm:inline-flex"
            >
              Contato
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--color-bg)] p-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
            <span className="font-display text-lg font-bold">{PROFILE.name}</span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Navegação móvel" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="border-b border-[var(--color-border)] py-3.5 font-display text-xl font-semibold"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setDrawerOpen(false)}
              className="py-3.5 font-display text-xl font-semibold text-[var(--color-accent)]"
            >
              Contato
            </a>
          </nav>

          <div className="flex gap-5 pt-4 font-mono-label text-xs text-[var(--color-accent)]">
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LINKEDIN
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GITHUB
            </a>
            <a href={`mailto:${PROFILE.email}`}>E-MAIL</a>
          </div>
        </div>
      )}
    </>
  );
}
