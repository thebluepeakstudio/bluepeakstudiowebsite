import { SiteContainer } from "../../public/SiteShell";

const FILTERS = [
  { id: "All", label: "All" },
  { id: "Custom Software", label: "Software" },
  { id: "Web App", label: "Web" },
  { id: "E-Commerce", label: "E‑Commerce" },
];

export default function Hero({ active, onFilter }) {
  return (
    <section className="hero-glow border-b border-outline-subtle py-section-md">
      <SiteContainer className="flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-balance font-display text-display-lg-mobile uppercase tracking-tight text-ink-primary md:text-hero-xl">
              Systems in <span className="font-expressive lowercase italic tracking-normal">production.</span>
            </h1>
          </div>
          <div className="flex flex-col items-start gap-gutter-md lg:col-span-5 lg:items-end">
            <p className="max-w-md font-body text-body-md text-pretty text-ink-secondary lg:text-right">
              Web platforms, custom software, and business systems engineered for measurable speed and reliability.
            </p>
            <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="Filter projects">
              {FILTERS.map((f) => {
                const selected = active === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onFilter(f.id)}
                    className={`rounded-full px-gutter-md py-2 font-mono text-mono-xs uppercase transition-colors ${
                      selected
                        ? "bg-pill-surface text-pill-ink"
                        : "border border-outline-subtle bg-obsidian-card text-ink-secondary hover:border-violet-accent hover:text-ink-primary"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
