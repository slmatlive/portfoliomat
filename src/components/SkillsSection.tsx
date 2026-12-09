import { useState } from "react";
import { skillCategories, skills, type SkillCategory } from "../data/portfolio";

function SkillCard({ skill }: { skill: (typeof skills)[number] }) {
  const Icon = skill.icon;

  return (
    <li className="list-none rounded-xl border border-white/10 bg-white/[.03] p-4 transition hover:-translate-y-1 hover:border-violet-400/50">
      <Icon aria-hidden="true" className="mb-5 text-2xl" style={{ color: skill.color }} />
      <p className="font-medium text-zinc-100">{skill.name}</p>
      <p className="mt-1 text-xs text-zinc-500">{skill.category}</p>
    </li>
  );
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<"Todas" | SkillCategory>("Todas");
  const visibleSkills = activeCategory === "Todas"
    ? skills
    : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="tecnologias" className="border-y border-white/10 bg-[#111114] px-6 py-20 md:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-violet-300">Tecnologias</p>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">O que estou aprendendo</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400">Linguagens e ferramentas que estudo e uso nos meus projetos.</p>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filtrar tecnologias">
            {skillCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-3 py-2 text-xs transition ${activeCategory === category ? "border-violet-400 bg-violet-400/15 text-violet-200" : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 p-0 sm:grid-cols-3 md:grid-cols-5">
          {visibleSkills.map((skill) => <SkillCard key={skill.name} skill={skill} />)}
        </ul>
      </div>
    </section>
  );
}
