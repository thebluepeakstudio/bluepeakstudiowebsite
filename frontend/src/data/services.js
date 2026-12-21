/** Home + Services page — five offerings matching the design system. */
export const studioServices = [
  {
    id: "01",
    title: "Web Platforms",
    tagline: "High-Performance Engineering",
    shortTitle: "Web Platforms",
    desc: "High-converting marketing sites and headless CMS builds tuned for speed.",
    features: ["React / Next.js", "Scalable Architecture", "Clean Code"],
    accent: "#378ADD",
    icon: "language",
    iconBg: "#EC4899",
    image: "/images/services-page/web-platforms.webp",
    stack: "NEXT.JS · ASTRO · TAILWIND",
  },
  {
    id: "02",
    title: "Custom Software",
    tagline: "Built Around Your Workflow",
    shortTitle: "Custom Software",
    desc: "Multi-tenant SaaS backends, client portals, and internal ops tools.",
    features: ["Admin Panels", "CRM & Leads", "API Integrations"],
    accent: "#5DCAA5",
    icon: "code",
    iconBg: "#65A30D",
    image: "/images/services-page/custom-software.webp",
    stack: "REACT · NODE.JS · POSTGRES",
  },
  {
    id: "03",
    title: "AI Automations",
    tagline: "Workflows That Scale",
    shortTitle: "AI Automations",
    desc: "Deterministic LLM extraction, RAG search, and audited workflows.",
    features: ["Document Extraction", "RAG Search", "Audited Pipelines"],
    accent: "#8B5CF6",
    icon: "neurology",
    iconBg: "#8B5CF6",
    image: "/images/services-page/ai-automations.webp",
    stack: "PYTHON · RAG · WORKFLOWS",
  },
  {
    id: "04",
    title: "UI/UX & Systems",
    tagline: "Human-Centric Design",
    shortTitle: "UI/UX & Systems",
    desc: "Editorial design systems and component libraries built to scale.",
    features: ["Visual Strategy", "User Experience", "Design Systems"],
    accent: "#fbbf24",
    icon: "design_services",
    iconBg: "#0284C7",
    image: "/images/services-page/uiux-systems.webp",
    stack: "FIGMA · DESIGN SYSTEMS",
  },
  {
    id: "05",
    title: "E-Commerce",
    tagline: "Scalable Digital Commerce",
    shortTitle: "E-Commerce",
    desc: "Modern storefronts and checkout flows that convert and scale with inventory.",
    features: ["Storefront Design", "Shopify / Custom", "Revenue Growth"],
    accent: "#EF9F27",
    icon: "shopping_cart",
    iconBg: "#D97706",
    image: "/images/services-page/ecommerce.webp",
    stack: "SHOPIFY · REACT · PAYMENTS",
  },
];

/** Home blue section cards — photo backgrounds with live text overlay. */
export const homeServiceShowcase = studioServices.map((service) => ({
  id: service.id,
  shortTitle: service.shortTitle,
  title: service.title,
  desc: service.desc,
  image: `/images/services/${
    service.id === "01"
      ? "web-platforms"
      : service.id === "02"
        ? "custom-software"
        : service.id === "03"
          ? "ai-automations"
          : service.id === "04"
            ? "uiux-systems"
            : "ecommerce"
  }.webp`,
  icon: service.icon,
  iconBg: service.iconBg,
  tagline: service.tagline,
  features: service.features,
  stack: service.stack,
}));

export const capabilityPillars = [
  {
    num: "01",
    label: "WEB PLATFORMS",
    title: "High-converting sites built for speed.",
    desc: "Marketing sites, headless CMS builds, and interactive product launches engineered for strong Lighthouse performance.",
    stack: "NEXT.JS · REACT · TAILWIND",
  },
  {
    num: "02",
    label: "CUSTOM SOFTWARE",
    title: "Full-stack systems that scale cleanly.",
    desc: "Bespoke client portals, multi-tenant backends, and internal operational tools replacing brittle spreadsheets.",
    stack: "REACT · NODE.JS · POSTGRES",
  },
  {
    num: "03",
    label: "BUSINESS SYSTEMS",
    title: "Workflows that eliminate manual ops.",
    desc: "CRMs, ERP modules, booking systems, and integrations with auditability and clean handoff to your team.",
    stack: "EXPRESS · MONGODB · APIS",
  },
];

export const connectSystems = [
  {
    num: "01",
    title: "Web",
    desc: "Make the product fast and unmistakable.",
    icon: "language",
    iconBg: "#F97316",
  },
  {
    num: "02",
    title: "Software",
    desc: "Give teams tools built to scale cleanly.",
    icon: "code",
    iconBg: "#8B5CF6",
  },
  {
    num: "03",
    title: "AI",
    desc: "Turn manual workflows into automation.",
    icon: "neurology",
    iconBg: "#0EA5E9",
  },
  {
    num: "04",
    title: "Design",
    desc: "Create clarity across every screen.",
    icon: "design_services",
    iconBg: "#65A30D",
  },
  {
    num: "05",
    title: "Commerce",
    desc: "Connect storefronts to fulfillment and growth.",
    icon: "shopping_cart",
    iconBg: "#EC4899",
  },
];
