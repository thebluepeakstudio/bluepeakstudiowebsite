import { useRef } from "react";
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "../../../hooks/usePrefersReducedMotion";
import { MaterialIcon, SiteContainer } from "../../public/SiteShell";
import { GlassCube } from "../../public/Depth";

const WORDS = [
  "Great",
  "web",
  "platforms",
  "do",
  "more",
  "than",
  "just",
  "look",
  "clean.",
  "They",
  "turn",
  "every",
  "click",
  "into",
  "momentum.",
];

const ACCENT_WORD = "momentum.";

const CUBES = [
  { icon: "language", pos: "left-[7%] top-[18%]", z: 70, spin: "16s", delay: "0s", size: "md" },
  { icon: "code", pos: "right-[8%] top-[16%]", z: 50, spin: "19s", delay: "-4s", size: "lg" },
  { icon: "terminal", pos: "left-[11%] bottom-[18%]", z: 30, spin: "22s", delay: "-8s", size: "sm", desktopOnly: true },
  { icon: "devices", pos: "right-[7%] bottom-[5%] md:right-[10%] md:bottom-[18%]", z: 80, spin: "18s", delay: "-2s", size: "md" },
  { icon: "speed", pos: "left-[3%] top-[50%]", z: -80, spin: "24s", delay: "-6s", size: "sm", wideOnly: true },
  { icon: "cloud", pos: "right-[3%] top-[48%]", z: -60, spin: "20s", delay: "-10s", size: "sm", wideOnly: true },
];

const CHIPS = [
  { icon: "bolt", label: "Built for speed" },
  { icon: "hub", label: "Engineered to scale" },
  { icon: "trending_up", label: "Designed to convert" },
];

function FlipWord({ word, index, total, progress }) {
  const start = (index / total) * 0.75;
  const end = start + 0.25;
  const rotateX = useTransform(progress, [start, end], [80, 0]);
  const y = useTransform(progress, [start, end], [28, 0]);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  const accent = word === ACCENT_WORD;

  return (
    <span className="mb-word-wrap">
      <motion.span
        className={`mb-word ${accent ? "mb-word-accent" : ""}`}
        style={{ rotateX, y, opacity, transformOrigin: "50% 100%" }}
      >
        {word}
      </motion.span>
    </span>
  );
}

export default function ScrollBanner() {
  const sectionRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const inView = useInView(sectionRef, { margin: "200px 0px" });

  const { scrollYProgress: wordsProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "center 45%"],
  });
  const { scrollYProgress: stageProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 30%"],
  });

  const stageTilt = useTransform(stageProgress, [0, 1], [16, 0]);
  const stageScale = useTransform(stageProgress, [0, 1], [0.92, 1]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 80, damping: 18, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 80, damping: 18, mass: 0.6 });
  const sceneRotateY = useTransform(springX, [-0.5, 0.5], [-9, 9]);
  const sceneRotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section ref={sectionRef} className="border-b border-outline-subtle bg-obsidian py-gutter-xl md:py-section-md">
      <SiteContainer className="[perspective:1600px]">
        <motion.div
          className="mb-stage relative isolate overflow-hidden rounded-[28px]"
          style={reducedMotion ? undefined : { rotateX: stageTilt, scale: stageScale }}
          data-paused={inView ? undefined : ""}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <motion.div
            className="mb-scene relative flex min-h-[520px] flex-col items-center justify-center px-card-pad py-section-md text-center md:min-h-[600px] md:px-gutter-xl"
            style={reducedMotion ? undefined : { rotateX: sceneRotateX, rotateY: sceneRotateY }}
          >
            <div className="mb-floor" aria-hidden="true">
              <div className="mb-floor-grid" />
            </div>
            <div className="mb-glow" aria-hidden="true" />

            <div className="mb-globe-wrap" aria-hidden="true">
              <div className="mb-globe">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={`m-${i}`} className="mb-ring" style={{ transform: `rotateY(${i * 22.5}deg)` }} />
                ))}
                {[-60, -30, 0, 30, 60].map((lat) => (
                  <span
                    key={`p-${lat}`}
                    className="mb-ring mb-ring-lat"
                    style={{
                      transform: `rotateX(90deg) translateZ(${Math.sin((lat * Math.PI) / 180) * 50}%) scale(${Math.cos((lat * Math.PI) / 180)})`,
                    }}
                  />
                ))}
              </div>
            </div>

            {CUBES.map((cube) => (
              <div
                key={cube.icon}
                className={`mb-cube-pos absolute ${cube.pos} ${cube.desktopOnly ? "hidden md:block" : ""} ${cube.wideOnly ? "hidden 2xl:block" : ""}`}
                style={{ transform: `translateZ(${cube.z}px)` }}
                aria-hidden="true"
              >
                <div className="mb-cube-float" style={{ animationDelay: cube.delay }}>
                  <GlassCube {...cube} />
                </div>
              </div>
            ))}

            <div className="mb-content relative z-10 flex max-w-4xl flex-col items-center gap-gutter-lg">
              <span className="inline-flex items-center gap-gutter-xs rounded-full border border-white/20 bg-white/10 px-gutter-md py-1.5 font-mono text-mono-xs uppercase text-white/85">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1DB6F2] shadow-[0_0_10px_#1DB6F2]" />
                Why it matters
              </span>

              <h2 className="text-balance font-display text-headline-md text-white sm:text-display-lg-mobile lg:text-display-lg">
                {reducedMotion
                  ? WORDS.map((word, i) => (
                      <span key={i} className="mb-word-wrap">
                        <span className={`mb-word ${word === ACCENT_WORD ? "mb-word-accent" : ""}`}>{word}</span>
                      </span>
                    ))
                  : WORDS.map((word, i) => (
                      <FlipWord key={i} word={word} index={i} total={WORDS.length} progress={wordsProgress} />
                    ))}
              </h2>

              <ul className="flex flex-wrap items-center justify-center gap-gutter-sm">
                {CHIPS.map((chip, i) => (
                  <motion.li
                    key={chip.label}
                    initial={reducedMotion ? false : { opacity: 0, y: 16, rotateX: -40 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-chip inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-2 font-body text-body-sm font-medium text-white"
                  >
                    <MaterialIcon name={chip.icon} className="text-[18px] text-[#7FD8FF]" />
                    {chip.label}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </SiteContainer>
    </section>
  );
}
