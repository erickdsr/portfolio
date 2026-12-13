# Portfólio de Erick Sousa

Portfólio pessoal com apresentação profissional, habilidades, projetos e contatos. Desenvolvido com React 19.2.7, TypeScript, Vite e CSS.

## Desenvolvimento

Use Node.js 24 e npm.

```sh
npm ci
npm run dev
```

Execute `npm run lint` para verificar o código e `npm run build` para verificar os tipos e gerar a versão de produção em `dist/`. Use `npm run preview` para abrir o build localmente.

## Estrutura

- `src/pages/` contém a página inicial e os detalhes de projeto.
- `src/components/` reúne as seções da página inicial, o rodapé, a galeria e os diagramas.
- `src/data/` contém os dados dos projetos, as habilidades e as telas da galeria do GarageOS.
- `src/router/` define as rotas do portfólio.
- `src/styles/` contém as variáveis e os estilos base. Os estilos dos detalhes e dos diagramas ficam ao lado do código correspondente.
- `src/assets/` contém as imagens importadas pelos componentes. `public/` contém o currículo em PDF e o favicon.

## Publicação

Publique o conteúdo de `dist/` em uma hospedagem estática. As rotas usam o fragmento da URL, como `/#/project/portfolio`, e funcionam sem regras de redirecionamento no servidor. Para hospedar em um subdiretório, use `npm run build -- --base=/nome-do-repositorio/`.

Use dados fictícios nas capturas de tela do GarageOS. Os arquivos de `public/` e as imagens importadas pelo frontend podem ser baixados por qualquer visitante.
