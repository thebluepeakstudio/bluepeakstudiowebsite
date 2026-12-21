import StorySection from "../Components/Sections/About/StorySection";
import { connectSystems } from "../data/services";
import { FlipHeading, HeroDepth, Reveal3D, TiltCard } from "../Components/public/Depth";
import { MaterialIcon, SectionMeta, SiteContainer } from "../Components/public/SiteShell";

const CONNECT_HEADING = [
  { text: "YOUR PRODUCT DOESN’T NEED MORE", className: "text-ink-primary" },
  { text: "CODE. IT NEEDS SYSTEMS THAT CONNECT.", className: "text-ink-muted" },
];

const About = () => (
  <div>
    <section className="hero-glow relative overflow-hidden border-b border-outline-subtle bg-obsidian py-section-md">
      <HeroDepth />
      <SiteContainer className="relative z-10 flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FlipHeading
              as="h1"
              text="About BluePeak Studio"
              className="text-balance font-display text-display-lg-mobile uppercase tracking-tight text-ink-primary md:text-hero-xl"
            />
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="hero-sub-in max-w-md font-body text-body-md text-pretty text-ink-secondary lg:ml-auto">
              BluePeak Studio is a remote product studio building lasting web platforms, custom software, and business
              systems with direct access to principal engineers—no agency bloat.
            </p>
          </div>
        </div>
      </SiteContainer>
    </section>

    <StorySection />

    <section className="border-b border-outline-subtle bg-obsidian py-section-md md:py-section-lg">
      <SiteContainer className="flex flex-col gap-gutter-xl">
        <SectionMeta index="002" label="HOW WE CONNECT" />
        <div className="flex flex-col items-center text-center">
          <FlipHeading
            parts={CONNECT_HEADING}
            className="max-w-5xl text-balance font-display text-display-lg-mobile uppercase tracking-tight md:text-display-lg"
          />
          <div
            className="my-gutter-lg h-16 w-px"
            style={{ background: "linear-gradient(180deg, #141726 0%, rgba(20, 23, 38, 0) 100%)" }}
            aria-hidden="true"
          />
          <p className="font-display text-headline-md text-ink-primary">We connect the pieces.</p>
        </div>

        <div className="grid grid-cols-1 gap-gutter-md pt-gutter-md sm:grid-cols-2 lg:grid-cols-5">
          {connectSystems.map((item, i) => (
            <Reveal3D key={item.num} delay={i * 70} className="flex">
              <TiltCard
                as="article"
                max={8}
                lift={1.03}
                className="tilt-depth flex w-full flex-col gap-gutter-lg rounded-card border border-outline-subtle bg-obsidian-card px-gutter-lg py-card-pad shadow-[0_24px_48px_-32px_rgba(29,43,140,0.4)] transition-[border-color] duration-300 hover:border-violet-accent/40"
              >
                <div className="tilt-pop flex items-start justify-between">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded text-pill-ink shadow-[0_10px_20px_-8px_rgba(20,23,38,0.45)]"
                    style={{ backgroundColor: item.iconBg }}
                    aria-hidden="true"
                  >
                    <MaterialIcon name={item.icon} className="text-[20px]" />
                  </span>
                  <span className="font-mono text-mono-xs text-ink-muted">{item.num}</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-display text-headline-md text-ink-primary">{item.title}</h3>
                  <p className="text-pretty font-body text-body-sm text-ink-secondary">{item.desc}</p>
                </div>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </SiteContainer>
    </section>
  </div>
);

export default About;
