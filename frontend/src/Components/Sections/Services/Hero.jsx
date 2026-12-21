import { FlipHeading, HeroDepth } from "../../public/Depth";
import { SiteContainer } from "../../public/SiteShell";

export default function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden border-b border-outline-subtle bg-obsidian py-section-md">
      <HeroDepth />
      <SiteContainer className="relative z-10 flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FlipHeading
              as="h1"
              text="Our studio services"
              className="text-balance font-display text-display-lg-mobile uppercase tracking-tight text-ink-primary md:text-hero-xl"
            />
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="hero-sub-in max-w-md font-body text-body-md text-pretty text-ink-secondary lg:ml-auto">
              From high-performance websites to custom full-stack software — we ship production systems end to end with your existing content and stack preferences.
            </p>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
