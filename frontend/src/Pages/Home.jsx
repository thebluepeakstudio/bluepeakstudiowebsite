import { useEffect } from "react";
import Hero from "../Components/Sections/Home/Hero";
import ScrollBanner from "../Components/Sections/Home/ScrollBanner";
import Capabilities from "../Components/Sections/Home/Capabilities";
import ServicesShowcase from "../Components/Sections/Home/ServicesShowcase";
import SelectedWork from "../Components/Sections/Home/SelectedWork";
import Testimonials from "../Components/Sections/Home/Testimonials";
import HomeFaq from "../Components/Sections/Home/HomeFaq";

const Home = () => {
  if (typeof document !== "undefined") {
    document.documentElement.classList.add("hero-boot");
  }

  useEffect(() => {
    window.scrollTo(0, 0);
    const release = window.setTimeout(() => {
      document.documentElement.classList.remove("hero-boot");
    }, 1100);
    return () => {
      window.clearTimeout(release);
      document.documentElement.classList.remove("hero-boot");
    };
  }, []);

  return (
    <div>
      <Hero />
      <ScrollBanner />
      <Capabilities />
      <ServicesShowcase />
      <SelectedWork />
      <Testimonials />
      <HomeFaq />
    </div>
  );
};

export default Home;
