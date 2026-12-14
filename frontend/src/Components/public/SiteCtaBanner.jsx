import { Link } from "react-router-dom";
import { MaterialIcon, SiteContainer } from "./SiteShell";

export default function SiteCtaBanner() {
  return (
    <section className="bg-obsidian py-section-md">
      <SiteContainer>
        <div
          className="group relative mt-gutter-md grid grid-cols-1 items-center overflow-visible rounded-card shadow-2xl lg:mt-16 lg:grid-cols-12"
          style={{
            background: "linear-gradient(145deg, #0D1538 0%, #1D2B8C 48%, #163E9C 82%, #1155B5 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-card"
            aria-hidden="true"
            style={{ border: "1px solid rgba(255, 255, 255, 0.16)" }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 24%, rgba(29, 182, 242, 0.36) 0%, rgba(29, 182, 242, 0) 56%), radial-gradient(circle at 88% 85%, rgba(92, 225, 255, 0.2) 0%, rgba(29, 43, 140, 0) 50%)",
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.45]"
              style={{
                backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
                WebkitMaskImage: "linear-gradient(160deg, transparent 8%, black 55%, transparent 98%)",
                maskImage: "linear-gradient(160deg, transparent 8%, black 55%, transparent 98%)",
              }}
            />
            <svg
              className="absolute top-[-5rem] left-1/2 h-[340px] w-[340px] -translate-x-1/2 lg:top-auto lg:-bottom-24 lg:-left-16 lg:h-[460px] lg:w-[460px] lg:translate-x-0"
              viewBox="0 0 460 460"
              fill="none"
            >
              <circle cx="230" cy="230" r="210" stroke="rgba(92, 225, 255, 0.18)" strokeWidth="1" strokeDasharray="4 8" />
              <circle cx="230" cy="230" r="165" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
              <circle cx="230" cy="230" r="118" stroke="rgba(92, 225, 255, 0.24)" strokeWidth="1" />
            </svg>
            <svg className="absolute top-4 right-5 h-20 w-20" viewBox="0 0 96 96" fill="none">
              <rect x="44" y="8" width="16" height="16" rx="3" fill="rgba(29, 182, 242, 0.32)" />
              <rect x="68" y="20" width="12" height="12" rx="2.5" fill="rgba(92, 225, 255, 0.45)" />
              <rect x="52" y="34" width="12" height="12" rx="2.5" fill="rgba(255, 255, 255, 0.16)" />
            </svg>
          </div>

          <div className="pointer-events-none relative z-10 -mt-12 flex h-60 items-end justify-center self-end sm:-mt-16 sm:h-72 lg:col-span-5 lg:-mt-28 lg:h-[460px]">
            <img
              src="/images/cta-founder.png"
              alt="BluePeak founder seated with laptop"
              className="h-full w-full object-contain object-bottom transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.03]"
              style={{ filter: "drop-shadow(0 24px 32px rgba(10, 15, 44, 0.6))" }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center gap-gutter-md px-card-pad pt-gutter-md pb-card-pad text-center md:p-gutter-xl lg:col-span-7">
            <span
              className="inline-flex items-center gap-gutter-sm rounded-full px-gutter-md py-1 font-mono text-mono-xs uppercase text-pill-ink"
              style={{ background: "rgba(255, 255, 255, 0.12)", border: "1px solid rgba(255, 255, 255, 0.22)" }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "#5CE1FF" }} aria-hidden="true" />
              <span>START A PROJECT</span>
            </span>
            <h3 className="text-balance font-display text-display-lg-mobile uppercase text-pill-ink md:text-display-lg">
              LET’S MAKE THE NEXT MOVE CLEAR.
            </h3>
            <p className="max-w-md text-pretty font-body text-body-md text-pill-ink/90">
              Tell us a little about your product roadmap and what you are trying to ship.
            </p>
            <div className="flex w-full flex-col items-center gap-gutter-sm pt-gutter-xs sm:w-auto">
              <Link
                to="/contact"
                className="group/btn inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-pill-ink px-gutter-xl py-4 font-body text-label-pill uppercase text-violet-accent shadow-lg transition-transform duration-state-change ease-state-change hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pill-ink sm:w-auto"
              >
                <span>Send enquiry</span>
                <MaterialIcon
                  name="arrow_forward"
                  className="text-[18px] transition-transform duration-state-change group-hover/btn:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
