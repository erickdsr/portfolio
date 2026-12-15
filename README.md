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

- `src/pages/` contém a página do portfólio e o espaçamento entre as seções.
- `src/components/sections/` reúne as seções, com seus CSS Modules e dados específicos.
- `src/components/ui/` contém a estrutura compartilhada das seções, os estilos base dos cards e a animação de entrada.
- `src/components/layout/` contém o rodapé.
- `src/styles/` contém o reset, os estilos globais e as variáveis do tema.
- `src/assets/` contém as imagens importadas pelos componentes. `public/` contém o currículo em PDF e o favicon.

## Publicação

Publique o conteúdo de `dist/` em uma hospedagem estática. O portfólio usa uma única página, com links para seções como `#projects`. Para hospedar em um subdiretório, use `npm run build -- --base=/nome-do-repositorio/`.

Os arquivos de `public/` e as imagens importadas pelo frontend podem ser baixados por qualquer visitante.
