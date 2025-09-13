import React from "react";
import { projects } from "@/data/projects";

const ProjectsPage = () => {
  return (
    <div>
      {projects.map((item, index) => (
        <>
          <p>{item.title}</p>
          <p>{item.description}</p>
          <p>{item.tech}</p>
        </>
      ))}
    </div>
  );
};

export default ProjectsPage;
