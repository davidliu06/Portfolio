import { projects } from "@/data/projects";
import { electricalProjects } from "@/data/electrical";

export const projectDisciplines = ["Mechanical", "Electrical", "Robotics", "Aerospace"] as const;
export type ProjectDiscipline = (typeof projectDisciplines)[number];

export type ProjectOverview = {
  id: string;
  href: string;
  title: string;
  summary: string;
  outcome: string;
  image?: string;
  imageAlt?: string;
  disciplines: readonly ProjectDiscipline[];
  technologies: readonly string[];
};

// Editorial order highlights different kinds of engineering, rather than dates.
const highlights: { id: string; disciplines: ProjectDiscipline[]; outcome: string; summary: string }[] = [
  { id: "formula-sae-chassis-jig", disciplines: ["Mechanical"], outcome: "Independently designed and fabricated", summary: "Built the team's chassis assembly jig using Onshape and FeatureScript, with numbered supports and tube-locating cutouts." },
  { id: "pocket-rhythm", disciplines: ["Electrical"], outcome: "Working standalone musical instrument", summary: "Designed a two-layer carrier PCB and FreeRTOS firmware for drum sequencing, polyphonic chords, and I2S audio." },
  { id: "autonomous-underwater-vehicle", disciplines: ["Robotics", "Electrical"], outcome: "4 sensors integrated. Ocean-tested to 2 m.", summary: "Integrated analog sensing, MATLAB calibration, and pressure-feedback depth control for environmental monitoring." },
  { id: "pcb-business-card", disciplines: ["Electrical"], outcome: "Designed and tested a passive NFC card", summary: "Combined a printed hexagonal antenna, NFC circuitry, and custom copper artwork in a contact-sharing PCB." },
  { id: "apollyon-i-rocketry", disciplines: ["Aerospace", "Mechanical"], outcome: "11,423 ft competition flight", summary: "Contributed propulsion and structures work to Apollyon I, from simulation and hardware integration to launch." },
  { id: "m-pulse", disciplines: ["Electrical"], outcome: "16-band audio visualization on 256 LEDs", summary: "Integrated Bluetooth playback, real-time FFT processing, and adaptive LED animations on an ESP32 speaker." },
  { id: "glidelounge-sofa-bed", disciplines: ["Mechanical"], outcome: "Full-scale prototype installed in a van", summary: "Led mechanism design, compared support configurations with FEA, and fabricated a client-ready convertible sofa-bed." },
  { id: "aerodynamic-nose-cones", disciplines: ["Aerospace", "Mechanical"], outcome: "3 geometries compared in CFD and a tunnel", summary: "Built COMSOL models and compared drag trends against physical wind-tunnel measurements." },
];

export const projectIndex: ProjectOverview[] = highlights.flatMap(highlight => {
  const mechanical = projects.find(project => project.slug === highlight.id);
  const electrical = electricalProjects.find(project => project.id === highlight.id);
  const project = mechanical ?? electrical;
  if (!project) return []; // Respect projects hidden by visibility flags.
  return [{
    ...highlight,
    href: mechanical ? `/projects/${highlight.id}` : `/electrical/${highlight.id}`,
    title: project.shortTitle,
    image: project.image,
    imageAlt: project.imageAlt,
    technologies: project.technologies,
  }];
});
