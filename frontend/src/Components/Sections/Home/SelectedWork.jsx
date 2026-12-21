import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { projects, hasLiveSite } from "../../../data/projects";
import { hasCaseStudyContent } from "../../../types/website";
import { usePrefersReducedMotion } from "../../../hooks/usePrefersReducedMotion";
import { FlipHeading, Reveal3D, TiltCard } from "../../public/Depth";
import { MaterialIcon, PillButton, SectionMeta, SiteContainer } from "../../public/SiteShell";

const FEATURED_SLUGS = ["foxnut-manufacturing-erp", "chikoo-constructions", "mr-corrugators", "boho-batua"];
const EASE_OUT = [0.23, 1, 0.32, 1];

export default function SelectedWork() {
  const reducedMotion = usePrefersReducedMotion();
  const tabs = useMemo(() => {
    const bySlug = Object.fromEntries(projects.filter((p) => p.slug).map((p) => [p.slug, p]));
    return FEATURED_SLUGS.map((slug) => bySlug[slug]).filter(Boolean);
  }, []);
  const [activeId, setActiveId] = useState(tabs[0]?.slug);

  const active = tabs.find((p) => p.slug === activeId) || tabs[0];
  if (!active) return null;

  const highlights = (active.highlights || active.caseStudy?.highlights)?.slice(0, 3) || [active.desc];
  const tabLabel = (title) => {
    if (title === "Foxnut Manufacturing ERP") return "Foxnut ERP";
    return title;
  };

  return (
    <section id="selected-work" className="border-b border-outline-subtle py-section-md md:py-section-lg">
      <SiteContainer className="flex flex-col gap-gutter-xl">
        <SectionMeta index="003" label="SELECTED WORK" />
        <div className="mx-auto max-w-3xl text-center">
          <FlipHeading
            text="Products we have shipped"
            className="text-balance font-display text-display-lg-mobile uppercase text-ink-primary md:text-display-lg"
          />
        </div>

        <div
          className="grid grid-cols-2 gap-1.5 rounded-card border border-outline-subtle bg-obsidian-elevated p-1.5 md:grid-cols-4"
          role="tablist"
          aria-label="Featured projects"
        >
          {tabs.map((p) => {
            const selected = p.slug === activeId;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(p.slug)}
                className={`press-scale relative flex items-center justify-center gap-gutter-sm rounded px-gutter-md py-3 font-body text-body-sm transition-colors duration-state-change ease-state-change ${
                  selected ? "font-semibold text-ink-primary" : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="selected-work-tab"
                    className="absolute inset-0 rounded border border-outline-subtle bg-obsidian-card shadow-[0_8px_20px_-12px_rgba(29,43,140,0.35)]"
                    transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative truncate">{tabLabel(p.title)}</span>
              </button>
            );
          })}
        </div>

        <Reveal3D
          as="article"
          className="grid grid-cols-1 items-stretch overflow-hidden rounded-card border border-outline-subtle bg-obsidian-card shadow-[0_40px_80px_-48px_rgba(29,43,140,0.45)] lg:grid-cols-12"
        >
          <div className="order-1 bg-obsidian-elevated/60 p-gutter-md lg:col-span-7 lg:order-2 lg:p-gutter-lg">
            <TiltCard
              max={5}
              lift={1.01}
              className="h-56 w-full overflow-hidden rounded-card border border-outline-subtle sm:h-72 lg:h-full lg:min-h-[400px]"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={active.slug}
                  src={active.img}
                  alt={active.title}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, transform: "perspective(1200px) rotateY(-14deg) scale(1.06)" }}
                  animate={{ opacity: 1, transform: "perspective(1200px) rotateY(0deg) scale(1)" }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, transform: "perspective(1200px) rotateY(10deg) scale(0.96)" }}
                  transition={{ duration: 0.6, ease: EASE_OUT }}
                />
              </AnimatePresence>
            </TiltCard>
          </div>
          <div className="order-2 flex flex-col justify-between gap-gutter-xl p-card-pad md:p-gutter-xl lg:col-span-5 lg:order-1">
            <motion.div
              key={active.slug}
              className="flex flex-col gap-gutter-lg"
              initial={reducedMotion ? false : { opacity: 0, transform: "translateY(12px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-body text-body-sm text-ink-muted">{active.category}</span>
                <h3 className="text-balance font-display text-headline-md text-ink-primary">{active.title}</h3>
                <p className="font-body text-body-md text-pretty text-ink-secondary">{active.desc}</p>
              </div>
              <ul className="flex flex-col gap-gutter-md">
                {highlights.map((line) => (
                  <li key={line} className="flex items-start gap-gutter-md font-body text-body-md text-ink-secondary">
                    <MaterialIcon name="check_circle" className="mt-0.5 shrink-0 text-[20px] text-violet-accent" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <div className="flex flex-col gap-gutter-sm sm:flex-row">
              {active.slug && hasCaseStudyContent(active.caseStudy) && (
                <PillButton as={Link} to={`/projects/case-study/${active.slug}`} className="flex-1">
                  View case study
                </PillButton>
              )}
              {hasLiveSite(active) && (
                <a
                  href={active.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-gutter-xs rounded-full border border-outline-subtle px-gutter-xl py-3.5 font-body text-label-pill uppercase text-ink-primary hover:border-violet-accent"
                >
                  Visit live site
                  <MaterialIcon name="open_in_new" className="text-[16px]" />
                </a>
              )}
            </div>
          </div>
        </Reveal3D>

        <div className="text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-gutter-xs font-body text-body-md text-ink-primary transition-colors hover:text-violet-accent"
          >
            View all work
            <MaterialIcon name="arrow_forward" className="text-[18px]" />
          </Link>
        </div>
      </SiteContainer>
    </section>
  );
}
