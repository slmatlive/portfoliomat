import type { IconType } from "react-icons";
import {
  SiCss,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";

export type SkillCategory = "Front-end" | "Linguagens" | "Ferramentas";

export type Skill = {
  name: string;
  category: SkillCategory;
  icon: IconType;
  color: string;
};

export const skillCategories: Array<"Todas" | SkillCategory> = [
  "Todas",
  "Front-end",
  "Linguagens",
  "Ferramentas",
];

export const skills: Skill[] = [
  { name: "React", category: "Front-end", icon: SiReact, color: "#61dafb" },
  { name: "JavaScript", category: "Linguagens", icon: SiJavascript, color: "#f7df1e" },
  { name: "HTML5", category: "Front-end", icon: SiHtml5, color: "#e34f26" },
  { name: "CSS3", category: "Front-end", icon: SiCss, color: "#1572b6" },
  { name: "Tailwind CSS", category: "Front-end", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Python", category: "Linguagens", icon: SiPython, color: "#ffd343" },
  { name: "Git", category: "Ferramentas", icon: SiGit, color: "#f05032" },
  { name: "Figma", category: "Ferramentas", icon: SiFigma, color: "#a259ff" },
];
