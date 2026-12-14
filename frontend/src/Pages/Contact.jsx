import ContactForm from "../Components/UI/ContactForm";
import { CONTACT_PHONE_DISPLAY, TEL_URL } from "../config/contact";
import { SiteContainer } from "../Components/public/SiteShell";

const Contact = () => (
  <div className="hero-glow min-h-[70dvh] py-section-md md:py-section-lg">
    <SiteContainer className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
      <div className="flex flex-col gap-gutter-lg lg:col-span-5">
        <h1 className="text-balance font-display text-display-lg-mobile uppercase tracking-tight text-ink-primary md:text-display-lg">
          Let&apos;s scope what you&apos;re <span className="font-expressive lowercase italic tracking-normal">building.</span>
        </h1>
        <p className="font-body text-body-lg text-pretty text-ink-secondary">
          Share your goals and timeline — we respond within one business day with next steps and a clear estimate range.
        </p>
        <div className="flex flex-col gap-gutter-md rounded-card border border-outline-subtle bg-obsidian-card p-card-pad">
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
        </div>
      </div>
      <div className="rounded-card border border-outline-subtle bg-obsidian-card p-card-pad md:p-gutter-xl lg:col-span-7">
        <ContactForm variant="editorial" />
      </div>
    </SiteContainer>
  </div>
);

export default Contact;
