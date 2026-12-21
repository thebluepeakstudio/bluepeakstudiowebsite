import ContactForm from "../Components/UI/ContactForm";
import { CONTACT_PHONE_DISPLAY, TEL_URL } from "../config/contact";
import { FlipHeading, HeroDepth, Reveal3D } from "../Components/public/Depth";
import { SiteContainer } from "../Components/public/SiteShell";

const HEADING = [
  { text: "Let’s scope what you’re" },
  { text: "building.", className: "font-expressive lowercase italic tracking-normal" },
];

const Contact = () => (
  <div className="hero-glow relative min-h-[70dvh] overflow-hidden py-section-md md:py-section-lg">
    <HeroDepth />
    <SiteContainer className="relative z-10 grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
      <div className="flex flex-col gap-gutter-lg lg:col-span-5">
        <FlipHeading
          as="h1"
          parts={HEADING}
          className="text-balance font-display text-display-lg-mobile uppercase tracking-tight text-ink-primary md:text-display-lg"
        />
        <p className="hero-sub-in font-body text-body-lg text-pretty text-ink-secondary">
          Share your goals and timeline — we respond within one business day with next steps and a clear estimate range.
        </p>
        <Reveal3D
          delay={120}
          className="flex flex-col gap-gutter-md rounded-card border border-outline-subtle bg-obsidian-card p-card-pad shadow-[0_24px_48px_-32px_rgba(29,43,140,0.35)]"
        >
          <div>
            <span className="font-mono text-mono-xs uppercase text-brand-cyan">Phone</span>
            <a href={TEL_URL} className="mt-gutter-xs block font-body text-body-lg text-ink-primary hover:text-violet-accent">
              {CONTACT_PHONE_DISPLAY}
            </a>
          </div>
          <div className="border-t border-outline-subtle pt-gutter-md">
            <span className="font-mono text-mono-xs uppercase text-brand-cyan">Email</span>
            <a
              href="mailto:thebluepeakstudio@gmail.com"
              className="mt-gutter-xs block font-body text-body-md text-ink-secondary hover:text-violet-accent"
            >
              thebluepeakstudio@gmail.com
            </a>
          </div>
        </Reveal3D>
      </div>
      <Reveal3D
        delay={80}
        className="rounded-card border border-outline-subtle bg-obsidian-card p-card-pad shadow-[0_40px_80px_-48px_rgba(29,43,140,0.45)] md:p-gutter-xl lg:col-span-7"
      >
        <ContactForm variant="editorial" />
      </Reveal3D>
    </SiteContainer>
  </div>
);

export default Contact;
