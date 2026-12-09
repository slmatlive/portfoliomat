import { FaJava } from "react-icons/fa6";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiN8N,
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
  { name: "Java", category: "Linguagens", icon: FaJava, color: "#f89820" },
  { name: "Git", category: "Ferramentas", icon: SiGit, color: "#f05032" },
  { name: "Figma", category: "Ferramentas", icon: SiFigma, color: "#a259ff" },
  { name: "n8n", category: "Ferramentas", icon: SiN8N, color: "#ea4b71" },
];

export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  path: string;
  technologies: string[];
};

export const portfolioProject: PortfolioProject = {
  title: "Portfólio Pessoal",
  category: "Projeto acadêmico · UX/UI",
  description: "Protótipo criado no Figma para apresentar minha trajetória e evolução na área de tecnologia.",
  image: "/images/home.png",
  imageAlt: "Prévia do protótipo do portfólio pessoal",
  path: "/projetos/portfolio-pessoal",
  technologies: ["Figma", "UX/UI", "Prototipação"],
};

export const projectTools = ["Figma", "UX/UI", "Prototipação", "Design responsivo"];

export const projectStory = [
  { title: "O desafio", text: "Criar um espaço simples para apresentar minha trajetória, meus estudos e projetos de tecnologia." },
  { title: "A proposta", text: "Organizar o conteúdo com uma linguagem visual editorial, navegação direta e atenção à leitura em diferentes telas." },
  { title: "O que aprendi", text: "O projeto me ajudou a praticar hierarquia visual, organização de conteúdo e prototipação de interfaces." },
];

export const projectGallery = [
  { src: "/images/home.png", alt: "Tela inicial do protótipo do portfólio pessoal" },
  { src: "/images/projetos.png", alt: "Seção de projetos do protótipo" },
  { src: "/images/sobre-mim.jpeg", alt: "Seção sobre mim do protótipo" },
  { src: "/images/processo.jpeg", alt: "Seção sobre o processo de desenvolvimento" },
  { src: "/images/contato.jpeg", alt: "Seção de contato do protótipo" },
];
