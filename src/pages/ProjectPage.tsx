import { Link } from "react-router";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { projectGallery, projectStory, projectTools } from "../data/portfolio";

export default function ProjectPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pb-20 md:px-12">
        <Link to="/#projetos" className="mt-8 inline-block text-sm text-zinc-400 no-underline transition hover:text-violet-300">← Voltar aos projetos</Link>
        <section className="pb-12 pt-12 md:pb-16 md:pt-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-[.18em] text-violet-300">Projeto acadêmico · UX/UI</p>
          <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">Portfólio Pessoal</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400">Protótipo desenvolvido no Figma para apresentar minha trajetória, habilidades e evolução na área de tecnologia.</p>
          <ul className="mt-6 flex flex-wrap gap-2 p-0">{projectTools.map((tool) => <li key={tool} className="list-none rounded-full border border-white/10 px-3 py-2 font-mono text-[10px] text-zinc-300">{tool}</li>)}</ul>
        </section>
        <img src={projectGallery[0].src} alt={projectGallery[0].alt} className="w-full rounded-2xl border border-white/10 bg-[#17171b] object-cover object-top" />
        <section className="grid gap-8 border-b border-white/10 py-12 md:grid-cols-3">
          {projectStory.map((item, index) => (
            <article key={item.title}>
              <p className="font-mono text-xs text-violet-300">0{index + 1}</p>
              <h2 className="mt-3 text-xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
            </article>
          ))}
        </section>
        <section className="py-12">
          <p className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-zinc-400">Telas do protótipo</p>
          <div className="grid gap-4 md:grid-cols-2">{projectGallery.slice(1).map((image) => <figure key={image.src} className="m-0 overflow-hidden rounded-xl border border-white/10 bg-[#17171b]"><img src={image.src} alt={image.alt} loading="lazy" className="w-full" /></figure>)}</div>
        </section>
        <Link to="/#projetos" className="text-sm text-violet-300 underline underline-offset-4">← Voltar aos projetos</Link>
      </main>
      <SiteFooter />
    </>
  );
}
