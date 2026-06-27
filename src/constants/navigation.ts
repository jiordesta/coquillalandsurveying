import type { NavLink } from "../types/services";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const SURVEY_TYPE_LABELS: Record<string, string> = {
  boundary: "Boundary Survey",
  topographic: "Topographic Survey",
  construction: "Construction Staking",
  "drone-mapping": "Drone Mapping",
  consultation: "General Consultation",
};
