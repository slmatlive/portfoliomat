import { FiArrowDown, FiArrowUpRight, FiGithub, FiMail } from "react-icons/fi";
import GitHubProfile from "../components/GitHubProfile";
import ProjectCard from "../components/ProjectCard";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import SkillsSection from "../components/SkillsSection";
import { portfolioProject } from "../data/portfolio";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section id="inicio" className="mx-auto flex min-h-[76vh] max-w-6xl flex-col justify-center px-6 py-20 md:min-h-[82vh] md:px-12">
          <p className="mb-6 flex items-center gap-2 font-mono text-xs text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-violet-400" /> Estudante de Engenharia da Computação
          </p>
          <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-8xl">
            Olá, eu sou <span className="text-violet-300">Mateus Henrique.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl">
            Desenvolvedor em formação criando experiências digitais simples, funcionais e bem construídas.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
            Estou construindo minha trajetória em desenvolvimento front-end, automação e design de interfaces. Gosto de unir lógica e criatividade para transformar ideias em soluções digitais.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projetos" className="inline-flex items-center gap-2 rounded-lg bg-violet-500 px-5 py-3 text-sm font-semibold text-white no-underline transition hover:bg-violet-400">
              Ver projeto <FiArrowDown aria-hidden="true" />
            </a>
            <a href="https://github.com/slmatlive" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-zinc-200 no-underline transition hover:border-white/40 hover:bg-white/5">
              <FiGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>

        <SkillsSection />

        <section id="projetos" className="mx-auto max-w-6xl px-6 py-20 md:px-12 md:py-24">
          <div className="mb-8">
            <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-violet-300">Projeto</p>
            <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">Um pouco do que estou criando</h2>
          </div>
          <ProjectCard project={portfolioProject} />
          <GitHubProfile />
        </section>

        <section id="sobre" className="border-t border-white/10 bg-[#111114] px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-[.2em] text-violet-300">Sobre mim</p>
              <h2 className="text-3xl font-semibold leading-tight text-white md:text-4xl">Aprendendo e construindo, um projeto por vez.</h2>
            </div>
            <div className="max-w-2xl text-sm leading-7 text-zinc-400">
              <p>Sou estudante de Engenharia da Computação e desenvolvedor em formação. Tenho interesse em desenvolvimento web, automação, design de interfaces e experiência do usuário.</p>
              <p className="mt-4">Neste portfólio compartilho o que venho aprendendo e construindo durante minha formação, sempre buscando criar soluções claras e funcionais.</p>
              <a href="mailto:matrlq08@hotmail.com" className="mt-6 inline-flex items-center gap-2 text-violet-300 no-underline hover:text-violet-200"><FiMail aria-hidden="true" /> Fale comigo <FiArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
