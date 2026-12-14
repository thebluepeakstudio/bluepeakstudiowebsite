import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { homeServiceShowcase } from "../../../data/services";
import { MaterialIcon, SectionMeta, SiteContainer } from "../../public/SiteShell";

export default function ServicesShowcase() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const total = homeServiceShowcase.length;

  const syncActive = () => {
    const el = trackRef.current;
    if (!el) return;
    const slides = Array.from(el.querySelectorAll("[data-service-slide]"));
    if (!slides.length) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((slide, i) => {
      const center = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(center - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    syncActive();
    el.addEventListener("scroll", syncActive, { passive: true });
    window.addEventListener("resize", syncActive);
    return () => {
      el.removeEventListener("scroll", syncActive);
      window.removeEventListener("resize", syncActive);
    };
  }, []);

  const scrollToIndex = (index) => {
    const el = trackRef.current;
    if (!el) return;
    const slides = el.querySelectorAll("[data-service-slide]");
    const target = slides[index];
    if (!target) return;
    el.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
  };

  return (
    <section id="services" className="border-b border-outline-subtle bg-violet-accent py-section-md md:py-section-lg">
      <SiteContainer className="flex flex-col gap-gutter-xl">
        <SectionMeta index="002" label="SERVICES" onDark />
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-display-lg-mobile uppercase text-pill-ink md:text-display-lg">
            EVERYTHING YOUR PRODUCT NEEDS
          </h2>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-gutter-md overflow-x-auto pb-gutter-xs sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-5"
        >
          {homeServiceShowcase.map((service) => (
            <article
              key={service.id}
              data-service-slide
              className="group relative flex h-[400px] w-[82%] shrink-0 snap-center flex-col justify-end overflow-hidden rounded-card border border-pill-ink/20 sm:w-auto sm:shrink"
            >
              <img
                src={service.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10, 15, 44, 0) 32%, rgba(10, 15, 44, 0.84) 72%, rgba(10, 15, 44, 0.96) 100%)",
                }}
                aria-hidden="true"
              />
              <div
                className="absolute top-gutter-md right-gutter-md flex h-9 w-9 items-center justify-center rounded"
                style={{ backgroundColor: service.iconBg }}
              >
                <MaterialIcon name={service.icon} className="text-[18px] text-pill-ink" />
              </div>
              <div className="relative z-10 flex flex-col gap-gutter-xs p-gutter-lg">
                <h3 className="font-display text-headline-md text-pill-ink">{service.shortTitle}</h3>
                <p className="text-pretty font-body text-body-sm text-pill-ink">{service.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex items-center justify-between pt-gutter-xs sm:hidden">
          <span className="font-mono text-mono-xs uppercase text-pill-ink/80">
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              aria-label="Previous service"
              onClick={() => scrollToIndex(Math.max(0, active - 1))}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-pill-ink/30 bg-pill-ink/15 text-pill-ink transition-colors hover:bg-pill-ink hover:text-violet-accent"
            >
              <MaterialIcon name="arrow_back" className="text-[20px]" />
            </button>
            <button
              type="button"
              aria-label="Next service"
              onClick={() => scrollToIndex(Math.min(total - 1, active + 1))}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-pill-ink text-violet-accent shadow-md transition-transform hover:scale-105"
            >
              <MaterialIcon name="arrow_forward" className="text-[20px]" />
            </button>
          </div>
        </div>

        <div className="hidden text-center sm:block">
          <Link
            to="/services"
            className="inline-flex items-center gap-gutter-xs font-body text-body-md text-pill-ink hover:opacity-90"
          >
            View all services
            <MaterialIcon name="arrow_forward" className="text-[18px]" />
          </Link>
        </div>
      </SiteContainer>
    </section>
  );
}
