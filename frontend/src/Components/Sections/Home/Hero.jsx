import { Link } from "react-router-dom";
import { projects } from "../../../data/projects";
import { PillButton, SiteContainer } from "../../public/SiteShell";

const ORBIT_COUNT = 6;
const CARD_TILTS = [-6, 5, -4, 7, -5, 4];

const orbitImages = projects.filter((p) => p.img).slice(0, ORBIT_COUNT);

export default function Hero() {
  return (
    <section className="relative flex h-[calc(100dvh-5rem)] items-center justify-center overflow-hidden border-b border-outline-subtle hero-glow">
      <SiteContainer className="relative z-10 flex h-full flex-col items-center justify-center text-center">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 block hero-orbit-stage" aria-hidden="true">
          <div className="hero-orbit-ring">
            {orbitImages.map((project, i) => {
              const angle = (360 / ORBIT_COUNT) * i - 90;
              const tilt = CARD_TILTS[i % CARD_TILTS.length];
              return (
                <div
                  key={`${project.title}-${i}`}
                  className="hero-orbit-slot"
                  style={{ "--orbit-angle": `${angle}deg` }}
                >
                  <div className="hero-orbit-slot-inner">
                    <div className="hero-orbit-card-counter">
                      <div
                        className="hero-orbit-card overflow-hidden rounded-card border border-outline-subtle shadow-xl"
                        style={{ transform: `rotate(${tilt}deg)` }}
                      >
                        <img src={project.img} alt="" className="h-full w-full object-cover" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center gap-gutter-md md:gap-gutter-lg">
          <h1 className="hero-zoom-in flex flex-col items-center font-display text-hero-xl-mobile uppercase tracking-tight text-ink-primary md:text-hero-xl">
            <span className="whitespace-nowrap">WE BUILD</span>
            <span className="font-expressive my-1 text-[48px] font-normal lowercase italic leading-none tracking-normal text-ink-primary md:text-[88px]">
              digital
            </span>
            <span>SYSTEMS</span>
          </h1>
          <p className="hero-sub-in max-w-md font-mono text-mono-xs uppercase text-pretty text-ink-secondary">
            WEBSITES · CUSTOM SOFTWARE · BUSINESS SYSTEMS
          </p>
          <div className="hero-sub-in pt-gutter-xs">
            <Link to="/contact">
              <PillButton>Get in touch</PillButton>
            </Link>
          </div>
        </div>
      </SiteContainer>
    </section>
  );
}
