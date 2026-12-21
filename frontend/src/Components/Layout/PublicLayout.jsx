import { lazy, Suspense } from "react";
import Header from "./Header";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ScrollTop from "../UI/ScrollTop";
import Footer from "./Footer";
import FloatingContactButtons from "./FloatingContactButtons";
import SiteCtaBanner from "../public/SiteCtaBanner";
import GlobalSeo from "../SEO/GlobalSeo";
import SeoRouteHandler from "../SEO/SeoRouteHandler";
import Home from "../../Pages/Home";

const Projects = lazy(() => import("../../Pages/Projects"));
const Services = lazy(() => import("../../Pages/Services"));
const About = lazy(() => import("../../Pages/About"));
const Contact = lazy(() => import("../../Pages/Contact"));
const PrivacyPolicy = lazy(() => import("../../Pages/PrivacyPolicy"));
const TestimonialForm = lazy(() => import("../../Pages/TestimonialForm"));
const CaseStudy = lazy(() => import("../../Pages/CaseStudy"));
const NotFound = lazy(() => import("../../Pages/NotFound"));

const PageLoader = () => (
  <div className="hero-glow min-h-[calc(100dvh-5rem)] bg-obsidian" aria-hidden="true" />
);

export default function PublicLayout() {
  const { pathname } = useLocation();
  const showCta = pathname !== "/contact";

  return (
    <div className="public-site flex min-h-dvh flex-col overflow-x-clip bg-obsidian font-body text-ink-primary antialiased">
      <GlobalSeo />
      <SeoRouteHandler />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#FFFFFF",
            color: "#141726",
            border: "1px solid #E2DFD7",
          },
        }}
      />
      <ScrollTop />
      <Header />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/case-study/:slug" element={<CaseStudy />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/testimonial" element={<TestimonialForm />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        {showCta ? <SiteCtaBanner /> : null}
      </main>
      <Footer />
      <FloatingContactButtons />
    </div>
  );
}
