import { Link } from "react-router-dom";
import { CONTACT_PHONE_DISPLAY, TEL_URL } from "../../config/contact";
import { SiteContainer } from "../public/SiteShell";

export default function Footer() {
  return (
    <footer className="border-t border-outline-subtle bg-obsidian">
      <SiteContainer className="flex flex-col gap-gutter-xl py-section-md">
        <div className="grid grid-cols-1 gap-gutter-xl md:grid-cols-3">
          <div>
            <p className="font-display text-headline-md uppercase text-ink-primary">BluePeak</p>
            <p className="mt-gutter-sm max-w-sm font-body text-body-sm text-pretty text-ink-secondary">
              Websites, custom software, and business systems for teams that need clarity, speed, and ownership.
            </p>
          </div>
          <div>
            <p className="font-mono text-mono-xs uppercase text-ink-muted">Contact</p>
            <a href={TEL_URL} className="mt-gutter-sm block font-body text-body-md text-ink-primary hover:text-violet-accent">
              {CONTACT_PHONE_DISPLAY}
            </a>
            <a
              href="mailto:thebluepeakstudio@gmail.com"
              className="mt-1 block font-body text-body-sm text-ink-secondary hover:text-violet-accent"
            >
              thebluepeakstudio@gmail.com
            </a>
          </div>
          <div>
            <p className="font-mono text-mono-xs uppercase text-ink-muted">Explore</p>
            <ul className="mt-gutter-sm space-y-2 font-body text-body-sm">
              <li>
                <Link to="/about-us" className="text-ink-secondary hover:text-violet-accent">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-ink-secondary hover:text-violet-accent">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-ink-secondary hover:text-violet-accent">
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-ink-secondary hover:text-violet-accent">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-gutter-sm border-t border-outline-subtle pt-gutter-lg sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-mono-xs uppercase text-ink-muted">
            © {new Date().getFullYear()} BLUEPEAK STUDIO · WEBSITES · SOFTWARE
          </span>
          <Link to="/privacy-policy" className="font-mono text-mono-xs text-ink-muted hover:text-violet-accent">
            Privacy policy
          </Link>
        </div>
      </SiteContainer>
    </footer>
  );
}