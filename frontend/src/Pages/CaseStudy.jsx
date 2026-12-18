import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ExternalLink, Play } from "lucide-react";
import PageMeta from "../Components/SEO/PageMeta";
import PageContent from "../Components/Layout/PageContent";
import { buildBreadcrumbs, SITE_NAME, ORGANIZATION } from "../config/seo";
import { getCaseStudyBySlug, getEmbedUrl } from "../data/projects";
import "../Components/CaseStudy/case-study.css";

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const { caseStudy } = project;
  const embedUrl = getEmbedUrl(project.link);
  const hasDemo = project.link && project.link !== "#";
  const tags = project.tags || [];
  const breadcrumbs = buildBreadcrumbs([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/case-study/${project.slug}` },
  ]);

  return (
    <>
      <PageMeta
        title={`${project.title} — Case Study`}
        description={caseStudy.overview || project.desc}
        path={`/projects/case-study/${project.slug}`}
        image={project.img}
        imageAlt={`${project.title} — BluePeak Studio case study`}
        keywords={`${project.title}, custom software case study, BluePeak Studio, ${tags.join(", ")}`}
        breadcrumbs={breadcrumbs}
        extraSchemas={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: project.title,
            description: caseStudy.overview || project.desc,
            image: project.img,
            author: { "@type": "Organization", name: SITE_NAME },
            publisher: {
              "@type": "Organization",
              name: SITE_NAME,
              logo: {
                "@type": "ImageObject",
                url: ORGANIZATION.logo,
              },
            },
            about: {
              "@type": "Thing",
              name: project.category,
            },
            keywords: tags.join(", "),
          },
        ]}
      />

      <PageContent className="case-study-page page-top">
        <Link to="/projects" className="case-study-back">
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        <header className="case-study-hero">
          <div className="case-study-meta">
            <span className="case-study-category">{project.category}</span>
            <span className="case-study-accent" style={{ backgroundColor: project.color }} />
          </div>
          <h1 className="case-study-title">{project.title}</h1>
          <div className="case-study-tags">
            {tags.map((tag) => (
              <span key={tag} className="case-study-tag">
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="case-study-cover">
          <img src={project.img} alt={project.title} />
        </div>

        <div className="case-study-grid">
          <div className="case-study-main">
            {caseStudy.overview && (
              <section className="case-study-section">
                <h2 className="case-study-section-title">Overview</h2>
                <p className="case-study-section-body">{caseStudy.overview}</p>
              </section>
            )}

            {caseStudy.problem && (
              <section className="case-study-section">
                <h2 className="case-study-section-title">The Problem</h2>
                <p className="case-study-section-body">{caseStudy.problem}</p>
              </section>
            )}

            {caseStudy.solution && (
              <section className="case-study-section">
                <h2 className="case-study-section-title">How We Solved It</h2>
                <p className="case-study-section-body">{caseStudy.solution}</p>
              </section>
            )}

            {caseStudy.highlights?.length > 0 && (
              <section className="case-study-section">
                <h2 className="case-study-section-title">Key Outcomes</h2>
                <ul className="case-study-highlights">
                  {caseStudy.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {hasDemo && embedUrl && (
              <section className="case-study-section case-study-video">
                <h2 className="case-study-section-title">Demo Video</h2>
                <div className="case-study-video-frame">
                  <iframe
                    src={embedUrl}
                    title={`${project.title} demo`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </section>
            )}
          </div>

          <aside className="case-study-sidebar">
            <div className="case-study-sidebar-inner">
              {hasDemo && (
                <div className="case-study-widget">
                  <p className="case-study-widget-title">Product Demo</p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="case-study-demo-btn"
                  >
                    <Play size={16} />
                    Watch Demo Video
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}

              <div className="case-study-widget">
                <p className="case-study-widget-title">Tech Stack</p>
                <div className="case-study-tags">
                  {tags.map((tag) => (
                    <span key={tag} className="case-study-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        <section className="case-study-cta" aria-labelledby="case-study-cta-heading">
          <div className="case-study-cta-glow" aria-hidden="true" />
          <div className="case-study-cta-inner">
            <p className="case-study-cta-eyebrow">Next step</p>
            <h2 id="case-study-cta-heading" className="case-study-cta-title">
              Need custom software built for your business?
            </h2>
            <p className="case-study-cta-desc">
              Tell us what you&apos;re building — we&apos;ll reply with a clear plan, timeline, and
              quote.
            </p>
            <Link to="/contact" className="case-study-cta-link">
              Start a project
              <ArrowLeft size={18} className="rotate-180" aria-hidden />
            </Link>
          </div>
        </section>
      </PageContent>
    </>
  );
}
