import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useInView } from "framer-motion";
import { homeServiceShowcase } from "../../../data/services";
import { FlipHeading, Reveal3D, TiltCard } from "../../public/Depth";
import { MaterialIcon, SiteContainer } from "../../public/SiteShell";

const HEADING = [
  { text: "Everything your", block: true },
  { text: "product needs", className: "font-expressive lowercase italic tracking-normal text-[#5CE1FF]" },
];

const total = homeServiceShowcase.length;

export default function ServicesShowcase() {
  const sectionRef = useRef(null);
  const tabRefs = useRef([]);
  const inView = useInView(sectionRef, { amount: 0.3 });
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [manual, setManual] = useState(false);
  const paused = !inView || hovering;

  const select = (index) => {
    setActive(index);
    setManual(true);
  };

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    let next;
    if (step) next = (active + step + total) % total;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = total - 1;
    else return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const onMouse = (handler) => (event) => {
    if (event.pointerType === "mouse") handler();
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      data-paused={paused ? "" : undefined}
      className="svc-showcase relative isolate overflow-clip border-b border-outline-subtle bg-violet-accent py-section-md md:py-section-lg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 -z-10 h-[620px] w-[620px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(29,182,242,0.32) 0%, transparent 65%)" }}
      />
      <div aria-hidden="true" className="svc-dots pointer-events-none absolute inset-0 -z-10" />

      <SiteContainer className="flex flex-col gap-gutter-xl md:gap-16">
        <div className="grid grid-cols-1 items-end gap-gutter-lg md:grid-cols-12">
          <div className="flex flex-col gap-gutter-md md:col-span-7">
            <span className="font-mono text-mono-xs uppercase text-pill-ink/70">
              <span className="text-[#5CE1FF]">002</span> / Services
            </span>
            <FlipHeading
              parts={HEADING}
              className="text-balance font-display text-display-lg-mobile uppercase text-pill-ink md:text-display-lg"
            />
          </div>
          <div className="flex flex-col items-start gap-gutter-md md:col-span-5 md:items-end md:text-right">
            <p className="max-w-sm text-pretty font-body text-body-md text-pill-ink/75">
              From the first wireframe to production systems. Pick a discipline to see what it covers.
            </p>
            <Link
              to="/services"
              className="group inline-flex items-center gap-gutter-xs font-body text-body-md font-medium text-pill-ink"
            >
              View all services
              <MaterialIcon
                name="arrow_forward"
                className="text-[18px] transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-gutter-xl md:grid-cols-12 md:items-center lg:gap-16">
          <div
            role="tablist"
            aria-label="Services"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            onPointerEnter={onMouse(() => setHovering(true))}
            onPointerLeave={onMouse(() => setHovering(false))}
            className="order-2 flex flex-col border-b border-pill-ink/15 md:order-1 md:col-span-5"
          >
            {homeServiceShowcase.map((service, i) => {
              const selected = i === active;
              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`svc-tab-${service.id}`}
                  aria-selected={selected}
                  aria-controls="svc-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  onPointerEnter={onMouse(() => setActive(i))}
                  className="group relative flex items-center gap-gutter-md border-t border-pill-ink/15 py-4 text-left focus-visible:outline-none md:py-5 lg:py-6"
                >
                  <span
                    className={`font-mono text-mono-xs tabular-nums transition-colors duration-300 ${
                      selected ? "text-[#5CE1FF]" : "text-pill-ink/40"
                    }`}
                  >
                    {service.id}
                  </span>
                  <span
                    className={`flex-1 font-display text-[22px] leading-tight tracking-tight transition-colors duration-300 md:text-[26px] lg:text-[32px] ${
                      selected ? "text-pill-ink" : "text-pill-ink/45 group-hover:text-pill-ink/80 group-focus-visible:text-pill-ink/80"
                    }`}
                  >
                    {service.shortTitle}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[background-color,transform,opacity] duration-300 ${
                      selected ? "bg-pill-ink text-violet-accent opacity-100" : "-translate-x-2 bg-pill-ink/10 text-pill-ink opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  >
                    <MaterialIcon name="arrow_forward" className="text-[18px]" />
                  </span>
                  <span className="absolute -top-px left-0 h-px w-full overflow-hidden" aria-hidden="true">
                    {selected ? (
                      <span
                        key={active}
                        className={`block h-full w-full origin-left bg-[#5CE1FF] ${manual ? "" : "svc-progress"}`}
                        onAnimationEnd={() => setActive((active + 1) % total)}
                      />
                    ) : null}
                  </span>
                  <span className="pointer-events-none absolute inset-x-0 inset-y-1 rounded-lg ring-2 ring-[#5CE1FF] opacity-0 group-focus-visible:opacity-100" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <Reveal3D className="order-1 md:order-2 md:col-span-7">
            <TiltCard
              max={4}
              lift={1.01}
              glare={false}
              id="svc-panel"
              role="tabpanel"
              aria-labelledby={`svc-tab-${homeServiceShowcase[active].id}`}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] border border-pill-ink/20 shadow-[0_50px_100px_-40px_rgba(3,6,30,0.85)] sm:aspect-[4/3] md:aspect-auto md:h-[480px] lg:h-[560px]"
            >
              {homeServiceShowcase.map((service, i) => (
                <img
                  key={service.id}
                  src={service.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                    i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                  }`}
                />
              ))}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,15,44,0.35) 0%, rgba(10,15,44,0) 28%, rgba(10,15,44,0.55) 55%, rgba(10,15,44,0.95) 100%)",
                }}
                aria-hidden="true"
              />
              <ServicePanel service={homeServiceShowcase[active]} key={active} />
            </TiltCard>
          </Reveal3D>
        </div>
      </SiteContainer>
    </section>
  );
}

function ServicePanel({ service }) {
  return (
    <div className="svc-panel-in absolute inset-0 flex flex-col justify-between p-gutter-lg md:p-gutter-xl">
      <div className="flex items-start justify-between gap-gutter-md">
        <span className="inline-flex items-center gap-gutter-xs rounded-full bg-[rgba(10,15,44,0.55)] py-1 pl-1 pr-gutter-md ring-1 ring-pill-ink/20">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full"
            style={{ backgroundColor: service.iconBg }}
          >
            <MaterialIcon name={service.icon} className="text-[16px] text-pill-ink" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wide text-pill-ink">{service.tagline}</span>
        </span>
        <span className="svc-index font-display text-[56px] leading-none tabular-nums md:text-[72px]" aria-hidden="true">
          {service.id}
        </span>
      </div>

      <div className="flex flex-col gap-gutter-md">
        <h3 className="font-display text-[30px] leading-tight tracking-tight text-pill-ink md:text-[40px]">{service.title}</h3>
        <p className="max-w-md text-pretty font-body text-body-md text-pill-ink/85">{service.desc}</p>
        <ul className="flex flex-wrap gap-gutter-xs">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="rounded-full bg-pill-ink/10 px-gutter-sm py-1 font-body text-[13px] text-pill-ink ring-1 ring-pill-ink/20"
            >
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-gutter-xs flex flex-wrap items-center justify-between gap-gutter-md border-t border-pill-ink/15 pt-gutter-md">
          <span className="font-mono text-[11px] uppercase tracking-wide text-pill-ink/60">{service.stack}</span>
          <Link
            to="/services"
            className="press-scale inline-flex items-center gap-gutter-xs rounded-full bg-pill-ink px-gutter-md py-2 font-body text-[13px] font-semibold uppercase tracking-wide text-violet-accent"
          >
            Explore
            <MaterialIcon name="arrow_outward" className="text-[16px]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
