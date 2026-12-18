/**
 * Writes route-specific index.html copies under dist/ so crawlers that do not
 * execute JS still see correct title, description, canonical, and Open Graph tags.
 * The SPA bundle is unchanged — design and content are not modified.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "..", "dist");
const siteUrl = (process.env.VITE_SITE_URL || "https://bluepeakstudio.in").replace(/\/$/, "");

const ROUTES = [
  {
    path: "/",
    file: "index.html",
    title: "BluePeak Studio — Websites & Custom Software Development",
    description:
      "BluePeak Studio designs and builds high-performance websites, admin panels, CRMs, booking apps, and custom business software. Based in India, serving growing companies worldwide.",
  },
  {
    path: "/services",
    file: path.join("services", "index.html"),
    title: "Web Development & Custom Software Services | BluePeak Studio",
    description:
      "Website design, custom admin panels, CRMs, booking systems, and business dashboards — end-to-end development from BluePeak Studio.",
  },
  {
    path: "/projects",
    file: path.join("projects", "index.html"),
    title: "Our Work — Web & Software Projects | BluePeak Studio",
    description:
      "Explore websites and custom software built by BluePeak Studio — from marketing sites to admin panels and business tools.",
  },
  {
    path: "/about-us",
    file: path.join("about-us", "index.html"),
    title: "About BluePeak Studio | BluePeak Studio",
    description:
      "Meet BluePeak Studio — a team focused on building fast, reliable websites and custom software that helps businesses grow.",
  },
  {
    path: "/contact",
    file: path.join("contact", "index.html"),
    title: "Contact Us — Start Your Project | BluePeak Studio",
    description:
      "Get in touch with BluePeak Studio for websites, admin panels, CRMs, and custom software. We respond within 24 hours.",
  },
  {
    path: "/blogs",
    file: path.join("blogs", "index.html"),
    title: "Blog — Insights on Web & Software | BluePeak Studio",
    description:
      "Practical guides on websites, custom software, SEO, and growing your business with technology — from BluePeak Studio.",
  },
  {
    path: "/privacy-policy",
    file: path.join("privacy-policy", "index.html"),
    title: "Privacy Policy | BluePeak Studio",
    description: "How BluePeak Studio collects, uses, and protects your personal information.",
  },
];

const CASE_STUDIES = [
  {
    slug: "client-management-system",
    title: "Client Management System — Case Study | BluePeak Studio",
    description:
      "We built an internal CRM tailored for a growing creative agency managing dozens of clients, freelancers, and concurrent projects.",
  },
  {
    slug: "inventory-management-system",
    title: "Inventory Management System — Case Study | BluePeak Studio",
    description:
      "A multi-location inventory platform for a retail business operating several stores and a central warehouse.",
  },
  {
    slug: "foxnut-manufacturing-erp",
    title: "Foxnut Manufacturing ERP — Case Study | BluePeak Studio",
    description:
      "A full manufacturing ERP for a foxnut (makhana) processing business — from procurement through production, sales, and finance.",
  },
  {
    slug: "chikoo-constructions",
    title: "Chikoo Constructions — Case Study | BluePeak Studio",
    description:
      "A marketing and lead-generation website for a construction firm with project galleries and conversion-focused enquiry flows.",
  },
  {
    slug: "mr-corrugators",
    title: "MR Corrugators — Case Study | BluePeak Studio",
    description:
      "A product and company website for a corrugators packaging manufacturer built for B2B buyers.",
  },
  {
    slug: "boho-batua",
    title: "Boho Batua — Case Study | BluePeak Studio",
    description:
      "An e-commerce storefront for Boho Batua — handcrafted luxury ethnic bags and purses on Shopify.",
  },
];

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function replaceMeta(html, { title, description, canonical }) {
  let next = html;
  next = next.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttr(title)}</title>`);
  next = next.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(description)}" />`
  );
  next = next.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`
  );
  next = next.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(title)}" />`
  );
  next = next.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(description)}" />`
  );
  next = next.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`
  );
  next = next.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`
  );
  next = next.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`
  );
  return next;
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

for (const route of ROUTES) {
  const canonical = `${siteUrl}${route.path === "/" ? "/" : route.path}`;
  const html = replaceMeta(template, {
    title: route.title,
    description: route.description,
    canonical,
  });
  writeHtml(route.file, html);
}

for (const study of CASE_STUDIES) {
  const routePath = `/projects/case-study/${study.slug}`;
  const html = replaceMeta(template, {
    title: study.title,
    description: study.description,
    canonical: `${siteUrl}${routePath}`,
  });
  writeHtml(path.join("projects", "case-study", study.slug, "index.html"), html);
}
