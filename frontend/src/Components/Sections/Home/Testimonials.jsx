import { useRef } from "react";
import { useInView } from "framer-motion";
import { testimonials } from "../../../data/testimonials";
import { FlipHeading, TiltCard } from "../../public/Depth";
import { MaterialIcon, SectionMeta, SiteContainer } from "../../public/SiteShell";

function TestimonialCard({ t, ariaHidden }) {
  return (
    <TiltCard
      as="article"
      max={6}
      lift={1.02}
      aria-hidden={ariaHidden || undefined}
      className="flex w-[300px] shrink-0 flex-col justify-between gap-gutter-lg rounded-card border border-outline-subtle bg-obsidian-card p-card-pad shadow-[0_24px_48px_-32px_rgba(29,43,140,0.4)] transition-[border-color] duration-300 hover:border-violet-accent/40 sm:w-[380px]"
    >
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <MaterialIcon name="format_quote" className="text-[24px] text-brand-cyan" />
          {t.img && (
            <img src={t.img} alt="" className="h-8 w-8 rounded-full border border-outline-subtle object-cover" />
          )}
        </div>
        <p className="font-body text-body-md text-pretty text-ink-primary">&ldquo;{t.text}&rdquo;</p>
      </div>
      <footer className="flex flex-col gap-gutter-xs border-t border-outline-subtle pt-gutter-md">
        <span className="font-display text-headline-md text-ink-primary">{t.name}</span>
      </footer>
    </TiltCard>
  );
}

export default function Testimonials() {
  const marqueeRef = useRef(null);
  const inView = useInView(marqueeRef, { margin: "100px 0px" });
  const track = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="overflow-hidden border-b border-outline-subtle py-section-md md:py-section-lg">
      <SiteContainer className="mb-gutter-xl flex flex-col gap-gutter-lg">
        <SectionMeta index="004" label="CLIENT TESTIMONIALS" />
        <div className="mx-auto max-w-3xl text-center">
          <FlipHeading
            text="Trusted by founders."
            className="text-balance font-display text-display-lg-mobile uppercase text-ink-primary md:text-display-lg"
          />
        </div>
      </SiteContainer>

      <div ref={marqueeRef} className="testimonial-marquee relative" data-paused={inView ? undefined : ""}>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-obsidian to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-obsidian to-transparent md:w-32" />
        <div className="testimonial-plane py-gutter-lg">
          <div className="testimonial-track gap-gutter-lg pl-gutter-md">
            {track.map((t, i) => (
              <TestimonialCard key={`${t.name}-${i}`} t={t} ariaHidden={i >= testimonials.length} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
