import StoryGlobe from "../Components/Sections/About/StoryGlobe";
import { connectSystems } from "../data/services";
import { MaterialIcon, SectionMeta, SiteContainer } from "../Components/public/SiteShell";

const About = () => (
  <div>
    <section className="hero-glow border-b border-outline-subtle bg-obsidian py-section-md">
      <SiteContainer className="flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-balance font-display text-display-lg-mobile uppercase tracking-tight text-ink-primary md:text-hero-xl">
              About BluePeak Studio
            </h1>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md font-body text-body-md text-pretty text-ink-secondary lg:ml-auto">
              BluePeak Studio is a remote product studio building lasting web platforms, custom software, and business
              systems with direct access to principal engineers—no agency bloat.
            </p>
          </div>
        </div>
      </SiteContainer>
    </section>

    <section className="relative overflow-hidden border-b border-outline-subtle bg-violet-accent py-section-md md:py-section-lg">
      <SiteContainer className="relative z-10 flex flex-col gap-gutter-xl">
        <SectionMeta index="001" label="OUR STORY" onDark />
        <div className="grid grid-cols-1 items-stretch gap-gutter-xl lg:grid-cols-12">
          <div className="relative flex min-h-[420px] flex-col justify-between gap-gutter-xl md:min-h-[460px] lg:col-span-5">
            <StoryGlobe />
            <div className="relative z-10 flex flex-col items-start gap-gutter-md">
              <span
                className="inline-flex items-center rounded-full px-4 py-1.5 font-body text-body-sm font-medium text-pill-ink"
                style={{ border: "1px solid rgba(255, 255, 255, 0.35)" }}
              >
                Our Story
              </span>
              <h2 className="text-balance font-display text-display-lg-mobile leading-tight tracking-tight text-pill-ink md:text-display-lg">
                Our Existence
                <br />
                <span style={{ color: "#5CE1FF" }}>Explained</span>
              </h2>
            </div>
            <div
              className="relative z-10 grid grid-cols-2 gap-gutter-md pt-gutter-lg sm:grid-cols-3"
              style={{ borderTop: "1px solid rgba(255, 255, 255, 0.2)" }}
            >
              <div className="flex flex-col gap-1">
                <span className="font-display text-headline-md tabular-nums text-pill-ink">2026</span>
                <span className="font-body text-body-sm" style={{ color: "#F8FAFC" }}>
                  Founded
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-headline-md tabular-nums text-pill-ink">100%</span>
                <span className="font-body text-body-sm" style={{ color: "#F8FAFC" }}>
                  Remote
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display text-headline-md tabular-nums text-pill-ink">5+</span>
                <span className="font-body text-body-sm" style={{ color: "#F8FAFC" }}>
                  Projects
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-col justify-center gap-gutter-lg lg:col-span-7">
            <p className="text-pretty font-body text-body-md leading-relaxed md:text-body-lg" style={{ color: "#E2E8F0" }}>
              <strong className="font-semibold text-pill-ink">In 2026, we founded BluePeak Studio</strong> after watching
              ambitious teams stall behind slow agencies, brittle templates, and disconnected contractors. We knew product
              teams deserved senior engineering from day one.
            </p>
            <p className="text-pretty font-body text-body-md leading-relaxed md:text-body-lg" style={{ color: "#E2E8F0" }}>
              Too many companies were paying for slide decks instead of shipping software, leaving critical web platforms
              sluggish and manual operations teams buried in repetitive work.{" "}
              <strong className="font-semibold text-pill-ink">
                Nothing felt built for speed and ownership at the same time.
              </strong>
            </p>
            <p className="text-pretty font-body text-body-md leading-relaxed md:text-body-lg" style={{ color: "#E2E8F0" }}>
              <strong className="font-semibold text-pill-ink">So we built the studio we wished existed:</strong> principal
              architects, product designers, and AI engineers working in one tight unit. We ship fast web platforms, custom
              software, and audited AI workflows with live staging every Friday.
            </p>
            <p className="text-pretty font-body text-body-md leading-relaxed md:text-body-lg" style={{ color: "#E2E8F0" }}>
              <strong className="font-semibold text-pill-ink">The goal has always been clear:</strong> replace bloated
              delivery cycles with clean codebases, measurable conversion lift, and systems your team owns outright from
              launch day onward. We&apos;ve already shipped more than five production projects for growing teams.
            </p>
          </div>
        </div>
      </SiteContainer>
    </section>

    <section className="border-b border-outline-subtle bg-obsidian py-section-md md:py-section-lg">
      <SiteContainer className="flex flex-col gap-gutter-xl">
        <SectionMeta index="002" label="HOW WE CONNECT" />
        <div className="flex flex-col items-center text-center">
          <h2 className="max-w-5xl text-balance font-display text-display-lg-mobile uppercase tracking-tight md:text-display-lg">
            <span className="text-ink-primary">YOUR PRODUCT DOESN’T NEED MORE</span>
            <span className="text-ink-muted"> CODE. IT NEEDS SYSTEMS THAT CONNECT.</span>
          </h2>
          <div
            className="my-gutter-lg h-16 w-px"
            style={{ background: "linear-gradient(180deg, #141726 0%, rgba(20, 23, 38, 0) 100%)" }}
            aria-hidden="true"
          />
          <p className="font-display text-headline-md text-ink-primary">We connect the pieces.</p>
        </div>

        <div className="grid grid-cols-1 pt-gutter-md sm:grid-cols-2 lg:grid-cols-5">
          {connectSystems.map((item) => (
            <article
              key={item.num}
              className="flex flex-col gap-gutter-lg border-l border-outline-subtle px-gutter-lg py-gutter-md"
            >
              <div className="flex items-start justify-between">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded text-pill-ink"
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
            </article>
          ))}
        </div>
      </SiteContainer>
    </section>
  </div>
);

export default About;
