import { CountUp, FlipHeading, Reveal3D, TiltCard } from "../../public/Depth";
import { MaterialIcon, SectionMeta, SiteContainer } from "../../public/SiteShell";
import StoryGlobe from "./StoryGlobe";

const HEADING = [
  { text: "Our Existence", className: "text-pill-ink", block: true },
  { text: "Explained", className: "text-[#5CE1FF]" },
];

const STATS = [
  { value: 2026, from: 2016, suffix: "", label: "Founded", icon: "calendar_month", note: "Started to replace slow, bloated delivery cycles." },
  { value: 100, from: 0, suffix: "%", label: "Remote", icon: "public", note: "One tight unit of senior engineers and designers.", featured: true },
  { value: 5, from: 0, suffix: "+", label: "Projects shipped", icon: "rocket_launch", note: "Production systems live for growing teams." },
];

const CHAPTERS = [
  {
    label: "The spark",
    title: "Why we started",
    body: (
      <>
        <strong className="font-semibold text-pill-ink">In 2026, we founded BluePeak Studio</strong> after watching
        ambitious teams stall behind slow agencies, brittle templates, and disconnected contractors. We knew product teams
        deserved senior engineering from day one.
      </>
    ),
  },
  {
    label: "The problem",
    title: "Slide decks over software",
    body: (
      <>
        Too many companies were paying for slide decks instead of shipping software, leaving critical web platforms
        sluggish and manual operations teams buried in repetitive work.{" "}
        <strong className="font-semibold text-pill-ink">Nothing felt built for speed and ownership at the same time.</strong>
      </>
    ),
  },
  {
    label: "The build",
    title: "The studio we wished existed",
    body: (
      <>
        <strong className="font-semibold text-pill-ink">So we built the studio we wished existed:</strong> principal
        architects, product designers, and AI engineers working in one tight unit. We ship fast web platforms, custom
        software, and audited AI workflows with live staging every Friday.
      </>
    ),
  },
  {
    label: "The goal",
    title: "Systems you own outright",
    body: (
      <>
        <strong className="font-semibold text-pill-ink">The goal has always been clear:</strong> replace bloated delivery
        cycles with clean codebases, measurable conversion lift, and systems your team owns outright from launch day
        onward. We&apos;ve already shipped more than five production projects for growing teams.
      </>
    ),
  },
];

