import { Link } from "react-router-dom";
import PageMeta from "../Components/SEO/PageMeta";
import { MaterialIcon, SiteContainer } from "../Components/public/SiteShell";
import "../Components/NotFound/not-found.css";

const CLOUDS = [
  { className: "nf-cloud nf-cloud-back", style: { top: "14%", left: "-6%", "--nf-scale": 1.1, "--nf-drift": "46s" } },
  { className: "nf-cloud nf-cloud-back", style: { top: "8%", right: "-4%", "--nf-scale": 0.9, "--nf-drift": "52s" } },
  { className: "nf-cloud nf-cloud-back", style: { top: "34%", left: "38%", "--nf-scale": 0.6, "--nf-drift": "60s" } },
  { className: "nf-cloud nf-cloud-front", style: { bottom: "18%", left: "-8%", "--nf-scale": 1.5, "--nf-drift": "38s" } },
  { className: "nf-cloud nf-cloud-front", style: { bottom: "14%", right: "-10%", "--nf-scale": 1.6, "--nf-drift": "42s" } },
  { className: "nf-cloud nf-cloud-front", style: { bottom: "4%", left: "30%", "--nf-scale": 1.8, "--nf-drift": "48s" } },
];

function LostBuddy() {
  return (
    <div className="nf-buddy" aria-hidden="true">
      <span className="nf-question">?</span>
      <div className="nf-buddy-float">
        <div className="nf-buddy-body">
          <span className="nf-brow nf-brow-left" />
          <span className="nf-brow nf-brow-right" />
          <span className="nf-eye nf-eye-left">
            <span className="nf-pupil" />
          </span>
          <span className="nf-eye nf-eye-right">
            <span className="nf-pupil" />
          </span>
          <span className="nf-mouth" />
          <span className="nf-hand" />
        </div>
        <span className="nf-foot nf-foot-left" />
        <span className="nf-foot nf-foot-right" />
      </div>
      <span className="nf-shadow" />
    </div>
  );
}

export default function NotFound() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The page you are looking for does not exist on BluePeak Studio."
        noindex
      />
      <section className="py-gutter-xl md:py-section-md">
        <SiteContainer>
          <div className="nf-sky relative isolate flex min-h-[600px] flex-col items-center justify-end overflow-hidden rounded-[28px] border border-outline-subtle px-gutter-md pb-gutter-xl pt-section-md text-center md:min-h-[680px] md:pb-section-md">
            {CLOUDS.map((cloud, i) => (
              <span key={i} className={cloud.className} style={cloud.style} aria-hidden="true" />
            ))}

            <div className="nf-digits relative z-10 select-none" aria-hidden="true">
              <span className="nf-digit">4</span>
              <span className="nf-digit nf-digit-zero">
                0
                <LostBuddy />
              </span>
              <span className="nf-digit">4</span>
            </div>

            <div className="relative z-20 mt-gutter-lg flex max-w-xl flex-col items-center gap-gutter-md">
              <p className="font-mono text-mono-xs uppercase text-violet-accent">Error 404</p>
              <h1 className="text-balance font-display text-display-lg-mobile text-ink-primary md:text-display-lg">
                Sorry, this page has not been found
              </h1>
              <p className="text-pretty font-body text-body-lg text-ink-secondary">
                But you have found the best team for{" "}
                <span className="font-semibold text-violet-accent">Website Development</span>,{" "}
                <span className="font-semibold text-violet-accent">Custom Software</span> and{" "}
                <span className="font-semibold text-violet-accent">AI Automation</span>.
              </p>
              <div className="mt-gutter-sm flex flex-col items-center gap-gutter-sm sm:flex-row">
                <Link
                  to="/"
                  className="inline-flex items-center gap-gutter-xs rounded-full border border-outline-subtle bg-obsidian-card px-gutter-lg py-3 font-body text-body-sm font-semibold text-ink-primary shadow-sm transition-colors duration-state-change hover:border-violet-accent"
                >
                  <MaterialIcon name="arrow_back" className="text-[18px]" />
                  Go to Home
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-gutter-xs rounded-full bg-pill-surface px-gutter-lg py-3 font-body text-body-sm font-semibold text-pill-ink transition-transform duration-state-change hover:scale-[1.02]"
                >
                  Start a project
                  <MaterialIcon name="arrow_forward" className="text-[18px]" />
                </Link>
              </div>
            </div>
          </div>
        </SiteContainer>
      </section>
    </>
  );
}
