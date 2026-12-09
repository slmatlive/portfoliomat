import { Link } from "react-router";
import type { PortfolioProject } from "../data/projects";

export default function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <Link to={"/projetos/" + project.slug} className="group block h-full overflow-hidden rounded-2xl border border-white/10 bg-[#151519] text-white no-underline transition hover:border-violet-400/40">
      <div className="overflow-hidden bg-[#1a1a20]">
        <img src={project.cover.src} alt={project.cover.alt} loading="lazy" className="aspect-[1.8] w-full object-cover object-top opacity-90 transition duration-500 group-hover:scale-[1.025] group-hover:opacity-100" />
      </div>
      <div className="flex items-start justify-between gap-4 p-5 md:p-7">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[.16em] text-violet-300">{project.category}</p>
          <h3 className="mt-3 text-2xl font-semibold">{project.title}</h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">{project.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2 p-0">
            {project.tags.map((tag) => (
              <li key={tag} className="list-none rounded-full bg-white/[.06] px-3 py-1 font-mono text-[10px] text-zinc-300">{tag}</li>
            ))}
          </ul>
        </div>
        <span aria-hidden="true" className="mt-1 text-xl text-violet-300 transition-transform group-hover:translate-x-1">↗</span>
      </div>
    </Link>
  );
}
