import { Link } from "react-router-dom";
import { projects, hasLiveSite } from "../../../data/projects";
import { hasCaseStudyContent } from "../../../types/website";
import { MaterialIcon, SiteContainer } from "../../public/SiteShell";

export default function WebProjectSection({ active = "All" }) {
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="py-section-md md:py-section-lg">
      <SiteContainer>
        <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
          {visible.map((p) => {
            const showCaseStudy = hasCaseStudyContent(p.caseStudy) && p.slug;
            const hasDemo = hasLiveSite(p);
            return (
              <article
                key={p.slug || p.title}
                className="proj-card group overflow-hidden rounded-card border border-outline-subtle bg-obsidian-card"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={p.img} alt={p.title} className="proj-img h-full w-full object-cover" />
                  <div className="absolute top-gutter-md left-gutter-md rounded-full bg-obsidian-card/90 px-gutter-md py-1 font-mono text-mono-xs text-ink-secondary">
                    {p.category}
                  </div>
                </div>
                <div className="flex flex-col gap-gutter-md p-card-pad">
                  <h2 className="font-display text-headline-md text-ink-primary">{p.title}</h2>
                  <p className="font-body text-body-md text-pretty text-ink-secondary">{p.desc}</p>
                  <div className="flex flex-wrap gap-gutter-xs">
                    {p.tags?.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-outline-subtle px-gutter-sm py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm">
                    {showCaseStudy && (
                      <Link
                        to={`/projects/case-study/${p.slug}`}
                        className="inline-flex items-center gap-1 font-body text-body-sm font-medium text-violet-accent hover:underline"
                      >
                        Case study
                        <MaterialIcon name="arrow_forward" className="text-[16px]" />
                      </Link>
                    )}
                    {hasDemo && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-body text-body-sm text-ink-secondary hover:text-violet-accent"
                      >
                        Live site
                        <MaterialIcon name="open_in_new" className="text-[16px]" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </SiteContainer>
    </section>
  );
}