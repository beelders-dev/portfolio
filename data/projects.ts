export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    slug: "monkey-boo",
    title: "Monkey Boo",
    description: "A fun jungle-themed web game.",
    image: "/images/monkey-boo.png",
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    slug: "project-havoc",
    title: "Project: HAVOC",
    description: "A 2D space shooter game",
    image: "/images/shopify-clone.png",
    tech: ["Next.js", "PostgreSQL", "Tailwind"],
  },
];