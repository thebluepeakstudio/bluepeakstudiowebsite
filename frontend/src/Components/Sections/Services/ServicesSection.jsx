import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { studioServices } from "../../../data/services";
import { FlipHeading } from "../../public/Depth";
import { SiteContainer } from "../../public/SiteShell";

const CURSOR_SIZE = 80;
const CURSOR_SPRING = { stiffness: 600, damping: 40, mass: 0.4 };

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const cursorX = useSpring(pointerX, CURSOR_SPRING);
  const cursorY = useSpring(pointerY, CURSOR_SPRING);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (prefersReduced || !finePointer) return undefined;

    const place = (e) => {
      pointerX.set(e.clientX - CURSOR_SIZE / 2);
      pointerY.set(e.clientY - CURSOR_SIZE / 2);
    };
    const onEnter = (e) => {
      pointerX.jump(e.clientX - CURSOR_SIZE / 2);
      pointerY.jump(e.clientY - CURSOR_SIZE / 2);
      cursorX.jump(e.clientX - CURSOR_SIZE / 2);
      cursorY.jump(e.clientY - CURSOR_SIZE / 2);
      setCursorVisible(true);
    };
    const onLeave = () => setCursorVisible(false);

    root.addEventListener("pointermove", place);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);

    return () => {
      root.removeEventListener("pointermove", place);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [pointerX, pointerY, cursorX, cursorY]);

  return (
    <section
      ref={sectionRef}
      className="service-strips relative w-full border-b border-outline-subtle"
      aria-label="Service disciplines"
    >
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-50 hidden items-center justify-center rounded-full bg-pill-ink font-mono text-mono-xs font-medium uppercase text-ink-primary shadow-[0_12px_30px_-10px_rgba(10,15,44,0.5)] md:flex"
        style={{ x: cursorX, y: cursorY, width: CURSOR_SIZE, height: CURSOR_SIZE }}
        initial={false}
        animate={{ opacity: cursorVisible ? 1 : 0, scale: cursorVisible ? 1 : 0.5 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        aria-hidden="true"
      >
        VIEW
      </motion.div>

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
            loading={index > 1 ? "lazy" : undefined}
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
              <span className="font-mono text-mono-xs uppercase text-[#7FD8FF]">
                {service.id} — {service.tagline}
              </span>
              <FlipHeading
                text={service.title}
                amount={0.6}
                className="font-display text-display-lg-mobile uppercase tracking-tight text-pill-ink md:text-display-lg"
              />
              <div className="service-strip-detail flex flex-col gap-gutter-xs">
                <p className="text-pretty font-body text-body-md text-pill-ink">{service.desc}</p>
                <span className="font-mono text-mono-xs uppercase text-pill-ink">{service.stack}</span>
              </div>
            </div>
          </SiteContainer>
        </Link>
      ))}
    </section>
  );
}
