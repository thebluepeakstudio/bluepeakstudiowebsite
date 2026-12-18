import { FAQ_ITEMS } from "../data/faq";
import { studioServices } from "../data/services";
import { projects } from "../data/projects";

export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://bluepeakstudio.in").replace(/\/$/, "");

export const SITE_NAME = "BluePeak Studio";

export const DEFAULT_DESCRIPTION =
  "BluePeak Studio builds high-performance websites and custom software — admin panels, CRMs, booking apps, and business dashboards for growing companies in India.";

export const DEFAULT_OG_IMAGE =
  "https://ik.imagekit.io/bluepeakstudio/BluePeak%20Studio/BPS.png?updatedAt=1773667763921";

export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 630;
export const DEFAULT_OG_IMAGE_ALT = "BluePeak Studio — websites and custom software development";

export const ORGANIZATION = {
  name: SITE_NAME,
  url: SITE_URL,
  logo: DEFAULT_OG_IMAGE,
  email: "thebluepeakstudio@gmail.com",
  phone: "+91-6294804277",
  sameAs: [
    "https://www.instagram.com/bluepeakstudio.in",
    "https://www.linkedin.com/company/bluepeak-studio",
  ],
};

/** Slugs with published case studies — keep in sync with sitemap. */
export const CASE_STUDY_SLUGS = projects.filter((p) => p.slug && p.caseStudy).map((p) => p.slug);

export const ROUTE_SEO = {
  "/": {
    title: "BluePeak Studio — Websites & Custom Software Development",
    description:
      "BluePeak Studio designs and builds high-performance websites, admin panels, CRMs, booking apps, and custom business software. Based in India, serving growing companies worldwide.",
    keywords:
      "web development, custom software, admin panel, CRM development, business website, BluePeak Studio, India",
    noSuffix: true,
    breadcrumbs: [{ name: "Home", path: "/" }],
    schemas: ["faq"],
  },
  "/services": {
    title: "Web Development & Custom Software Services",
    description:
      "Website design, custom admin panels, CRMs, booking systems, and business dashboards — end-to-end development from BluePeak Studio.",
    keywords:
      "web development services, custom software development, admin panel, CRM, booking app, business dashboard",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ],
    schemas: ["services"],
  },
  "/projects": {
    title: "Our Work — Web & Software Projects",
    description:
      "Explore websites and custom software built by BluePeak Studio — from marketing sites to admin panels and business tools.",
    keywords: "web design portfolio, software projects, BluePeak Studio work, case studies",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects" },
    ],
    schemas: ["projects"],
  },
  "/about-us": {
    title: "About BluePeak Studio",
    description:
      "Meet BluePeak Studio — a team focused on building fast, reliable websites and custom software that helps businesses grow.",
    keywords: "about BluePeak Studio, web development team, custom software company India",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about-us" },
    ],
  },
  "/contact": {
    title: "Contact Us — Start Your Project",
    description:
      "Get in touch with BluePeak Studio for websites, admin panels, CRMs, and custom software. We respond within 24 hours.",
    keywords: "contact BluePeak Studio, hire web developer, custom software quote",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
    schemas: ["contact"],
  },
  "/blogs": {
    title: "Blog — Insights on Web & Software",
    description:
      "Practical guides on websites, custom software, SEO, and growing your business with technology — from BluePeak Studio.",
    keywords: "web development blog, custom software tips, business technology, BluePeak Studio blog",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ],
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

export function buildBreadcrumbs(items) {
  return items.map((item, index) => ({
    name: item.name,
    path: item.path,
    position: index + 1,
  }));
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
        description: service.desc,
        provider: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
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
      },
    })),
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
      name: SITE_NAME,
      email: ORGANIZATION.email,
      telephone: ORGANIZATION.phone,
      url: SITE_URL,
    },
  };
}

export function buildRouteSchemas(schemaKeys = []) {
  const schemas = [];
  for (const key of schemaKeys) {
    if (key === "faq") schemas.push(buildFaqSchema());
    if (key === "services") schemas.push(buildServicesSchema());
    if (key === "projects") schemas.push(buildProjectsSchema());
    if (key === "contact") schemas.push(buildContactPageSchema());
  }
  return schemas;
}
