import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { hasLiveSite, projects } from "../../../data/projects";
import { hasCaseStudyContent } from "../../../types/website";
import { usePrefersReducedMotion } from "../../../hooks/usePrefersReducedMotion";
import { Reveal3D, TiltCard } from "../../public/Depth";
import { MaterialIcon, PillButton, SiteContainer } from "../../public/SiteShell";
import { PROJECT_GROUPS, projectsInGroup } from "./groups";

const HEADER_HEIGHT = 80;

function liveDomain(link) {
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return link;
  }
}

function BrowserFrame({ project, index }) {
  const live = hasLiveSite(project);
  return (
    <TiltCard
      max={6}
      lift={1.02}
      className="group overflow-hidden rounded-[20px] border border-outline-subtle bg-obsidian-card shadow-[0_40px_80px_-40px_rgba(29,43,140,0.5)]"
    >
      <div className="flex items-center gap-gutter-sm border-b border-outline-subtle bg-obsidian-elevated px-4 py-3">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span className="mx-auto flex min-w-0 max-w-[75%] items-center gap-1.5 rounded-full bg-obsidian-card px-3 py-1 font-mono text-[11px] text-ink-muted ring-1 ring-outline-subtle">
          <MaterialIcon name={live ? "lock" : "shield_lock"} className="shrink-0 text-[13px]" />
          <span className="truncate">{live ? liveDomain(project.link) : "Private client build"}</span>
        </span>
        <span className="w-[42px] shrink-0" aria-hidden="true" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-obsidian-elevated">
        <img
          src={project.img}
          alt={`${project.title} screenshot`}
          loading={index > 0 ? "lazy" : undefined}
          className="h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
        />
      </div>
    </TiltCard>
  );
}

function ProjectRow({ project, index }) {
  const reversed = index % 2 === 1;
  const highlights = (project.highlights || project.caseStudy?.highlights || []).slice(0, 3);
  const showCaseStudy = Boolean(project.slug && hasCaseStudyContent(project.caseStudy));
  const live = hasLiveSite(project);

  return (
    <Reveal3D as="article" className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12 lg:gap-16">
      <div className={`relative isolate order-2 lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 -z-10"
          style={{ background: `radial-gradient(55% 55% at 50% 50%, ${project.color}38 0%, transparent 70%)` }}
        />
        <BrowserFrame project={project} index={index} />
      </div>

      <div className={`order-1 flex flex-col gap-gutter-lg lg:col-span-5 ${reversed ? "lg:order-1" : "lg:order-2"}`}>
        <div className="flex items-center gap-gutter-md">
          <span className="project-index font-display text-[64px] leading-none tabular-nums md:text-[88px]" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-px flex-1 bg-outline-subtle" aria-hidden="true" />
          <span className="inline-flex shrink-0 items-center gap-gutter-xs rounded-full border border-outline-subtle bg-obsidian-card px-gutter-md py-1 font-mono text-mono-xs uppercase text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.color }} aria-hidden="true" />
            {project.category}
          </span>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h2 className="text-balance font-display text-[32px] leading-tight tracking-tight text-ink-primary md:text-[40px]">
            {project.title}
          </h2>
          <p className="font-body text-body-md text-pretty text-ink-secondary md:text-body-lg">{project.desc}</p>
        </div>

        {highlights.length > 0 && (
          <ul className="flex flex-col gap-gutter-sm">
            {highlights.map((line) => (
              <li key={line} className="flex items-start gap-gutter-sm font-body text-body-md text-ink-secondary">
                <MaterialIcon name="check_circle" className="mt-0.5 shrink-0 text-[20px] text-violet-accent" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}

        <ul className="flex flex-wrap gap-gutter-xs" aria-label="Tech stack">
          {project.tags?.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-outline-subtle bg-obsidian-card px-gutter-sm py-1 font-mono text-[11px] uppercase tracking-wide text-ink-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-gutter-sm pt-gutter-xs sm:flex-row">
          {showCaseStudy && (
            <PillButton as={Link} to={`/projects/case-study/${project.slug}`} className="gap-gutter-xs">
              Read case study
              <MaterialIcon name="arrow_forward" className="text-[18px]" />
            </PillButton>
          )}
          {live && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="press-scale inline-flex items-center justify-center gap-gutter-xs rounded-full border border-outline-subtle bg-obsidian-card px-gutter-xl py-3.5 font-body text-label-pill uppercase text-ink-primary transition-colors hover:border-violet-accent hover:text-violet-accent"
            >
              Visit live site
              <MaterialIcon name="open_in_new" className="text-[16px]" />
            </a>
          )}
        </div>
      </div>
    </Reveal3D>
  );
}

export default function ProjectShowcase({ active, onFilter }) {
  const sectionRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const visible = projectsInGroup(active);

  const handleFilter = (id) => {
    onFilter(id);
    const top = sectionRef.current?.getBoundingClientRect().top ?? 0;
    if (top < HEADER_HEIGHT) {
      window.scrollTo({ top: window.scrollY + top - HEADER_HEIGHT, behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section ref={sectionRef} aria-label="Projects">
      <div className="sticky top-20 z-30 border-b border-outline-subtle bg-obsidian">
        <SiteContainer className="flex items-center justify-between gap-gutter-md py-3">
          <div
            role="group"
            aria-label="Filter projects"
            className="no-scrollbar flex gap-0.5 overflow-x-auto rounded-full sm:gap-1 border border-outline-subtle bg-obsidian-card p-1"
          >
            {PROJECT_GROUPS.map((group) => {
              const selected = active === group.id;
              const count = projectsInGroup(group.id).length;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleFilter(group.id)}
                  className={`press-scale relative flex shrink-0 items-center gap-gutter-xs rounded-full px-2.5 py-2 font-body text-[13px] font-medium transition-colors sm:px-gutter-md sm:text-body-sm ${
                    selected ? "text-pill-ink" : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-pill-surface"
                      transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative">{group.label}</span>
                  <span
                    className={`relative hidden rounded-full px-1.5 font-mono sm:inline text-[10px] tabular-nums ${
                      selected ? "bg-white/20 text-pill-ink" : "bg-obsidian-elevated text-ink-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="hidden shrink-0 font-mono text-mono-xs uppercase text-ink-muted md:block">
            Showing {visible.length} of {projects.length}
          </span>
        </SiteContainer>
      </div>

      <SiteContainer className="flex flex-col gap-section-md py-section-md md:gap-section-lg md:py-section-lg">
        {visible.map((project, i) => (
          <ProjectRow key={`${active}-${project.slug || project.title}`} project={project} index={i} />
        ))}
      </SiteContainer>
    </section>
  );
}
