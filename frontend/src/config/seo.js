import { FAQ_ITEMS } from "../data/faq.js";
import { studioServices } from "../data/services.js";
import { projects } from "../data/projects.js";
import { INSTAGRAM_URL, LINKEDIN_URL } from "./contact.js";

// Also imported by scripts/inject-route-meta.mjs under Node, where import.meta.env is undefined.
const ENV_SITE_URL = import.meta.env?.VITE_SITE_URL ?? globalThis.process?.env?.VITE_SITE_URL;

export const SITE_URL = (ENV_SITE_URL || "https://bluepeakstudio.in").replace(/\/$/, "");

export const SITE_NAME = "BluePeak Studio";

export const DEFAULT_DESCRIPTION =
  "BluePeak Studio builds high-performance websites, custom software and AI automations — admin panels, CRMs, ERP systems and business dashboards for growing companies.";

export const DEFAULT_OG_IMAGE =
  "https://ik.imagekit.io/bluepeakstudio/BluePeak%20Studio/BPS.png?updatedAt=1773667763921";

export const DEFAULT_OG_IMAGE_WIDTH = 500;
export const DEFAULT_OG_IMAGE_HEIGHT = 500;
export const DEFAULT_OG_IMAGE_ALT = "BluePeak Studio logo";

export const ORGANIZATION = {
  name: SITE_NAME,
  url: SITE_URL,
  logo: DEFAULT_OG_IMAGE,
  email: "thebluepeakstudio@gmail.com",
  phone: "+91-6294804277",
  foundingDate: "2026",
  sameAs: [INSTAGRAM_URL, LINKEDIN_URL],
};

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Slugs with published case studies — keep in sync with sitemap. */
export const CASE_STUDY_SLUGS = projects.filter((p) => p.slug && p.caseStudy).map((p) => p.slug);

export const ROUTE_SEO = {
  "/": {
    title: "BluePeak Studio — Website Development, Custom Software & AI Automation",
    description:
      "BluePeak Studio designs and builds high-performance websites, custom software, CRMs, ERP systems and AI automations for growing businesses. Remote studio based in India.",
    keywords:
      "website development, custom software development, AI automation, CRM development, ERP development, admin panel, BluePeak Studio, India",
    noSuffix: true,
    breadcrumbs: [{ name: "Home", path: "/" }],
    schemas: ["faq"],
  },
  "/services": {
    title: "Services — Websites, Custom Software & AI Automation",
    description:
      "Web platforms, custom software, AI automations, UI/UX design systems and e-commerce — end-to-end design and development services from BluePeak Studio.",
    keywords:
      "website development services, custom software development, AI automation services, UI/UX design, e-commerce development, admin panel, CRM",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    schemas: ["services"],
  },
  "/projects": {
    title: "Our Work — Websites, ERP & Custom Software Projects",
    description:
      "Projects shipped by BluePeak Studio — a foxnut manufacturing ERP, client and inventory management systems, and websites for Chikoo Constructions, MR Corrugators and Boho Batua.",
    keywords: "web design portfolio, custom software projects, ERP case study, CRM case study, BluePeak Studio work",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
    ],
    schemas: ["projects"],
  },
  "/about-us": {
    title: "About Us — Remote Web & Software Studio",
    description:
      "BluePeak Studio is a remote product studio, founded in 2026, building web platforms, custom software and business systems with direct access to principal engineers.",
    keywords: "about BluePeak Studio, web development team, custom software company India, remote software studio",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about-us" },
    ],
    schemas: ["about"],
  },
  "/contact": {
    title: "Contact Us — Start Your Project",
    description:
      "Contact BluePeak Studio about websites, custom software, CRMs and AI automation. Call +91 62948 04277 or email us — we respond within one business day.",
    keywords: "contact BluePeak Studio, hire web developer, custom software quote, AI automation agency",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
    schemas: ["contact"],
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: "How BluePeak Studio collects, uses, and protects your personal information.",
    keywords: "privacy policy, BluePeak Studio",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ],
  },
  "/testimonial": {
    title: "Share Your Experience",
    description: "Submit a testimonial about your experience working with BluePeak Studio.",
    noindex: true,
  },
};

