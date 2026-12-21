import { Fragment, useEffect, useLayoutEffect, useRef } from "react";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { MaterialIcon } from "./SiteShell";

const TILT_SPRING = { stiffness: 220, damping: 24, mass: 0.6 };
const FACES = ["front", "back", "right", "left", "top", "bottom"];
const ICON_FACES = new Set(["front", "back", "right", "left"]);

/** Heading whose words flip up in 3D the first time it scrolls into view (CSS transitions, off main thread). */
export function FlipHeading({ as: Tag = "h2", text, parts, className = "", amount = 0.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount });
  const segments = parts || [{ text }];
  let wordIndex = 0;

  return (
    <Tag ref={ref} className={`flip-heading ${className}`} data-inview={inView ? "" : undefined}>
      {segments.map((segment, s) => {
        const words = segment.text.split(" ").filter(Boolean);
        const content = words.map((word, w) => (
          <Fragment key={w}>
            <span className="flip-word-wrap">
              <span className={`flip-word ${segment.className || ""}`} style={{ "--i": wordIndex++ }}>
                {word}
              </span>
            </span>
            {w < words.length - 1 ? " " : null}
          </Fragment>
        ));
        return segment.block ? (
          <span key={s} className="block">
            {content}
          </span>
        ) : (
          <Fragment key={s}>
            {content}
            {s < segments.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}

/** Swings content up into place in 3D when it enters the viewport. Ends at `transform: none`, so no layer lingers. */
export function Reveal3D({ as: Tag = "div", children, className = "", delay = 0, style, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

  return (
    <Tag
      ref={ref}
      className={`reveal-3d ${className}`}
      data-inview={inView ? "" : undefined}
      style={{ ...style, "--reveal-delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Spring-driven 3D tilt toward the cursor with a moving highlight. Mouse only; touch and reduced motion stay flat. */
export function TiltCard({ as = "div", children, className = "", max = 7, lift = 1.015, glare = true, style, ...rest }) {
  const ref = useRef(null);
  const rectRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  const rotateX = useSpring(0, TILT_SPRING);
  const rotateY = useSpring(0, TILT_SPRING);
  const scale = useSpring(1, TILT_SPRING);
  const glareOpacity = useSpring(0, { stiffness: 160, damping: 26 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.16), transparent 55%)`;

  const handleEnter = (e) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
    scale.set(lift);
    glareOpacity.set(1);
  };

  const handleMove = (e) => {
    const rect = rectRef.current;
    if (!rect) return;
    const px = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    rotateY.set((px - 0.5) * 2 * max);
    rotateX.set((0.5 - py) * 2 * max);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleLeave = () => {
    rectRef.current = null;
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    glareOpacity.set(0);
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      ref={ref}
      className={`tilt-card ${className}`}
      style={{ ...style, rotateX, rotateY, scale, transformPerspective: 1100 }}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
      {glare && <motion.span aria-hidden="true" className="tilt-glare" style={{ background: glareBg, opacity: glareOpacity }} />}
    </MotionTag>
  );
}

/** Counts up once in view by writing textContent directly, so it never re-renders React. */
export function CountUp({ value, from = 0, suffix = "", duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (ref.current) ref.current.textContent = `${reduced ? value : from}${suffix}`;
  }, [reduced, value, from, suffix]);

  useEffect(() => {
    if (!inView || reduced) return undefined;
    const controls = animate(from, value, {
      duration,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, from, suffix, duration]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function GlassCube({ icon, spin, delay, size = "md" }) {
  return (
    <div className={`mb-cube mb-cube-${size}`} style={{ "--mb-spin": spin, animationDelay: delay }}>
      {FACES.map((face) => (
        <span key={face} className={`mb-face mb-face-${face}`}>
          {ICON_FACES.has(face) && <MaterialIcon name={icon} className="mb-face-icon" />}
        </span>
      ))}
    </div>
  );
}

/** Light perspective grid floor for page heroes. Pauses off-screen. Parent must be `relative overflow-hidden`. */
export function HeroDepth() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "120px 0px" });

  return (
    <div ref={ref} className="hero-depth" data-paused={inView ? undefined : ""} aria-hidden="true">
      <div className="hero-depth-floor">
        <div className="hero-depth-grid" />
      </div>
    </div>
  );
}
