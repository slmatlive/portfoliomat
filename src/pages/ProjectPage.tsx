import { Link, useParams } from "react-router";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { projects } from "../data/projects";
import NotFoundPage from "./NotFoundPage";

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <NotFoundPage />;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 pb-20 md:px-12">
        <Link to="/#projetos" className="mt-8 inline-block text-sm text-zinc-400 no-underline transition hover:text-violet-300">
          ← Voltar aos projetos
        </Link>

        <section className="py-12 md:py-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-[.18em] text-violet-300">{project.category}</p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-7xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400">{project.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2 p-0">
            {project.tags.map((tag) => (
              <li key={tag} className="list-none rounded-full border border-white/10 px-3 py-2 font-mono text-[10px] text-zinc-300">{tag}</li>
            ))}
          </ul>
        </section>

        <figure>
          <img src={project.cover.src} alt={project.cover.alt} className="w-full rounded-2xl border border-white/10 bg-[#17171b]" />
          {project.cover.caption && <figcaption className="mt-3 text-sm text-zinc-400">{project.cover.caption}</figcaption>}
        </figure>

        <section className="grid gap-8 border-b border-white/10 py-12 md:grid-cols-3" aria-label="Sobre o projeto">
          {project.story.map((item) => (
            <article key={item.title}>
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{item.text}</p>
            </article>
          ))}
        </section>

        {project.contribution && (
          <section className="border-b border-white/10 py-10">
            <h2 className="text-2xl font-semibold text-white">Minha contribuição</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-300">{project.contribution}</p>
            {project.outcome && <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-400">{project.outcome}</p>}
          </section>
        )}

        <section className="py-12">
          <h2 className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-zinc-400">Telas do protótipo</h2>
          <div className="grid items-start gap-5 md:grid-cols-2">
            {project.gallery.map((image) => (
              <figure key={image.src}>
                <img src={image.src} alt={image.alt} loading="lazy" className="w-full rounded-xl border border-white/10 bg-[#17171b]" />
                {image.caption && <figcaption className="mt-3 text-sm text-zinc-400">{image.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>

        <Link to="/#projetos" className="text-sm text-violet-300 underline underline-offset-4">← Voltar aos projetos</Link>
      </main>
      <SiteFooter />
    </>
  );
}