export function getSeoForPath(pathname) {
  return ROUTE_SEO[pathname] || null;
}

export function buildPageTitle(title, noSuffix) {
  if (!title) return `${SITE_NAME} — Websites & Custom Software`;
  if (noSuffix) return title;
  return `${title} | ${SITE_NAME}`;
}

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function buildBreadcrumbs(items) {
  return items.map((item, index) => ({
    name: item.name,
    path: item.path,
    position: index + 1,
  }));
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: ORGANIZATION.name,
    url: ORGANIZATION.url,
    description: DEFAULT_DESCRIPTION,
    foundingDate: ORGANIZATION.foundingDate,
    logo: {
      "@type": "ImageObject",
      url: ORGANIZATION.logo,
      width: DEFAULT_OG_IMAGE_WIDTH,
      height: DEFAULT_OG_IMAGE_HEIGHT,
    },
    image: DEFAULT_OG_IMAGE,
    email: ORGANIZATION.email,
    telephone: ORGANIZATION.phone,
    sameAs: ORGANIZATION.sameAs,
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: ORGANIZATION.phone,
        contactType: "customer service",
        email: ORGANIZATION.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    knowsAbout: [
      "Website development",
      "Custom software development",
      "AI automation",
      "Admin panels",
      "CRM systems",
      "ERP systems",
      "E-commerce",
      "UI/UX design",
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "en-IN",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function buildProfessionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#service`,
    name: SITE_NAME,
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
    description: DEFAULT_DESCRIPTION,
    telephone: ORGANIZATION.phone,
    email: ORGANIZATION.email,
    priceRange: "$$",
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    sameAs: ORGANIZATION.sameAs,
    parentOrganization: { "@id": ORGANIZATION_ID },
  };
}

export function buildGlobalSchemas() {
  return [buildOrganizationSchema(), buildWebsiteSchema(), buildProfessionalServiceSchema()];
}

export function buildBreadcrumbSchema(breadcrumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((item) => ({
      "@type": "ListItem",
      position: item.position,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildWebPageSchema({ title, description, url }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name: title,
    description,
    url,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function buildServicesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "BluePeak Studio Services",
    description: ROUTE_SEO["/services"].description,
    numberOfItems: studioServices.length,
    itemListElement: studioServices.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        description: service.desc,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        url: `${SITE_URL}/services`,
      },
    })),
  };
}

export function buildProjectsSchema() {
  const withCaseStudies = projects.filter((p) => p.slug && p.caseStudy);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "BluePeak Studio Projects",
    description: ROUTE_SEO["/projects"].description,
    numberOfItems: withCaseStudies.length,
    itemListElement: withCaseStudies.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: project.desc,
        url: `${SITE_URL}/projects/case-study/${project.slug}`,
        image: project.img,
        creator: { "@id": ORGANIZATION_ID },
      },
    })),
  };
}

export function buildAboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About BluePeak Studio",
    description: ROUTE_SEO["/about-us"].description,
    url: `${SITE_URL}/about-us`,
    mainEntity: { "@id": ORGANIZATION_ID },
  };
}

export function buildContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact BluePeak Studio",
    description: ROUTE_SEO["/contact"].description,
    url: `${SITE_URL}/contact`,
    mainEntity: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      email: ORGANIZATION.email,
      telephone: ORGANIZATION.phone,
      url: SITE_URL,
    },
  };
}

export function buildCaseStudySchema(project) {
  const url = `${SITE_URL}/projects/case-study/${project.slug}`;
  const description = project.caseStudy?.overview || project.desc;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.title} — Case Study`,
    description,
    image: project.img,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@id": ORGANIZATION_ID, "@type": "Organization", name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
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
    keywords: (project.tags || []).join(", "),
  };
}

export function buildRouteSchemas(schemaKeys = []) {
  const schemas = [];
  for (const key of schemaKeys) {
    if (key === "faq") schemas.push(buildFaqSchema());
    if (key === "services") schemas.push(buildServicesSchema());
    if (key === "projects") schemas.push(buildProjectsSchema());
    if (key === "about") schemas.push(buildAboutPageSchema());
    if (key === "contact") schemas.push(buildContactPageSchema());
  }
  return schemas;
}
