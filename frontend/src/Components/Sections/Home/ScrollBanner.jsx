import { useEffect, useRef } from "react";
import { MaterialIcon, SiteContainer } from "../../public/SiteShell";

const BANNER_TEXT =
  "Great web platforms do more than just look clean. They turn every click into momentum.";

const BG_ICONS = [
  { name: "language", className: "absolute top-8 left-8 text-[48px] opacity-[0.14] md:top-10 md:left-12 md:text-[64px]" },
  { name: "code", className: "absolute top-12 right-10 text-[40px] opacity-[0.12] md:top-14 md:right-16 md:text-[56px]" },
  { name: "terminal", className: "absolute bottom-10 left-14 text-[36px] opacity-[0.12] md:bottom-12 md:left-24 md:text-[48px]" },
  { name: "devices", className: "absolute right-12 bottom-14 text-[44px] opacity-[0.13] md:right-20 md:bottom-16 md:text-[58px]" },
  { name: "speed", className: "absolute top-1/2 left-[18%] -translate-y-1/2 text-[32px] opacity-[0.1] md:text-[42px]" },
  { name: "cloud", className: "absolute top-[28%] right-[22%] text-[34px] opacity-[0.1] md:text-[46px]" },
];

export default function ScrollBanner() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const textEl = textRef.current;
    if (!section || !textEl) return undefined;

    const chars = textEl.querySelectorAll(".scroll-char");
    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const viewH = window.innerHeight;
      const start = viewH * 0.85;
      const end = viewH * 0.25;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const litCount = Math.floor(progress * chars.length);
      chars.forEach((el, i) => {
        el.classList.toggle("is-lit", i < litCount);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={sectionRef} className="border-b border-outline-subtle bg-obsidian py-gutter-xl">
      <SiteContainer>
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-card bg-violet-accent px-card-pad py-section-md text-center md:px-gutter-xl">
          <div className="pointer-events-none absolute inset-0 text-pill-ink" aria-hidden="true">
            {BG_ICONS.map((icon) => (
              <MaterialIcon key={icon.name} name={icon.name} className={icon.className} />
            ))}
          </div>
          <h2
            ref={textRef}
            className="relative z-10 max-w-5xl text-balance font-display text-headline-md md:text-display-lg-mobile"
          >
            {BANNER_TEXT.split(" ").map((word, wi) => (
              <span key={wi} className="mr-[0.25em] inline-block whitespace-nowrap">
                {word.split("").map((ch, ci) => (
                  <span key={`${wi}-${ci}`} className="scroll-char">
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h2>
        </div>
      </SiteContainer>
    </section>
  );
}
