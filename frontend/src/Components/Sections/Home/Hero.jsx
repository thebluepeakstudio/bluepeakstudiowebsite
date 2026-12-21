import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { projects } from "../../../data/projects";
import { usePrefersReducedMotion } from "../../../hooks/usePrefersReducedMotion";
import { HeroDepth } from "../../public/Depth";
import { PillButton, SiteContainer } from "../../public/SiteShell";

const ORBIT_COUNT = 6;
const CARD_TILTS = [-6, 5, -4, 7, -5, 4];
const PARALLAX_SPRING = { stiffness: 70, damping: 18, mass: 0.7 };

const orbitImages = projects.filter((p) => p.img).slice(0, ORBIT_COUNT);

export default function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, PARALLAX_SPRING);
  const springY = useSpring(pointerY, PARALLAX_SPRING);
  const orbitRotateY = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const orbitRotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const copyX = useTransform(springX, [-0.5, 0.5], [12, -12]);
  const copyY = useTransform(springY, [-0.5, 0.5], [8, -8]);

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    pointerX.set(e.clientX / window.innerWidth - 0.5);
    pointerY.set(e.clientY / window.innerHeight - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      className="relative flex h-[calc(100dvh-5rem)] items-center justify-center overflow-hidden border-b border-outline-subtle hero-glow"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <HeroDepth />
      <SiteContainer className="relative z-10 flex h-full flex-col items-center justify-center text-center">
        <motion.div
          className="pointer-events-none absolute inset-0 z-0"
          style={reducedMotion ? undefined : { rotateX: orbitRotateX, rotateY: orbitRotateY, transformPerspective: 1400 }}
          aria-hidden="true"
        >
          <div className="absolute top-1/2 left-1/2 block hero-orbit-stage">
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
                          className="hero-orbit-card overflow-hidden rounded-card border border-outline-subtle shadow-[0_24px_48px_-20px_rgba(29,43,140,0.35)]"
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
        </motion.div>

        <motion.div
          className="relative z-10 mx-auto flex max-w-xl flex-col items-center gap-gutter-md md:gap-gutter-lg"
          style={reducedMotion ? undefined : { x: copyX, y: copyY }}
        >
          <h1 className="flex flex-col items-center gap-gutter-md md:gap-gutter-lg">
            <span className="hero-zoom-in flex flex-col items-center font-display text-hero-xl-mobile uppercase tracking-tight text-ink-primary md:text-hero-xl">
              <span className="whitespace-nowrap">WE BUILD</span>
              <span className="font-expressive my-1 text-[48px] font-normal lowercase italic leading-none tracking-normal text-ink-primary md:text-[88px]">
                digital
              </span>
              <span>SYSTEMS</span>
            </span>
            <span className="hero-sub-in block max-w-md font-mono text-mono-xs uppercase text-pretty text-ink-secondary">
              WEBSITES · CUSTOM SOFTWARE · BUSINESS SYSTEMS
            </span>
          </h1>
          <div className="hero-sub-in pt-gutter-xs">
            <PillButton as={Link} to="/contact">
              Get in touch
            </PillButton>
          </div>
        </motion.div>
      </SiteContainer>
    </section>
  );
}
