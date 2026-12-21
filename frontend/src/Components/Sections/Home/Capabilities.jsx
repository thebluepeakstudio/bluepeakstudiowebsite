import { capabilityPillars } from "../../../data/services";
import { FlipHeading, Reveal3D, TiltCard } from "../../public/Depth";
import { SectionMeta, SiteContainer } from "../../public/SiteShell";

const HEADING = [
  { text: "BUILT EXCLUSIVELY", className: "text-ink-primary", block: true },
  { text: "FOR", className: "text-ink-primary" },
  { text: "AMBITIOUS TEAMS.", className: "text-ink-muted" },
];

export default function Capabilities() {
  return (
    <section id="what-we-do" className="horizon-arc relative border-b border-outline-subtle py-section-md md:py-section-lg">
      <SiteContainer className="flex flex-col gap-gutter-xl">
        <SectionMeta index="001" label="WHAT WE DO" />
        <div className="mx-auto max-w-3xl py-gutter-lg text-center">
          <FlipHeading
            parts={HEADING}
            className="text-balance font-display text-display-lg-mobile uppercase md:text-display-lg"
          />
        </div>
        <div className="grid grid-cols-1 items-stretch gap-gutter-lg pt-gutter-md md:grid-cols-3">
          {capabilityPillars.map((item, i) => (
            <Reveal3D key={item.num} delay={i * 80} className={`flex ${i === 1 ? "md:-mb-10 md:mt-10" : ""}`}>
              <TiltCard
                as="article"
                className="tilt-depth group flex w-full flex-col justify-between gap-gutter-lg overflow-visible rounded-card border border-outline-subtle bg-obsidian-card p-card-pad shadow-[0_30px_60px_-36px_rgba(29,43,140,0.35)] transition-[border-color,box-shadow] duration-300 hover:border-violet-accent/40 hover:shadow-[0_40px_80px_-36px_rgba(29,43,140,0.5)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-card-pad top-gutter-md select-none font-display text-[88px] leading-none text-violet-accent/[0.07]"
                >
                  {item.num}
                </span>
                <div className="tilt-pop flex flex-col gap-gutter-md">
                  <span className="font-mono text-mono-xs uppercase text-violet-accent">{item.num} / {item.label}</span>
                  <h3 className="font-display text-headline-md text-ink-primary">{item.title}</h3>
                  <p className="font-body text-body-md text-pretty text-ink-secondary">{item.desc}</p>
                </div>
                <span className="tilt-pop border-t border-outline-subtle pt-gutter-md font-mono text-mono-xs text-ink-muted">
                  {item.stack}
                </span>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </SiteContainer>
    </section>
  );
}
