import type { SkillGroup } from "@/types/portfolio";

export const skills: SkillGroup[] = [
  {
    category: "Mechanical Engineering",
    icon: "Cog",
    skills: ["Mechanism design", "GD&T", "Materials selection", "Vehicle systems", "Design for assembly"],
    strength: 88
  },
  {
    category: "CAD and Simulation",
    icon: "DraftingCompass",
    skills: ["SolidWorks", "Onshape", "FeatureScript", "Engineering drawings", "FEA", "CFD", "COMSOL"],
    strength: 84
  },
  {
    category: "Robotics",
    icon: "Bot",
    skills: ["AUVs", "Sensor calibration", "Closed-loop control", "Actuators", "Raspberry Pi"],
    strength: 86
  },
  {
    category: "Programming",
    icon: "Code2",
    skills: ["Python", "MATLAB", "Embedded C++", "FreeRTOS", "Java", "LabVIEW", "Arduino IDE"],
    strength: 78
  },
  {
    category: "Electronics",
    icon: "CircuitBoard",
    skills: ["KiCad", "PCB layout", "Circuit design", "Signal conditioning", "Teensy 4.0", "ESP32", "Noise reduction"],
    strength: 76
  },
  {
    category: "Aerospace and Defense",
    icon: "Rocket",
    skills: ["Aerodynamics", "Wind tunnel testing", "Reliability", "Vehicle design", "Mission-focused systems"],
    strength: 80
  }
];
