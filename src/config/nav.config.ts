import { Compass, Briefcase, Layers, Cpu, Send, LucideIcon } from "lucide-react";

export interface NavItem {
  index: string;
  name: string;
  editorialLabel: string;
  href: string;
  mobileLabel: string;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  {
    index: "01",
    name: "Overview",
    editorialLabel: "Overview",
    href: "#main",
    mobileLabel: "Overview",
    icon: Compass,
  },
  {
    index: "02",
    name: "Experience",
    editorialLabel: "Experience",
    href: "#experience",
    mobileLabel: "Career",
    icon: Briefcase,
  },
  {
    index: "03",
    name: "Selected Work",
    editorialLabel: "Selected Work",
    href: "#projects",
    mobileLabel: "Work",
    icon: Layers,
  },
  {
    index: "04",
    name: "Stack & Tools",
    editorialLabel: "Stack & Tools",
    href: "#arsenal",
    mobileLabel: "Stack",
    icon: Cpu,
  },
  {
    index: "05",
    name: "Contact",
    editorialLabel: "Contact",
    href: "#contact",
    mobileLabel: "Contact",
    icon: Send,
  },
];
