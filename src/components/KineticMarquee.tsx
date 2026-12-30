const TICKER_ITEMS = [
  'Python & FastAPI',
  'React & TypeScript',
  'Microsoft Fabric',
  'MCP Servers',
  'AI Agents',
  'Azure & Docker',
  'C# .NET',
  'XP Inc.',
  'WeVets',
  'Arquitetura & DevEx',
];

export function KineticMarquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee-shell overflow-hidden border-y border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_55%,transparent)] py-3.5"
    >
      <div className="marquee-track flex items-center">
        {[0, 1].map((loop) => (
          <div key={loop} className="flex shrink-0 items-center gap-8 pr-8">
            {TICKER_ITEMS.map((item) => (
              <div key={`${loop}-${item}`} className="flex items-center gap-8">
                <span className="font-mono-label text-xs tracking-wider text-[var(--color-muted)]">
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-[var(--color-accent)] opacity-60" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
