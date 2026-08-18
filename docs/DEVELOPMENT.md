# Guia de desenvolvimento

## Requisitos

- Node.js 20+
- npm
- editor com suporte a TypeScript e React

## Instalação

```bash
npm install
```

## Comandos úteis

### Desenvolvimento

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Start em produção

```bash
npm run start
```

### Testes

```bash
npm test
```

## Estrutura de trabalho

### Adicionar novo artigo

1. Crie um arquivo em `content/blog`
2. Inclua frontmatter e conteúdo em Markdown
3. Salve com extensão `.md`
4. Rode o build para validar renderização

Exemplo:

```md
---
title: "Novo artigo"
description: "Descrição do artigo"
pubDate: "2026-08-17"
author: "Equipe Atlas"
tags: ["Mercado", "Investimento"]
image: "/images/blog/novo-artigo.webp"
---

Conteúdo do artigo...
```

### Alterar identidade visual

A camada visual principal fica em:

- `app/globals.css`
- `components/sections/mono-hero-section.tsx`
- `components/header.tsx`

### Alterar páginas jurídicas e legais

- `app/politica-privacidade/page.tsx`

### Ajustar SEO

- `app/layout.tsx`
- `app/sitemap.ts`
- `lib/blog.ts`

## Validação antes de publicar

Antes de subir para produção, execute:

```bash
npm run build
```

Também vale testar o dev server localmente:

```bash
npm run dev
```

## Troubleshooting

### Porta ocupada

Se a 3000 estiver ocupada, o Next usa a próxima disponível.

### Turbopack root config

Se aparecer erro do tipo `workspace root`, verifique o arquivo `next.config.mjs`:

```js
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  turbopack: {
    root: __dirname,
  },
};
```

## Boas práticas

- manter o projeto sem estilos visuais excessivos e sem bordas decorativas redundantes
- usar imagens otimizadas e `sizes` corretos
- priorizar leitura e conversão antes de ornamentação
- manter conteúdo em Markdown organizado para facilitar manutenção
- documentar alterações relevantes em PRs e commits
