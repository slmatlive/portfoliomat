type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  cover: ProjectImage;
  gallery: ProjectImage[];
  tags: string[];
  story: { title: string; text: string }[];
  contribution?: string;
  outcome?: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: "evereste-port-control",
    title: "Evereste Port Control",
    category: "Projeto em equipe · Equipe do Desafio",
    description: "Protótipo de gestão portuária com um fluxo de solicitação e análise de acesso institucional.",
    cover: {
      src: "/images/evereste/solicitacao.webp",
      alt: "Formulário do protótipo para solicitar vínculo institucional",
      caption: "Solicitação de vínculo no protótipo Evereste",
    },
    gallery: [
      {
        src: "/images/evereste/painel.webp",
        alt: "Indicadores e filtros no painel de credenciamento institucional",
        caption: "Painel de análise com contadores de solicitações, busca e filtros",
      },
    ],
    tags: ["Miro", "Prototipação", "Pitch"],
    story: [
      {
        title: "O desafio",
        text: "No Canvas do Problema, a equipe registrou que sistemas pouco integrados e informações espalhadas dificultavam a comunicação entre os setores portuários.",
      },
      {
        title: "Para quem",
        text: "O mapa de empatia descreveu um analista de operações que precisa acompanhar embarcações e cargas, identificar atrasos e compartilhar informações com outras equipes.",
      },
      {
        title: "O protótipo",
        text: "A equipe desenhou um fluxo em que a pessoa solicita vínculo indicando órgão, estado e porto. A área administrativa reúne as solicitações e apresenta ações como aprovar, reprovar ou pedir documentação.",
      },
    ],
    contribution: "Ajudei a desenvolver o protótipo da plataforma e a preparar o pitch final.",
    outcome: "A equipe apresentou o protótipo à Evereste e demonstrou o fluxo de credenciamento institucional.",
  },
  {
    slug: "adequa-stc",
    title: "ADEQUA STC",
    category: "Projeto em equipe · Grupo 2 STC",
    description: "Protótipo de adequação à LGPD para registrar processos, organizar um inventário de dados pessoais e acompanhar riscos na STC.",
    cover: {
      src: "/images/adequa/inventario.webp",
      alt: "Tela do inventário de dados pessoais no protótipo ADEQUA STC",
      caption: "Inventário de dados pessoais com categorias, busca e filtros",
    },
    gallery: [
      {
        src: "/images/adequa/cadastro.webp",
        alt: "Formulário de cadastro de processo do ADEQUA STC",
        caption: "Formulário de cadastro que o gestor envia para validação do controlador",
      },
      {
        src: "/images/adequa/riscos.webp",
        alt: "Indicadores e filtros do painel de riscos e controles do ADEQUA STC",
        caption: "Painel de riscos com indicadores de gravidade e situação",
      },
    ],
    tags: ["Miro", "Figma", "UX/UI"],
    story: [
      {
        title: "O desafio",
        text: "O trabalho começou com o levantamento de requisitos no Miro para organizar o cadastro e o acompanhamento de processos internos que envolvem dados pessoais.",
      },
      {
        title: "O fluxo",
        text: "O gestor preenche o cadastro e o encaminha para validação do controlador. A equipe também mapeou o acompanhamento de riscos e a verificação de registros pela auditoria.",
      },
      {
        title: "O protótipo",
        text: "No Figma, a proposta ganhou telas de cadastro, inventário de dados pessoais e painel de risco e controle. O inventário prevê busca e filtros por categoria.",
      },
    ],
    contribution: "Participei da definição das ideias e ajudei a criar as telas do protótipo no Figma junto com a equipe.",
  },
  {
    slug: "portfolio-pessoal",
    title: "Portfólio Pessoal",
    category: "Projeto acadêmico · UX/UI",
    description: "Protótipo criado no Figma para apresentar minha trajetória e evolução na área de tecnologia.",
    cover: {
      src: "/images/home.png",
      alt: "Tela inicial do protótipo do portfólio pessoal",
    },
    gallery: [
      { src: "/images/projetos.png", alt: "Seção de projetos do protótipo" },
      { src: "/images/sobre-mim.jpeg", alt: "Seção sobre mim do protótipo" },
      { src: "/images/processo.jpeg", alt: "Seção sobre o processo de desenvolvimento" },
      { src: "/images/contato.jpeg", alt: "Seção de contato do protótipo" },
    ],
    tags: ["Figma", "UX/UI", "Prototipação", "Design responsivo"],
    story: [
      { title: "O desafio", text: "Criar um espaço simples para apresentar minha trajetória, meus estudos e projetos de tecnologia." },
      { title: "A proposta", text: "Organizar o conteúdo com uma linguagem visual editorial, navegação direta e atenção à leitura em diferentes telas." },
      { title: "O que aprendi", text: "O projeto me ajudou a praticar hierarquia visual, organização de conteúdo e prototipação de interfaces." },
    ],
  },
];
