import { FiArrowUpRight, FiGithub } from "react-icons/fi";

export default function SiteFooter() {
  return (
    <footer id="contato" className="border-t border-white/10 bg-[#0b0b0d] px-6 py-8 md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-sm text-zinc-500 sm:flex-row sm:items-center">
        <p>Mateus Henrique · Portfólio / 2026</p>
        <a href="https://github.com/slmatlive" target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-2 text-zinc-300 no-underline hover:text-violet-300">
          <FiGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
