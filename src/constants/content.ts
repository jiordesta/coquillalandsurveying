import {
  Award,
  Clock,
  Drone,
  Users,
} from "lucide-react";
import type { ServiceItem, TrustIndicator } from "../types/services";

export const SERVICES: ServiceItem[] = [
  {
    id: "boundary",
    title: "Boundary Survey",
    description: "Precise property line determination for legal and development needs.",
    price: "From $850",
    image: "/images/service-boundary.jpg",
  },
  {
    id: "topographic",
    title: "Topographic Mapping",
    description: "Detailed elevation and terrain data for engineering and planning.",
    price: "From $1,200",
    image: "/images/service-topographic.jpg",
  },
  {
    id: "drone",
    title: "Drone Mapping",
    description: "Aerial photogrammetry for large parcels and rapid data collection.",
    price: "From $950",
    image: "/images/service-drone.jpg",
  },
];

export const TRUST_INDICATORS: TrustIndicator[] = [
  {
    id: "licensed",
    icon: Award,
    title: "Licensed & Certified",
    description: "Fully licensed professional surveyors with state board credentials.",
  },
  {
    id: "turnaround",
    icon: Clock,
    title: "Rapid Turnaround",
    description: "Most surveys completed within 5–7 business days of field work.",
  },
  {
    id: "drone",
    icon: Drone,
    title: "Advanced Drone Tech",
    description: "RTK-enabled drones and GNSS receivers for centimeter-level accuracy.",
  },
  {
    id: "community",
    icon: Users,
    title: "Community Trusted",
    description: "Serving local landowners, developers, and municipalities for 15+ years.",
  },
];

export const HERO_TRUST_ITEMS = [
  { label: "Licensed pros", icon: "award" },
  { label: "Fast turnaround", icon: "clock" },
  { label: "Local & trusted", icon: "heart" },
] as const;
