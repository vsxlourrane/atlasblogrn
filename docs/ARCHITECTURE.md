# Arquitetura do projeto

## Visão geral

O Atlas RN é um site de conteúdo e conversão para imóveis e inteligência imobiliária no Rio Grande do Norte. Ele combina:

- Landing pages editoriais
- Blog em Markdown
- Formulário de lead para consultoria
- Visual premium, minimalista e responsivo

## Padrão arquitetural

### 1. App Router do Next.js

A aplicação usa o App Router (`app/`) para estruturar rotas, metadata, folhas de estilo e renderização.

Principais rotas:

- `/` — home
- `/blog` — listagem de posts
- `/blog/[slug]` — detalhe do artigo
- `/politica-privacidade` — página legal

### 2. Conteúdo em Markdown

A base de conteúdo fica em `content/blog`.

- Cada artigo é um arquivo `.md`
- Metadados são lidos com `gray-matter`
- O parser em `lib/blog.ts` converte os arquivos em objetos de artigo

### 3. Componentização

Os componentes principais ficam em `components/` e seguem responsividade e reutilização:

- `Header` — navegação e CTA
- `LeadMagnetForm` — formulário de capturas
- `AudioArticlePlayer` — leitura em voz do texto
- `MonoHeroSection` — hero editorial e impacto visual
- `FooterSection` — rodapé/

### 4. SEO e metadata

A camada de metadata centraliza informações em `app/layout.tsx` e nos arquivos de rota específicos.

Inclusões relevantes:

- `metadataBase`
- `openGraph`
- `twitter`
- `robots`
- `canonical` em páginas relevantes
- sitemap dinâmico em `app/sitemap.ts`

## Fluxo de dados

```text
Markdown file
   ↓
lib/blog.ts
   ↓
getAllPosts() / getPostBySlug()
   ↓
app/blog/page.tsx / app/blog/[slug]/page.tsx
   ↓
render de UI e SEO
```

## Considerações de UX e performance

### Mobile first

As páginas foram desenhadas para funcionar em mobile primeiro e escalar para desktop sem regressão visual.

### Hero inicial

- Primeira imagem priorizada para carregamento inicial
- Outras imagens do hero com lazy loading
- Faixa superior leve para reduzir peso visual no topo

### Conversão

A experiência de conversão prioriza:

- CTA bem visível
- Formulário simples e direto
- Links de WhatsApp e relatório
- Pouca distração visual ao redor dos blocos de conversão

## Observações sobre manutenção

- Para adicionar um novo artigo, basta criar um `.md` em `content/blog`
- Para alterar navegação global, ajuste `components/header.tsx`
- Para mudança de SEO global, ajuste `app/layout.tsx`
- Para ajustar hero e identidade visual editorial, revise `components/sections/mono-hero-section.tsx`

## Riscos e boas práticas

- Não usar `next/image` com URLs remotas sem configuração adequada
- Manter `turbopack.root` configurado corretamente em `next.config.mjs`
- Manter `content/blog` organizado e sem arquivos corrompidos
- Validar build antes de publicar: `npm run build`

## Dependências críticas

- `next` — runtime e routing
- `gray-matter` — parsing de frontmatter
- `react-markdown` — renderização do conteúdo em markdown
- `lucide-react` — ícones
- `tailwindcss` — design system e utilitários
