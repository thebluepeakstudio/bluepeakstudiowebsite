import { Helmet } from "react-helmet-async";
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  ORGANIZATION,
} from "../../config/seo";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: ORGANIZATION.name,
  url: ORGANIZATION.url,
  logo: {
    "@type": "ImageObject",
    url: ORGANIZATION.logo,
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
    "Web development",
    "Custom software development",
    "Admin panels",
    "CRM systems",
    "E-commerce",
    "UI/UX design",
    "AI automation",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  description: DEFAULT_DESCRIPTION,
  inLanguage: "en-IN",
  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/blogs?search={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const professionalServiceSchema = {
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
  parentOrganization: {
    "@id": `${SITE_URL}/#organization`,
  },
};

export default function GlobalSeo() {
  return (
    <Helmet>
      <link
        rel="alternate"
        type="application/rss+xml"
        title={`${SITE_NAME} Blog`}
        href={`${SITE_URL}/rss.xml`}
      />
      <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(professionalServiceSchema)}</script>
    </Helmet>
  );
}
