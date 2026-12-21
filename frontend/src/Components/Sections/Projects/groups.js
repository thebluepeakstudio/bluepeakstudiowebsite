import { projects } from "../../../data/projects";

export const PROJECT_GROUPS = [
  { id: "all", label: "All work", categories: null },
  { id: "software", label: "Software", categories: ["Custom Software"] },
  { id: "websites", label: "Websites", categories: ["Web App", "Real Estate", "Manufacturing", "Landing Page"] },
  { id: "ecommerce", label: "E‑Commerce", categories: ["E-Commerce"] },
];

export function projectsInGroup(groupId) {
  const group = PROJECT_GROUPS.find((g) => g.id === groupId);
  if (!group?.categories) return projects;
  return projects.filter((p) => group.categories.includes(p.category));
}
