import { useState } from "react";
import Hero from "../Components/Sections/Projects/Hero";
import ProjectShowcase from "../Components/Sections/Projects/ProjectShowcase";

const Projects = () => {
  const [filter, setFilter] = useState("all");
  return (
    <div>
      <Hero />
      <ProjectShowcase active={filter} onFilter={setFilter} />
    </div>
  );
};

export default Projects;
