# Portfólio pessoal — Mateus Henrique

Portfólio de um estudante de Engenharia da Computação. O site reúne minha apresentação, as tecnologias que estudo e os projetos que estou desenvolvendo.

A versão deste repositório foi feita com React, TypeScript, Vite e Tailwind CSS. A página inicial permite filtrar tecnologias por categoria. Cada tecnologia aparece em um cartão com ícone, renderizado a partir dos dados do projeto. O React Router conecta a página inicial à página de detalhes do portfólio.

## Como rodar

Com Node.js 22.22 ou mais recente instalado, abra o terminal na pasta do projeto e execute:

```bash
npm ci
npm run dev
```

Abra o endereço exibido no terminal. Para gerar a versão de produção, execute `npm run build`. A pasta `dist/` será criada localmente.

## Onde está o código

- `src/pages/` contém a página inicial, os detalhes do projeto e a página de erro.
- `src/components/SkillsSection.tsx` contém o filtro e os cartões de tecnologias.
- `src/data/portfolio.ts` reúne as tecnologias, as imagens e as informações do projeto.
- `src/routes.tsx` define as rotas do site.
- `public/images/` contém as capturas do protótipo.

## Protótipo no Figma

O projeto começou como um protótipo acadêmico para a trilha **Front-end | Design de Experiência**. [Veja o protótipo original](https://luxury-etch-26505234.figma.site) ou [a página de detalhes no protótipo](https://luxury-etch-26505234.figma.site/projetos/portfolio-pessoal).

![Tela inicial do protótipo](public/images/home.png)
