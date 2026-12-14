import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { studioServices } from "../../../data/services";
import { SiteContainer } from "../../public/SiteShell";

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || coarsePointer) return undefined;

    const onMove = (e) => {
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onEnter = () => setCursor((c) => ({ ...c, visible: true }));
    const onLeave = () => setCursor((c) => ({ ...c, visible: false }));

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);

    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="service-strips relative w-full border-b border-outline-subtle"
      aria-label="Service disciplines"
    >
      <div
        className={`service-view-cursor pointer-events-none fixed z-50 hidden h-20 w-20 items-center justify-center rounded-full bg-pill-ink font-mono text-mono-xs font-medium uppercase text-ink-primary transition-opacity duration-150 md:flex ${
          cursor.visible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          left: cursor.x,
          top: cursor.y,
          transform: "translate(-50%, -50%)",
        }}
        aria-hidden="true"
      >
        VIEW
      </div>

      {studioServices.map((service, index) => (
        <Link
          key={service.id}
          to="/contact"
          className={`service-strip group relative block w-full overflow-hidden ${
            index < studioServices.length - 1 ? "border-b border-outline-subtle" : ""
          }`}
        >
          <img
            src={service.image}
            alt={service.title}
            className="service-strip-img absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10, 15, 44, 0.88) 0%, rgba(10, 15, 44, 0.55) 55%, rgba(10, 15, 44, 0.25) 100%)",
            }}
            aria-hidden="true"
          />
          <SiteContainer className="relative z-10 flex h-full items-center py-gutter-lg">
            <div className="flex max-w-2xl flex-col gap-gutter-sm">
              <h2 className="font-display text-display-lg-mobile uppercase tracking-tight text-pill-ink md:text-display-lg">
                {service.title}
              </h2>
              <div className="service-strip-detail flex flex-col gap-gutter-xs">
                <p className="text-pretty font-body text-body-md text-pill-ink">{service.desc}</p>
                <span className="font-mono text-mono-xs uppercase text-pill-ink">
                  {service.id} / {service.stack}
                </span>
              </div>
            </div>
          </SiteContainer>
        </Link>
      ))}
    </section>
  );
}
