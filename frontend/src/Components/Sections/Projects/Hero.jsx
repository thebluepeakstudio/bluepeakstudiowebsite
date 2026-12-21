import { FlipHeading, HeroDepth } from "../../public/Depth";
import { SiteContainer } from "../../public/SiteShell";

const HEADING = [
  { text: "Systems in" },
  { text: "production.", className: "font-expressive lowercase italic tracking-normal" },
];

export default function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden border-b border-outline-subtle py-section-md">
      <HeroDepth />
      <SiteContainer className="relative z-10">
        <div className="grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12">
          <FlipHeading
            as="h1"
            parts={HEADING}
            className="text-balance font-display text-display-lg-mobile uppercase tracking-tight text-ink-primary md:text-hero-xl lg:col-span-7"
          />
          <p className="hero-sub-in max-w-md font-body text-body-md text-pretty text-ink-secondary lg:col-span-5 lg:ml-auto lg:pb-2 lg:text-right">
            Web platforms, custom software, and business systems engineered for measurable speed and reliability.
          </p>
        </div>
      </SiteContainer>
    </section>
  );
}
