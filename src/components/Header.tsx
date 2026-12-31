'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useModal } from '@/components/useModal';
import { PROFILE } from '@/data/profile';

const NAV_ITEMS = [
  { id: 'sobre', label: 'Sobre', href: '#sobre' },
  { id: 'cases', label: 'Cases de IA', href: '#cases' },
  { id: 'experiencia', label: 'Experiência', href: '#experiencia' },
];

type DocumentWithVT = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const drawerRef = useRef<HTMLDivElement>(null);
  const themeButtonRef = useRef<HTMLButtonElement>(null);
  const navRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const clickLockUntilRef = useRef<number>(0);
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  useEffect(() => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    setDark(isDark);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const computeActive = () => {
      if (Date.now() < clickLockUntilRef.current) return;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && window.scrollY >= maxScroll - 32) {
        setActiveSection(elements[elements.length - 1].id);
        return;
      }

      // Browser lands anchor links at html scroll-padding-top (5.5rem = 88px).
      // Probing at 220px reliably picks the exact section currently in view under the header.
      const probeY = 220;
      let current = '';
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= probeY) {
          current = el.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      computeActive();
    };

    const onScrollEnd = () => {
      clickLockUntilRef.current = 0;
      computeActive();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    window.addEventListener('resize', computeActive, { passive: true });
    computeActive();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('resize', computeActive);
    };
  }, []);

  useEffect(() => {
    const updatePill = () => {
      if (!activeSection) {
        setPillStyle((prev) => ({ ...prev, opacity: 0 }));
        return;
      }
      const target = navRefs.current[activeSection];
      if (!target) return;
      setPillStyle({
        left: target.offsetLeft,
        width: target.offsetWidth,
        opacity: 1,
      });
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeSection]);

  const closeDrawer = () => setDrawerOpen(false);

  useModal(drawerOpen, closeDrawer, drawerRef);

  // O menu some a partir de md; sem isto a página ficaria com o scroll travado.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const onChange = () => {
      if (desktop.matches) setDrawerOpen(false);
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  const applyTheme = (nextDark: boolean) => {
    setDark(nextDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (nextDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      metaTheme?.setAttribute('content', '#111314');
    } else {
      document.documentElement.removeAttribute('data-theme');
      metaTheme?.setAttribute('content', '#F5F3EE');
    }
    try {
      localStorage.setItem('portfolio-theme', nextDark ? 'dark' : 'light');
    } catch {
      // armazenamento bloqueado: o tema vale só para esta visita
    }
  };

  const toggleTheme = () => {
    const nextDark = !dark;
    const doc = document as DocumentWithVT;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!doc.startViewTransition || prefersReduced || !themeButtonRef.current) {
      applyTheme(nextDark);
      return;
    }

    const rect = themeButtonRef.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      applyTheme(nextDark);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`],
        },
        {
          duration: 560,
          easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    }).catch(() => {
      // transição interrompida: o tema já foi aplicado
    });
  };

  return (
    <>
      <header
        className={`site-header sticky top-0 z-40 w-full border-b bg-[color-mix(in_srgb,var(--color-bg)_85%,transparent)] backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-200 ${
          scrolled
            ? 'border-[var(--color-border)] shadow-[0_1px_12px_rgba(23,25,26,0.05)]'
            : 'border-transparent'
        }`}
      >
        {/* Reading Progress Bar (compositor scaleX) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[2px] w-full origin-left bg-[var(--color-accent)]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />

        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-20">
          <a href="#topo" className="pressable inline-flex items-center gap-2.5 rounded-md py-1">
            <span
              translate="no"
              className="font-mono-label text-[13px] font-medium tracking-wider text-[var(--color-accent)]"
            >
              AS/
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-[var(--color-text)]">
              {PROFILE.name}
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="relative hidden items-center rounded-full border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_75%,transparent)] p-1 md:flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-[var(--color-accent-soft)] transition-[transform,width,opacity] duration-200"
              style={{
                transform: `translateX(${pillStyle.left - 4}px)`,
                width: pillStyle.width,
                opacity: pillStyle.opacity,
                transitionTimingFunction: 'var(--ease-out)',
              }}
            />
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    clickLockUntilRef.current = Date.now() + 700;
                    setActiveSection(item.id);
                  }}
                  ref={(el) => {
                    navRefs.current[item.id] = el;
                  }}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative z-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--color-accent)]'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-text)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <Link
              href="/alem-do-codigo"
              className="relative z-10 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium text-[var(--color-accent)] transition-colors duration-150 hover:bg-[var(--color-accent-soft)]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Além do código</span>
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-xs font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)] sm:inline"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-xs font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)] sm:inline"
            >
              GitHub
            </a>

            <button
              ref={themeButtonRef}
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}
              className="pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)]"
            >
              {dark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#contato"
              className="pressable hidden rounded-full bg-[var(--color-text)] px-4 py-2 text-xs font-medium text-[var(--color-surface)] hover:opacity-90 sm:inline-flex"
            >
              Contato
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-menu"
              className="pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-accent)] md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        aria-hidden={!drawerOpen}
        onClick={closeDrawer}
        data-open={drawerOpen}
        className="drawer-scrim fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px] md:hidden"
      />
      <div
        ref={drawerRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        aria-hidden={!drawerOpen}
        data-open={drawerOpen}
        inert={!drawerOpen ? true : undefined}
        className="drawer-panel fixed inset-y-0 right-0 z-50 flex w-[min(86vw,340px)] flex-col justify-between overflow-y-auto overscroll-contain border-l border-[var(--color-border)] bg-[var(--color-bg)] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] shadow-2xl md:hidden"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
          <span className="font-display text-lg font-bold">{PROFILE.name}</span>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Fechar menu"
            className="pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-accent)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeDrawer}
              className="border-b border-[var(--color-border)] py-3.5 font-display text-xl font-semibold transition-colors hover:text-[var(--color-accent)]"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/alem-do-codigo"
            onClick={closeDrawer}
            className="flex items-center gap-2 border-b border-[var(--color-border)] py-3.5 font-display text-xl font-semibold text-[var(--color-accent)] transition-opacity hover:opacity-80"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Além do código</span>
          </Link>
          <a
            href="#contato"
            onClick={closeDrawer}
            className="py-3.5 font-display text-xl font-semibold text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
          >
            Contato
          </a>
        </nav>

        <div className="flex gap-5 pt-4 text-sm font-medium text-[var(--color-accent)]">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="-my-1.5 py-1.5 transition-opacity hover:opacity-80"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="-my-1.5 py-1.5 transition-opacity hover:opacity-80"
          >
            GitHub
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="-my-1.5 py-1.5 transition-opacity hover:opacity-80"
          >
            E-mail
          </a>
        </div>
      </div>
    </>
  );
}
