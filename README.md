# Portfólio pessoal — Mateus Henrique

Portfólio de um estudante de Engenharia da Computação. O site reúne minha apresentação, as tecnologias que estou estudando e meus projetos. A seção de tecnologias tem filtros por categoria e cada projeto tem uma página com detalhes e imagens.

## Acesso

- **Deploy na Vercel:** [abrir o portfólio](https://portfoliomat-three.vercel.app/)
- [Evereste Port Control](https://portfoliomat-three.vercel.app/projetos/evereste-port-control)
- [ADEQUA STC](https://portfoliomat-three.vercel.app/projetos/adequa-stc)
- [Portfólio Pessoal](https://portfoliomat-three.vercel.app/projetos/portfolio-pessoal)
- [Código no GitHub](https://github.com/slmatlive/portfoliomat)
- [Protótipo original no Figma](https://luxury-etch-26505234.figma.site)

## Telas

### Desktop

![Página inicial do portfólio no computador](docs/portfolio-desktop.jpg)

### Mobile

![Filtro de tecnologias com a categoria Linguagens selecionada no celular](docs/portfolio-mobile.jpg)

## Tecnologias

- **React e TypeScript:** componentes, props e estado do filtro.
- **Tailwind CSS:** tema escuro e adaptação da interface ao tamanho da tela.
- **React Router:** navegação entre a página inicial e os detalhes do projeto.
- **Vite e ESLint:** ambiente de desenvolvimento, build e análise do código.

## API pública

O cartão **Meu GitHub** consulta `https://api.github.com/users/slmatlive` e exibe a quantidade de repositórios públicos do perfil. A consulta acontece no navegador, sem token. O componente valida o número recebido, mostra o estado de carregamento e oferece uma nova tentativa se a consulta falhar. O link para o perfil fica disponível mesmo se a API estiver indisponível.

## Como rodar no computador

Use o Node.js 22.22 ou mais recente. Clone o repositório, abra a pasta do projeto no terminal e execute:

```bash
npm ci
npm run dev
```

Abra o endereço exibido no terminal. Para verificar e compilar o projeto:

```bash
npm run lint
npm run build
npm run preview
```

O build é gerado em `dist/`.

## Rotas e publicação

| Rota | Conteúdo |
| --- | --- |
| `/` | Apresentação, filtro de tecnologias, projeto e contato |
| `/projetos/evereste-port-control` | Protótipo de credenciamento institucional para gestão portuária |
| `/projetos/adequa-stc` | Protótipo de cadastro, inventário de dados e gestão de riscos |
| `/projetos/portfolio-pessoal` | Descrição e imagens do projeto acadêmico |

Na Vercel, o arquivo `vercel.json` direciona as rotas da aplicação para `index.html`. O React Router lê a URL e abre a página correspondente, inclusive quando alguém abre ou atualiza um link direto.

## Reflexão

Ter um projeto publicado e documentado no meu portfólio mostra que eu consigo acompanhar o trabalho desde o protótipo até uma versão que outras pessoas podem acessar. Também me ajuda a receber comentários e a registrar decisões para quando eu voltar ao código.

O README costuma ser o primeiro lugar que um recrutador consulta porque aparece na entrada do repositório. Nele, a pessoa consegue entender rapidamente o que o projeto resolve, ver as tecnologias usadas e abrir o site publicado. Se quiser conferir o código ou rodar o projeto, já encontra as instruções no mesmo lugar.
