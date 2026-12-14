import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import BluePeakLogo from "../public/BluePeakLogo";
import { MaterialIcon } from "../public/SiteShell";

const navItems = [
  { num: "001", name: "About Us", path: "/about-us" },
  { num: "002", name: "Services", path: "/services" },
  { num: "003", name: "Projects", path: "/projects" },
  { num: "004", name: "Contact Us", path: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`sticky top-0 border-b border-outline-subtle bg-obsidian/90 backdrop-blur-md ${open ? "z-[60]" : "z-40"}`}>
        <div className="mx-auto flex h-20 max-w-site items-center justify-between px-gutter-md md:px-page-margin">
          <Link to="/" className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-accent">
            <BluePeakLogo gradId="bp-grad-header" />
          </Link>

          <button
            id="menu-toggle-btn"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="site-nav-overlay"
            onClick={() => setOpen((v) => !v)}
            className="group inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full bg-pill-surface text-pill-ink transition-transform duration-state-change ease-state-change hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-accent"
          >
            <span className="hamburger-line hamburger-line-1 block h-[1.5px] w-4 rounded-full bg-pill-ink" />
            <span className="hamburger-line hamburger-line-2 block h-[1.5px] w-3 rounded-full bg-pill-ink group-hover:w-4" />
            <span className="hamburger-line hamburger-line-3 block h-[1.5px] w-4 rounded-full bg-pill-ink" />
          </button>
        </div>
      </header>

      <div
        id="site-nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        className={`nav-overlay fixed inset-0 z-50 flex flex-col justify-between bg-obsidian/95 p-gutter-md pt-28 md:p-gutter-xl md:pt-28 ${open ? "is-open" : ""}`}
      >
        <div className="menu-stagger menu-stagger-1 mx-auto hidden h-0 w-full max-w-site items-center justify-between">
          <BluePeakLogo gradId="bp-grad-nav" showWordmark />
        </div>

        <nav
          aria-label="Full screen navigation"
          className="menu-stagger menu-stagger-2 mx-auto my-auto w-full max-w-site border-b border-t border-outline-subtle py-gutter-lg"
        >
          {navItems.map((item, i) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `menu-stagger menu-stagger-${i + 2} group flex items-center justify-between gap-gutter-md border-b border-outline-subtle py-gutter-lg last:border-b-0 ${
                  isActive ? "text-violet-accent" : "text-ink-primary hover:text-violet-accent"
                }`
              }
            >
              <span className="flex items-baseline gap-gutter-md">
                <span className="font-mono text-mono-xs text-brand-cyan">{item.num}</span>
                <span className="font-display text-display-lg-mobile md:text-display-lg transition-colors">
                  {item.name}
                </span>
              </span>
              <MaterialIcon
                name="arrow_forward"
                className="text-[24px] text-ink-muted transition-transform duration-state-change group-hover:translate-x-1 group-hover:text-violet-accent"
              />
            </NavLink>
          ))}
        </nav>

        <div className="menu-stagger menu-stagger-6 mx-auto flex w-full max-w-site flex-col gap-gutter-sm border-t border-outline-subtle pt-gutter-lg sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-mono-xs uppercase text-ink-secondary">
            WEBSITES · CUSTOM SOFTWARE · BUSINESS SYSTEMS
          </span>
          <span className="font-mono text-mono-xs text-ink-muted">© {new Date().getFullYear()} BLUEPEAK STUDIO</span>
        </div>
      </div>
    </>
  );
}
