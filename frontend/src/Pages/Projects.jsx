import { useState } from "react";
import Hero from "../Components/Sections/Projects/Hero";
import WebProjectSection from "../Components/Sections/Projects/WebProjectSection";

const Projects = () => {
  const [filter, setFilter] = useState("All");
  return (
    <div>
      <Hero active={filter} onFilter={setFilter} />
      <WebProjectSection active={filter} />
    </div>
  );
};

export default Projects;