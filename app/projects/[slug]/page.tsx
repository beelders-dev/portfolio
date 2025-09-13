
import React, { useEffect } from "react";
import { projects } from "@/data/projects";

const Project = ({ params }: { params: { slug: string } }) => {

const project = projects.find((p) => p.slug === params.slug);



  if (!project) return <p>Not Found</p>;

  return <div>{project.slug}</div>;
};

export default Project;
