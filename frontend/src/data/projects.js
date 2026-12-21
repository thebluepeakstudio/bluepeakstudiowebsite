export const projects = [
  {
    slug: "client-management-system",
    title: "Client Management System",
    category: "Custom Software",
    desc: "A centralized workspace designed to track clients, projects, deliverables, payment statuses, and freelancers in one unified dashboard.",
    tags: ["React", "Node.js", "PostgreSQL", "Express.js"],
    color: "#EF9F27",
    img: "https://ik.imagekit.io/bluepeakstudio/BluePeak%20Studio/crm%20blue%20peak%20studio?updatedAt=1783882218230",
    link: "",
    size: "large",
    caseStudy: {
      overview:
        "We built an internal CRM tailored for a growing creative agency managing dozens of clients, freelancers, and concurrent projects. The system replaces scattered spreadsheets and messaging threads with a single source of truth for operations.",
      problem:
        "The team tracked clients across Google Sheets, WhatsApp, and email — leading to missed follow-ups, unclear payment statuses, and no visibility into freelancer workload. Project managers spent hours each week reconciling data instead of delivering work.",
      solution:
        "We designed a role-based dashboard with client profiles, project timelines, deliverable tracking, and automated payment reminders. Freelancer assignments, invoice status, and project health are visible at a glance. PostgreSQL enforces data integrity while Redis caches frequently accessed reports for fast load times.",
      highlights: [
        "Unified client, project, and freelancer records",
        "Real-time payment and deliverable status tracking",
        "Role-based access for admins, PMs, and freelancers",
        "Automated reminders for overdue payments and milestones",
      ],
    },
  },
  {
    slug: "inventory-management-system",
    title: "Inventory Management System",
    category: "Custom Software",
    desc: "A centralized system designed to track inventory, stock and transfers, between stores and warehouses.",
    tags: ["React", "Node.js", "PostgreSQL", "Express.js"],
    color: "#EF9F27",
    img: "https://ik.imagekit.io/bluepeakstudio/BluePeak%20Studio/Screenshot%202026-07-26%20230724.png",
    link: "",
    size: "large",
    caseStudy: {
      overview:
        "A multi-location inventory platform for a retail business operating several stores and a central warehouse. Staff can log stock movements, transfer items between locations, and get low-stock alerts without calling the warehouse.",
      problem:
        "Inventory was tracked manually at each store with no sync between locations. Stockouts and overstocking were common, transfers took days to reconcile, and managers had no real-time picture of what was available across the network.",
      solution:
        "We built a web app with location-aware stock levels, transfer workflows with approval steps, and audit logs for every movement. Store managers scan and update stock from any device; the central dashboard aggregates availability and flags items below reorder thresholds.",
      highlights: [
        "Live stock levels across stores and warehouses",
        "Guided transfer requests with approval flow",
        "Low-stock alerts and reorder suggestions",
        "Full audit trail for every inventory movement",
      ],
    },
  },
  {
    slug: "foxnut-manufacturing-erp",
    title: "Foxnut Manufacturing ERP",
    category: "Custom Software",
    desc: "An end-to-end manufacturing system that tracks raw foxnut procurement, final inventory production, sales, invoices, and automated financial balance sheets.",
    tags: ["React", "Node.js", "PostgreSQL", "Express.js", "Docker", "Redis"],
    color: "#5DCAA5",
    img: "https://ik.imagekit.io/bluepeakstudio/BluePeak%20Studio/Screenshot%202026-07-01%20153132.png?updatedAt=1782900128997",
    link: "",
    size: "large",
    caseStudy: {
      overview:
        "A full manufacturing ERP for a foxnut (makhana) processing business — from raw material procurement through production, sales, invoicing, and automated balance sheet generation.",
      problem:
        "The business ran on paper ledgers and disconnected Excel files. Raw material costs, production yields, sales, and finances were tracked separately, making it impossible to know true margins or generate accurate reports at month-end.",
      solution:
        "We delivered an integrated ERP covering procurement, batch production tracking, inventory, sales orders, GST invoicing, and auto-generated balance sheets. Docker containerizes the stack for reliable deployment; Redis speeds up reporting queries on large datasets.",
      highlights: [
        "End-to-end traceability from raw foxnut to finished goods",
        "Automated GST invoicing and financial statements",
        "Production batch tracking with yield analytics",
        "Containerized deployment for on-premise reliability",
      ],
    },
  },
  {
    slug: "chikoo-constructions",
    title: "Chikoo Constructions",
    category: "Real Estate",
    desc: "A high-performance corporate portal for a premier construction firm, featuring interactive project galleries and optimized lead generation flows.",
    tags: ["React", "Node.js", "MongoDB"],
    color: "#378ADD",
    img: "https://ik.imagekit.io/bluepeakstudio/BluePeak%20Studio/Screenshot%202026-04-24%20223201.png",
    link: "https://chikooconstructions.com/",
    size: "large",
    highlights: [
      "Interactive project galleries for under-construction and completed sites",
      "Optimized lead capture for high-intent visitors",
      "Fast, mobile-first experience for on-site browsing",
    ],
  },
  {
    title: "WanderLust",
    category: "Web App",
    desc: "Premium Property Listing and Booking Website.",
    tags: ["JavaScript", "Express.js", "REST APIs", "Node.js", "MySQL"],
    color: "#D85A30",
    img: "https://ik.imagekit.io/bluepeakstudio/BluePeak%20Studio/Screenshot%202026-03-11%20221731.png?updatedAt=1774033525183",
    link: "https://wanderlust-1k0r.onrender.com/listings",
    size: "large",
  },
  {
    title: "Tvastih Studio",
    category: "E-Commerce",
    desc: "Online store for handcrafted wooden furniture and home décor — root tables, chairs, driftwood mirrors, planters, and custom designs.",
    tags: ["Wix"],
    color: "#5DCAA5",
    img: "https://ik.imagekit.io/bluepeakstudio/BluePeak%20Studio/Screenshot%202026-03-11%20221051.png?updatedAt=1774033525219",
    link: "https://agarwalyash2703.wixsite.com/tvastih",
    size: "small",
  },
  {
    slug: "mr-corrugators",
    title: "MR Corrugators",
    category: "Manufacturing",
    desc: "Packaging manufacturers of high-quality packaging solutions.",
    tags: ["JavaScript", "React.js", "Express.js", "REST APIs", "Node.js", "MySQL"],
    color: "#EF9F27",
    img: "https://ik.imagekit.io/bluepeakstudio/BluePeak%20Studio/Screenshot%202026-04-24%20222727.png",
    link: "https://mrcorrugators.com/",
    size: "small",
    highlights: [
      "Clear packaging capability storytelling for B2B buyers",
      "Fast React front-end with enquiry-ready CTAs",
      "Production-ready stack with Node APIs",
    ],
  },
  {
    slug: "boho-batua",
    title: "Boho Batua",
    category: "E-Commerce",
    desc: "Handcrafted luxury ethnic bags and purses — a Shopify storefront built for conversion and brand storytelling.",
    tags: ["Shopify", "E-Commerce", "Liquid"],
    color: "#B8860B",
    img: "/images/projects/boho-batua.webp",
    link: "https://bohobatua.in/",
    size: "large",
    highlights: [
      "Shopify storefront for handcrafted bags and purses",
      "Brand-led product storytelling and collection pages",
      "Mobile-first checkout experience for fashion shoppers",
    ],
  },
];

export const filters = [
  "All",
  "Custom Software",
  "Web App",
  "E-Commerce",
  "Real Estate",
  "Landing Page",
  "Manufacturing",
];

export function hasLiveSite(project) {
  return Boolean(project?.link && project.link !== "#");
}

export function getCaseStudyBySlug(slug) {
  return projects.find((p) => p.slug === slug && p.caseStudy) ?? null;
}

export function getEmbedUrl(url) {
  if (!url || url === "#") return null;
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]+)/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return null;
}
