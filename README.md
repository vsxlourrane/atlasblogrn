# Atlas RN

Site editorial e blog de inteligência imobiliária do Rio Grande do Norte, desenvolvido em Next.js com foco em desempenho, SEO e conversão para imóveis premium e consultoria imobiliária.

## Visão geral

O projeto tem como objetivo:

- Apresentar análises e relatórios imobiliários da região
- Converter visitantes em leads qualificados
- Publicar artigos em formato editorial e conteúdo especializado
- Manter uma identidade visual premium e minimalista

## Stack principal

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- Gray Matter para leitura de Markdown

## Estrutura do projeto

```text
.
├── app/
│   ├── blog/
│   │   ├── [slug]/page.tsx
│   │   └── page.tsx
│   ├── politica-privacidade/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── sitemap.ts
├── components/
│   ├── audio-article-player.tsx
│   ├── blog-card.tsx
│   ├── header.tsx
│   ├── lead-magnet-form.tsx
│   ├── sections/
│   │   ├── footer-section.tsx
│   │   ├── mono-hero-section.tsx
│   │   └── ...
│   └── ui/
├── content/
│   └── blog/
│       ├── *.md
├── lib/
│   └── blog.ts
├── public/
│   └── images/
├── tests/
│   └── blog-parser.test.js
├── next.config.mjs
├── package.json
├── tsconfig.json
├── postcss.config.mjs
├── components.json
└── ...
```

## Fluxo de conteúdo

Os artigos são escritos em arquivos Markdown dentro de `content/blog` com frontmatter. O parser em `lib/blog.ts` lê esses arquivos, extrai metadados e gera páginas dinâmicas para cada slug.

### Frontmatter esperado

```md
---
title: "Título do artigo"
description: "Resumo do artigo"
pubDate: "2026-08-10"
author: "Equipe Atlas"
tags: ["Capim Macio", "Mercado Imobiliário"]
image: "/images/blog/arquivo.webp"
---
```

## Como rodar localmente

### Pré-requisitos

- Node.js 20+
- npm ou pnpm

### Instalação

```bash
npm install
```

### Ambiente de desenvolvimento

```bash
npm run dev
```

O app será servido em:

- http://localhost:3000
- se a porta estiver ocupada, o Next pode usar a próxima disponível, por exemplo 3001

### Build de produção

```bash
npm run build
```

### Execução em produção

```bash
npm run start
```

## Scripts disponíveis

```bash
npm run dev     # desenvolvimento
npm run build   # build de produção
npm run start   # servidor de produção
npm run lint    # lint do projeto
npm test        # testes existentes
```

## SEO e performance

O projeto foi estruturado com foco em:

- Metadata em `app/layout.tsx`
- Sitemap em `app/sitemap.ts`
- Rotas estáticas para postagens de blog
- Uso de `next/image` para otimização de assets
- Imagens do hero priorizadas com `priority` e lazy loading controlado
- Uso de `metadataBase` e `openGraph` para compartilhamento social

## Componentes principais

### Header

- Navegação principal
- Menu mobile compacto
- Botão CTA para WhatsApp

### MonoHeroSection

- Hero editorial com imagens em camadas
- Transição visual com foco em impacto e performance
- Botão de menu e menu dropdown para mobile

### LeadMagnetForm

- Formulário de conversão para relatório / lead magnet
- Validação local e UX de confirmação
- CTA para WhatsApp e e-mail

### AudioArticlePlayer

- Player para leitura em voz do conteúdo do artigo
- Usa Web Speech API do navegador
- Respeita fallback quando não suportado

### Blog

- Páginas de listagem e detalhe
- Geração dinâmica de conteúdo através de Markdown
- RSS / SEO via metadata e sitemap

## Observações de arquitetura

- A aplicação usa App Router do Next.js
- Páginas dinâmicas são geradas com `generateStaticParams`
- A modelagem de dados dos artigos fica centralizada em `lib/blog.ts`
- O estilo é feito em Tailwind e CSS global em `app/globals.css`

## Troubleshooting

### Turbopack / workspace root

Se o erro abaixo aparecer:

```text
We couldn't find the Next.js package (next/package.json) from the project directory: .../app
```

A correção foi definir explicitamente a raiz do projeto em `next.config.mjs`:

```js
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  turbopack: {
    root: __dirname,
  },
};
```

### Porta em uso

Se a porta `3000` estiver ocupada, o Next usa a próxima disponível, por exemplo `3001`.

## Segurança

O projeto foi revisado para manter dependências atualizadas e reduzir riscos conhecidos. A auditoria de vulnerabilidades foi executada e a aplicação está com dependências ajustadas e sem vulnerabilidades reportadas no momento.

## Contribuição

1. Crie branch de trabalho
2. Ajuste o conteúdo em `content/blog` ou frontend em `app/` e `components/`
3. Rode `npm run build`
4. Valide comportamento em desenvolvimento e produção

## Status do projeto

- Versão atual: em desenvolvimento / produção interna
- Foco principal: conteúdo editorial, autoridade de marca, conversão e posicionamento premium

## Observação

Este repositório foi concebido como um site editorial com forte foco em UX, performance e autoridade de marca no mercado imobiliário do RN.