function StatCard({ stat, index }) {
  const featured = stat.featured;
  return (
    <Reveal3D delay={index * 90} className="flex">
      <TiltCard
        max={7}
        lift={1.02}
        className={`flex w-full flex-col justify-between gap-gutter-xl overflow-hidden rounded-card p-card-pad lg:min-h-[300px] ${
          featured
            ? "bg-pill-ink shadow-[0_40px_80px_-30px_rgba(5,10,40,0.7)]"
            : "border border-white/15 bg-gradient-to-br from-white/[0.14] to-white/[0.03] shadow-[0_30px_60px_-30px_rgba(5,10,40,0.6)]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full ${
            featured ? "bg-[radial-gradient(circle,rgba(29,182,242,0.25),transparent_70%)]" : "bg-[radial-gradient(circle,rgba(92,225,255,0.3),transparent_70%)]"
          }`}
        />
        <div className="relative flex items-center justify-between gap-gutter-sm">
          <span className={`font-mono text-mono-xs uppercase ${featured ? "text-violet-accent" : "text-[#7FD8FF]"}`}>
            {String(index + 1).padStart(2, "0")} / {stat.label}
          </span>
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full ${
              featured ? "bg-violet-accent text-pill-ink" : "bg-white/10 text-[#7FD8FF]"
            }`}
            aria-hidden="true"
          >
            <MaterialIcon name={stat.icon} className="text-[20px]" />
          </span>
        </div>
        <div className="relative flex flex-col gap-gutter-md">
          <span
            className={`story-stat-number font-display text-[64px] leading-[0.9] tracking-tight tabular-nums sm:text-[80px] lg:text-[clamp(64px,6.2vw,100px)] ${
              featured ? "story-stat-number-featured" : ""
            }`}
          >
            <CountUp value={stat.value} from={stat.from} suffix={stat.suffix} />
          </span>
          <p
            className={`border-t pt-gutter-md font-body text-body-sm text-pretty ${
              featured ? "border-outline-subtle text-ink-secondary" : "border-white/15 text-white/75"
            }`}
          >
            {stat.note}
          </p>
        </div>
      </TiltCard>
    </Reveal3D>
  );
}

export default function StorySection() {
  return (
    <section className="story-section relative overflow-clip border-b border-outline-subtle bg-violet-accent py-section-md md:py-section-lg">
      <div aria-hidden="true" className="story-section-bg pointer-events-none absolute inset-0" />
      <SiteContainer className="relative z-10 flex flex-col gap-gutter-xl">
        <SectionMeta index="001" label="OUR STORY" onDark />

        <div className="grid grid-cols-1 items-end gap-gutter-lg lg:grid-cols-12">
          <div className="flex flex-col items-start gap-gutter-md lg:col-span-7">
            <span className="inline-flex items-center gap-gutter-xs rounded-full border border-white/30 px-4 py-1.5 font-body text-body-sm font-medium text-pill-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5CE1FF] shadow-[0_0_10px_#5CE1FF]" aria-hidden="true" />
              Our Story
            </span>
            <FlipHeading
              parts={HEADING}
              className="text-balance font-display text-display-lg-mobile leading-tight tracking-tight md:text-display-lg"
            />
          </div>
          <p className="max-w-md font-body text-body-md text-pretty text-[#E2E8F0] md:text-body-lg lg:col-span-5 lg:ml-auto lg:pb-2">
            A remote product studio giving ambitious teams senior engineering from day one, without the agency bloat.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-gutter-xl pt-gutter-lg lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal3D className="relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-card border border-white/15 bg-gradient-to-b from-[#16226f] to-[#0c1240] p-card-pad lg:sticky lg:top-28 lg:min-h-[460px]">
              <StoryGlobe style={{ width: 520, height: 520, left: "50%", top: "42%", transform: "translate(-50%, -50%)" }} />
              <div className="relative z-10 flex flex-col gap-gutter-sm">
                <MaterialIcon name="format_quote" className="text-[32px] text-[#5CE1FF]" />
                <p className="font-expressive text-[30px] italic leading-tight text-pill-ink md:text-[36px]">
                  Nothing felt built for speed and ownership at the same time.
                </p>
                <span className="font-mono text-mono-xs uppercase text-white/60">Why BluePeak exists</span>
              </div>
            </Reveal3D>
          </div>

          <ol className="relative flex flex-col gap-gutter-lg lg:col-span-7">
            <span
              aria-hidden="true"
              className="absolute bottom-6 left-5 top-6 w-px bg-gradient-to-b from-[#5CE1FF] via-white/25 to-transparent"
            />
            {CHAPTERS.map((chapter, i) => (
              <Reveal3D as="li" key={chapter.label} delay={i * 60} className="relative pl-16">
                <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-[#5CE1FF]/50 bg-[#141f6e] font-mono text-mono-xs text-[#5CE1FF] shadow-[0_0_0_6px_#1D2B8C,0_0_24px_rgba(92,225,255,0.35)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-gutter-sm rounded-card border border-white/10 bg-white/[0.04] p-card-pad transition-colors duration-300 hover:border-[#5CE1FF]/40 hover:bg-white/[0.07]">
                  <span className="font-mono text-mono-xs uppercase text-[#7FD8FF]">{chapter.label}</span>
                  <h3 className="font-display text-headline-md text-pill-ink">{chapter.title}</h3>
                  <p className="text-pretty font-body text-body-md leading-relaxed text-[#E2E8F0]">{chapter.body}</p>
                </div>
              </Reveal3D>
            ))}
          </ol>
        </div>
      </SiteContainer>
    </section>
  );
}
