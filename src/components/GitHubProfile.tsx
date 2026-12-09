import { useEffect, useState } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

const githubUser = "slmatlive";
const profileUrl = "https://github.com/" + githubUser;

type ProfileState =
  | { status: "loading" }
  | { status: "ready"; publicRepos: number }
  | { status: "error" };

function readRepoCount(payload: unknown): number {
  if (typeof payload !== "object" || payload === null || !("public_repos" in payload)) {
    throw new Error("Resposta do GitHub sem contagem de repositórios");
  }
  const count = payload.public_repos;
  if (typeof count !== "number" || !Number.isInteger(count) || count < 0) {
    throw new Error("Contagem de repositórios inválida");
  }
  return count;
}

export default function GitHubProfile() {
  const [profile, setProfile] = useState<ProfileState>({ status: "loading" });
  const [requestCount, setRequestCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProfile() {
      try {
        const response = await fetch("https://api.github.com/users/" + githubUser, {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
        });
        if (!response.ok) throw new Error("Falha ao consultar o GitHub");

        const publicRepos = readRepoCount(await response.json());
        if (!controller.signal.aborted) {
          setProfile({ status: "ready", publicRepos });
        }
      } catch {
        if (!controller.signal.aborted) setProfile({ status: "error" });
      }
    }

    void loadProfile();
    return () => controller.abort();
  }, [requestCount]);

  function retry() {
    setProfile({ status: "loading" });
    setRequestCount((count) => count + 1);
  }

  return (
    <aside className="mt-8 rounded-xl border border-white/10 bg-white/[.03] p-5" aria-label="Meu GitHub">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="flex items-center gap-2 text-base font-semibold text-white">
          <FiGithub aria-hidden="true" /> Meu GitHub
        </h3>
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm text-violet-300 no-underline hover:text-violet-200"
        >
          Ver perfil <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <div className="mt-2 text-sm text-zinc-400" role="status">
        {profile.status === "loading" && <p>Carregando dados do GitHub…</p>}
        {profile.status === "ready" && (
          <p>
            <strong className="text-zinc-100">{profile.publicRepos}</strong>{" "}
            {profile.publicRepos === 1 ? "repositório público" : "repositórios públicos"}
          </p>
        )}
        {profile.status === "error" && <p>Não foi possível carregar os dados agora.</p>}
      </div>
      {profile.status === "error" && (
        <button type="button" onClick={retry} className="mt-2 text-sm text-violet-300 underline">
          Tentar novamente
        </button>
      )}
    </aside>
  );
}
