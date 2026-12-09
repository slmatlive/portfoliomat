import { Link } from "react-router";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0d0d10]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-12">
        <Link to="/" className="text-lg font-bold tracking-tight text-white no-underline" aria-label="Mateus Henrique, início">
          MH<span className="text-violet-300">.</span>
        </Link>
        <nav aria-label="Navegação principal" className="flex gap-5 text-sm text-zinc-400 md:gap-8">
          <Link className="no-underline transition hover:text-white" to="/#tecnologias">Tecnologias</Link>
          <Link className="no-underline transition hover:text-white" to="/#projetos">Projetos</Link>
          <Link className="no-underline transition hover:text-white" to="/#sobre">Sobre</Link>
        </nav>
      </div>
    </header>
  );
}
