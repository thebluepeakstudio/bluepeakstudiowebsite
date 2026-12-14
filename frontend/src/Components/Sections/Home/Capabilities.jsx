import { capabilityPillars } from "../../../data/services";
import { SectionMeta, SiteContainer } from "../../public/SiteShell";

export default function Capabilities() {
  return (
    <section id="what-we-do" className="horizon-arc relative border-b border-outline-subtle py-section-md md:py-section-lg">
      <SiteContainer className="flex flex-col gap-gutter-xl">
        <SectionMeta index="001" label="WHAT WE DO" />
        <div className="mx-auto max-w-3xl py-gutter-lg text-center">
          <h2 className="text-balance font-display text-display-lg-mobile uppercase md:text-display-lg">
            <span className="block text-ink-primary">BUILT EXCLUSIVELY</span>
            <span className="text-ink-primary">FOR </span>
            <span className="text-ink-muted">AMBITIOUS TEAMS.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-gutter-lg pt-gutter-md md:grid-cols-3">
          {capabilityPillars.map((item) => (
            <article
              key={item.num}
              className="flex flex-col justify-between gap-gutter-lg rounded-card border border-outline-subtle bg-obsidian-card p-card-pad"
            >
              <div className="flex flex-col gap-gutter-md">
                <span className="font-mono text-mono-xs uppercase text-violet-accent">{item.num} / {item.label}</span>
                <h3 className="font-display text-headline-md text-ink-primary">{item.title}</h3>
                <p className="font-body text-body-md text-pretty text-ink-secondary">{item.desc}</p>
              </div>
              <span className="border-t border-outline-subtle pt-gutter-md font-mono text-mono-xs text-ink-muted">
                {item.stack}
              </span>
            </article>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}