import { Link } from "react-router";
import SiteHeader from "../components/SiteHeader";

export default function NotFoundPage() {
  return <><SiteHeader /><main className="mx-auto min-h-[65vh] max-w-7xl px-6 py-24 md:px-12"><p className="font-mono text-[10px] uppercase tracking-[.18em] text-accent">404</p><h1 className="mt-4 font-display text-6xl">Página não encontrada.</h1><Link to="/" className="mt-8 inline-block font-mono text-xs underline underline-offset-4">Voltar ao início</Link></main></>;
}
