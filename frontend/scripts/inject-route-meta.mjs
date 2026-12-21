/**
 * Writes route-specific index.html copies under dist/ so crawlers that do not
 * execute JS (many AI/answer-engine bots) still see the correct head tags,
 * JSON-LD, and a <noscript> text version of the page content.
 * The SPA bundle is unchanged — visitors with JS never see the <noscript> block,
 * and main.jsx removes the data-rh tags before Helmet renders the live ones.
 * Also writes dist/llms.txt from the same data files.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_WIDTH,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_ALT,
  ORGANIZATION,
  ROUTE_SEO,
  absoluteUrl,
  buildPageTitle,
  buildBreadcrumbs,
  buildGlobalSchemas,
  buildBreadcrumbSchema,
  buildWebPageSchema,
  buildRouteSchemas,
  buildCaseStudySchema,
} from "../src/config/seo.js";
import { FAQ_ITEMS } from "../src/data/faq.js";
import { studioServices, connectSystems } from "../src/data/services.js";
import { projects } from "../src/data/projects.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "..", "dist");

const FEATURED_SLUGS = ["foxnut-manufacturing-erp", "chikoo-constructions", "mr-corrugators", "boho-batua"];
const CONTACT_PHONE_DISPLAY = "+91 62948 04277";
const TEL_URL = "tel:+916294804277";

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function jsonLd(schema) {
  return `<script type="application/ld+json" data-rh="true">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`;
}

function hasLiveSite(project) {
  return Boolean(project?.link && project.link !== "#");
}

function buildHead({ title, description, keywords, url, image, imageAlt, type = "website", schemas }) {
  const ogImage = image || DEFAULT_OG_IMAGE;
  const ogAlt = imageAlt || DEFAULT_OG_IMAGE_ALT;
  const robots = "index, follow, max-image-preview:large";
  const tags = [
    `<title data-rh="true">${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" data-rh="true" />`,
    keywords ? `<meta name="keywords" content="${esc(keywords)}" data-rh="true" />` : "",
    `<meta name="robots" content="${robots}" data-rh="true" />`,
    `<meta name="googlebot" content="${robots}" data-rh="true" />`,
    `<link rel="canonical" href="${esc(url)}" data-rh="true" />`,
    `<meta property="og:locale" content="en_IN" data-rh="true" />`,
    `<meta property="og:title" content="${esc(title)}" data-rh="true" />`,
    `<meta property="og:description" content="${esc(description)}" data-rh="true" />`,
    `<meta property="og:url" content="${esc(url)}" data-rh="true" />`,
    `<meta property="og:type" content="${type}" data-rh="true" />`,
    `<meta property="og:image" content="${esc(ogImage)}" data-rh="true" />`,
    `<meta property="og:image:secure_url" content="${esc(ogImage)}" data-rh="true" />`,
    image ? "" : `<meta property="og:image:width" content="${DEFAULT_OG_IMAGE_WIDTH}" data-rh="true" />`,
    image ? "" : `<meta property="og:image:height" content="${DEFAULT_OG_IMAGE_HEIGHT}" data-rh="true" />`,
    `<meta property="og:image:alt" content="${esc(ogAlt)}" data-rh="true" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" data-rh="true" />`,
    `<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}" data-rh="true" />`,
    `<meta name="twitter:title" content="${esc(title)}" data-rh="true" />`,
    `<meta name="twitter:description" content="${esc(description)}" data-rh="true" />`,
    `<meta name="twitter:image" content="${esc(ogImage)}" data-rh="true" />`,
    `<meta name="twitter:image:alt" content="${esc(ogAlt)}" data-rh="true" />`,
    ...schemas.map(jsonLd),
  ];
  return tags.filter(Boolean).join("\n    ");
}

const siteNav = `<nav aria-label="Main"><ul>
  <li><a href="/">Home</a></li>
  <li><a href="/services">Services</a></li>
  <li><a href="/projects">Projects</a></li>
  <li><a href="/about-us">About Us</a></li>
  <li><a href="/contact">Contact</a></li>
</ul></nav>`;

const siteFooter = `<footer>
  <p><strong>${SITE_NAME}</strong> — websites, custom software, and business systems for teams that need clarity, speed, and ownership.</p>
  <p>Phone: <a href="${TEL_URL}">${CONTACT_PHONE_DISPLAY}</a> · Email: <a href="mailto:${ORGANIZATION.email}">${ORGANIZATION.email}</a></p>
  <p><a href="/privacy-policy">Privacy policy</a></p>
</footer>`;

function projectBlock(project, headingLevel = "h2") {
  const highlights = project.highlights || project.caseStudy?.highlights || [];
  const links = [];
  if (project.slug && project.caseStudy) {
    links.push(`<a href="/projects/case-study/${project.slug}">Read the ${esc(project.title)} case study</a>`);
  }
  if (hasLiveSite(project) && !project.caseStudy) {
    links.push(`<a href="${esc(project.link)}">Visit the ${esc(project.title)} live site</a>`);
  }
  return `<article>
  <${headingLevel}>${esc(project.title)}</${headingLevel}>
  <p>${esc(project.category)}${project.tags?.length ? ` · ${esc(project.tags.join(", "))}` : ""}</p>
  <p>${esc(project.desc)}</p>
  ${highlights.length ? `<ul>${highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
  ${links.length ? `<p>${links.join(" · ")}</p>` : ""}
</article>`;
}

const PAGE_CONTENT = {
  "/": () => {
    const featured = FEATURED_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);
    return `<header>
  <h1>We build digital systems — websites · custom software · business systems</h1>
  <p>${esc(ROUTE_SEO["/"].description)}</p>
</header>
<section>
  <h2>Everything your product needs</h2>
  <ul>${studioServices.map((s) => `<li><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></li>`).join("")}</ul>
  <p><a href="/services">View all services</a></p>
</section>
<section>
  <h2>Products we have shipped</h2>
  ${featured.map((p) => projectBlock(p, "h3")).join("\n")}
  <p><a href="/projects">View all work</a></p>
</section>
<section>
  <h2>Frequently asked questions</h2>
  ${FAQ_ITEMS.map((item) => `<h3>${esc(item.q)}</h3><p>${esc(item.a)}</p>`).join("\n  ")}
</section>`;
  },
  "/services": () => `<header>
  <h1>Our studio services</h1>
  <p>${esc(ROUTE_SEO["/services"].description)}</p>
</header>
${studioServices
  .map(
    (s) => `<section>
  <h2>${esc(s.title)}</h2>
  <p>${esc(s.tagline)}</p>
  <p>${esc(s.desc)}</p>
  <ul>${s.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
  <p>Stack: ${esc(s.stack)}</p>
</section>`
  )
  .join("\n")}
<p><a href="/contact">Start a project</a></p>`,
  "/projects": () => `<header>
  <h1>Systems in production</h1>
  <p>${esc(ROUTE_SEO["/projects"].description)}</p>
</header>
${projects.map((p) => projectBlock(p)).join("\n")}`,
  "/about-us": () => `<header>
  <h1>About BluePeak Studio</h1>
  <p>BluePeak Studio is a remote product studio building lasting web platforms, custom software, and business systems with direct access to principal engineers—no agency bloat.</p>
</header>
<section>
  <h2>Our story</h2>
  <ul><li>Founded: 2026</li><li>100% remote</li><li>5+ projects shipped</li></ul>
  <p>In 2026, we founded BluePeak Studio after watching ambitious teams stall behind slow agencies, brittle templates, and disconnected contractors. We knew product teams deserved senior engineering from day one.</p>
  <p>So we built the studio we wished existed: principal architects, product designers, and AI engineers working in one tight unit. We ship fast web platforms, custom software, and audited AI workflows with live staging every Friday.</p>
</section>
<section>
  <h2>How we connect</h2>
  <ul>${connectSystems.map((c) => `<li><strong>${esc(c.title)}</strong> — ${esc(c.desc)}</li>`).join("")}</ul>
</section>`,
  "/contact": () => `<header>
  <h1>Let's scope what you're building</h1>
  <p>Share your goals and timeline — we respond within one business day with next steps and a clear estimate range.</p>
</header>
<section>
  <h2>Contact details</h2>
  <p>Phone: <a href="${TEL_URL}">${CONTACT_PHONE_DISPLAY}</a></p>
  <p>Email: <a href="mailto:${ORGANIZATION.email}">${ORGANIZATION.email}</a></p>
</section>`,
  "/privacy-policy": () => `<header>
  <h1>Privacy Policy</h1>
  <p>${esc(ROUTE_SEO["/privacy-policy"].description)}</p>
</header>`,
};

function caseStudyContent(project) {
  const { caseStudy } = project;
  const sections = [
    ["Overview", caseStudy.overview],
    ["The Problem", caseStudy.problem],
    ["How We Solved It", caseStudy.solution],
  ].filter(([, body]) => body);
  return `<header>
  <h1>${esc(project.title)}</h1>
  <p>${esc(project.category)} · ${esc((project.tags || []).join(", "))}</p>
</header>
${sections.map(([heading, body]) => `<section><h2>${heading}</h2><p>${esc(body)}</p></section>`).join("\n")}
${caseStudy.highlights?.length ? `<section><h2>Key Outcomes</h2><ul>${caseStudy.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul></section>` : ""}
<p><a href="/projects">Back to projects</a> · <a href="/contact">Start a project</a></p>`;
}

function renderPage(template, { head, content }) {
  let html = template
    .replace(/\s*<title\b[^>]*>[^<]*<\/title>/i, "")
    .replace(/\s*<(meta|link)\b[^>]*\bdata-rh="true"[^>]*>/gi, "")
    .replace(/\s*<script type="application\/ld\+json" data-rh="true">[\s\S]*?<\/script>/gi, "");
  html = html.replace("</head>", `    ${head}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"></div>\n    <noscript>\n${siteNav}\n<main>\n${content}\n</main>\n${siteFooter}\n    </noscript>`
  );
  return html;
}

function writeHtml(relativeFile, html) {
  const outPath = path.join(distDir, relativeFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, "utf8");
  console.log(`[seo] Wrote ${relativeFile}`);
}

if (!fs.existsSync(distDir)) {
  console.warn("[seo] dist/ not found — run vite build first");
  process.exit(0);
}

const rootHtmlPath = path.join(distDir, "index.html");
if (!fs.existsSync(rootHtmlPath)) {
  console.warn("[seo] dist/index.html missing — skip meta injection");
  process.exit(0);
}

const template = fs.readFileSync(rootHtmlPath, "utf8");
const globalSchemas = buildGlobalSchemas();

for (const [routePath, seo] of Object.entries(ROUTE_SEO)) {
  if (seo.noindex || !PAGE_CONTENT[routePath]) continue;
  const url = absoluteUrl(routePath);
  const title = buildPageTitle(seo.title, seo.noSuffix);
  const description = seo.description || DEFAULT_DESCRIPTION;
  const schemas = [
    ...globalSchemas,
    ...(seo.breadcrumbs ? [buildBreadcrumbSchema(buildBreadcrumbs(seo.breadcrumbs))] : []),
    buildWebPageSchema({ title: seo.title, description, url }),
    ...buildRouteSchemas(seo.schemas),
  ];
  const html = renderPage(template, {
    head: buildHead({ title, description, keywords: seo.keywords, url, schemas }),
    content: PAGE_CONTENT[routePath](),
  });
  writeHtml(routePath === "/" ? "index.html" : path.join(routePath.slice(1), "index.html"), html);
}

for (const project of projects.filter((p) => p.slug && p.caseStudy)) {
  const routePath = `/projects/case-study/${project.slug}`;
  const url = absoluteUrl(routePath);
  const title = buildPageTitle(`${project.title} — Case Study`);
  const description = project.caseStudy.overview || project.desc;
  const breadcrumbs = buildBreadcrumbs([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: routePath },
  ]);
  const html = renderPage(template, {
    head: buildHead({
      title,
      description,
      keywords: `${project.title}, custom software case study, BluePeak Studio, ${(project.tags || []).join(", ")}`,
      url,
      image: project.img,
      imageAlt: `${project.title} — BluePeak Studio case study`,
      schemas: [
        ...globalSchemas,
        buildBreadcrumbSchema(breadcrumbs),
        buildWebPageSchema({ title: `${project.title} — Case Study`, description, url }),
        buildCaseStudySchema(project),
      ],
    }),
    content: caseStudyContent(project),
  });
  writeHtml(path.join("projects", "case-study", project.slug, "index.html"), html);
}

function buildLlmsTxt() {
  const caseStudies = projects.filter((p) => p.slug && p.caseStudy);
  const liveSites = projects.filter((p) => !p.caseStudy && hasLiveSite(p));
  const pageLinks = Object.entries(ROUTE_SEO)
    .filter(([routePath, seo]) => !seo.noindex && routePath !== "/privacy-policy")
    .map(([routePath, seo]) => `- [${seo.title}](${absoluteUrl(routePath)}): ${seo.description}`);
  return `# ${SITE_NAME}

> ${DEFAULT_DESCRIPTION}

${SITE_NAME} is a remote product studio, founded in 2026, building web platforms, custom software, and business systems with direct access to principal engineers. Contact: ${CONTACT_PHONE_DISPLAY} · ${ORGANIZATION.email} — we respond within one business day.

## Pages

${pageLinks.join("\n")}

## Services

${studioServices.map((s) => `- [${s.title}](${absoluteUrl("/services")}): ${s.desc} (${s.features.join(", ")})`).join("\n")}

## Case studies

${caseStudies.map((p) => `- [${p.title}](${absoluteUrl(`/projects/case-study/${p.slug}`)}): ${p.caseStudy.overview || p.desc}`).join("\n")}

## Client websites

${liveSites.map((p) => `- [${p.title}](${p.link}): ${p.category} — ${p.desc}`).join("\n")}

## FAQ

${FAQ_ITEMS.map((item) => `- ${item.q} ${item.a}`).join("\n")}

## Optional

- [Privacy Policy](${absoluteUrl("/privacy-policy")}): ${ROUTE_SEO["/privacy-policy"].description}
`;
}

fs.writeFileSync(path.join(distDir, "llms.txt"), buildLlmsTxt(), "utf8");
console.log("[seo] Wrote llms.txt");
