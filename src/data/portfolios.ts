import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const portfolios = {
  general: {
    title: profile.focus,
    summary: "CAD, fabrication, PCB layout and embedded firmware",
    resume: profile.resumePath,
    projects: [],
    teams: [],
    skills: [],
    experience: "Manufacturing, student-built vehicles, research, and teaching."
  },
  mechanical: {
    title: "Mechanical Engineering",
    summary: "Fixture design, fabrication, FEA and wind tunnel testing",
    resume: "/resume/david-liu-mechanical.pdf",
    projects: ["formula-sae-chassis-jig", "autonomous-underwater-vehicle", "aerodynamic-nose-cones", "glidelounge-sofa-bed", "apollyon-i-rocketry"],
    teams: ["MRP Solutions", "Mudd Automotive Club: Hybrids", "Mudd Amateur Rocketry Club"],
    skills: ["Mechanical Engineering", "CAD and Simulation", "Aerospace and Defense"],
    experience: "I designed machine guards for a production floor and built vehicle hardware with student teams."
  },
  electrical: {
    title: "Electrical Engineering",
    summary: "PCB layout, analog circuits and embedded firmware",
    resume: "/resume/david-liu-electrical.pdf",
    projects: ["pocket-rhythm", "m-pulse", "pcb-business-card", "autonomous-underwater-vehicle"],
    teams: ["MRP Solutions", "MuddSub / Harvey Mudd RoboSub Team"],
    skills: ["Electronics", "Programming", "Robotics"],
    experience: "I used motor current to detect obstructions in a powered cover and worked on PCB routing for an underwater robot."
  },
  robotics: {
    title: "Robotics Engineering",
    summary: "Sensor integration, feedback control and mechatronics",
    resume: "/resume/david-liu-robotics.pdf",
    projects: ["autonomous-underwater-vehicle", "formula-sae-chassis-jig", "pocket-rhythm", "glidelounge-sofa-bed"],
    teams: ["MuddSub / Harvey Mudd RoboSub Team", "MRP Solutions", "Mudd Automotive Club: Hybrids", "Project Think"],
    skills: ["Robotics", "Electronics", "Programming"],
    experience: "I built mechanisms for underwater robotics and programmed actuator controls for manufacturing equipment."
  }
};

export type PortfolioKey = keyof typeof portfolios;

// Promote selected items without dropping new projects or reintroducing hidden ones.
export function prioritize<T>(items: T[], order: readonly string[], key: (item: T) => string) {
  const ranks = new Map(order.map((id, index) => [id, index]));
  const rank = (item: T) => ranks.get(key(item)) ?? order.length;
  return [...items].sort((a, b) => rank(a) - rank(b));
}

export function portfolioMetadata(key: Exclude<PortfolioKey, "general">): Metadata {
  const { title: focus, summary } = portfolios[key];
  const title = `${profile.name} | ${focus}`;
  const description = `${profile.headline}. ${summary}.`;
  const url = `/${key}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website" },
    twitter: { card: "summary_large_image", title, description }
  };
}
