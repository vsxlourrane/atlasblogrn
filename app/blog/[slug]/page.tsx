import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import { LeadMagnetForm } from "@/components/lead-magnet-form";
import { AudioArticlePlayer } from "@/components/audio-article-player";
import { Calendar, User, ArrowLeft, ShieldCheck } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Artigo não encontrado | ATLAS RN",
    };
  }

  const siteUrl = "https://blogatlasrn.vercel.app";

  return {
    title: `${post.title} | ATLAS RN`,
    description: post.description,
    authors: [{ name: post.author }],
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    robots: "index, follow",
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `/blog/${post.slug}`,
      publishedTime: post.pubDate,
      authors: [post.author],
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const siteUrl = "https://blogatlasrn.vercel.app";

  // Schema.org JSON-LD (com Breadcrumb)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "image": post.image,
    "datePublished": post.pubDate,
    "dateModified": post.pubDate,
    "author": {
      "@type": "Organization",
      "name": post.author,
      "url": siteUrl,
    },
    "publisher": {
      "@type": "Organization",
      "name": "ATLAS RN – Inteligência Imobiliária",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/logo.atlas.avif`,
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${siteUrl}/blog/${post.slug}`,
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Início",
          "item": siteUrl,
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": `${siteUrl}/blog`,
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": post.title,
          "item": `${siteUrl}/blog/${post.slug}`,
        },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-ouro/30">
      {/* Inject JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main className="grow pt-32 pb-20 px-6 md:px-12 lg:px-20 max-w-4xl mx-auto w-full">
        {/* Navigation Back Link */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-atlantico hover:text-ouro transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para Atlas Insights</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="mb-8">
          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-atlantico/10 text-atlantico text-[11px] uppercase tracking-wider px-3 py-1 rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-expresso leading-tight mb-6">
            {post.title}
          </h1>

          {/* Subtitle / Description */}
          <p className="text-base md:text-xl text-foreground/80 font-light leading-relaxed mb-6 pl-4 italic">
            {post.description}
          </p>

          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-bronze" />
                <span className="font-medium text-expresso">{post.author}</span>
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-bronze" />
                <time dateTime={post.pubDate}>
                  {new Date(post.pubDate).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric'
                  })}
                </time>
              </span>
            </div>

            <div className="flex items-center gap-2 text-atlantico font-semibold">
              <ShieldCheck className="w-4 h-4 text-ouro" />
              <span>Inteligência Imobiliária Atlas RN</span>
            </div>
          </div>
        </header>

        {/* Audio Player */}
        <AudioArticlePlayer title={post.title} text={post.content} />

        {/* Featured Cover Image */}
        <div className="relative w-full h-70 md:h-115 rounded-2xl overflow-hidden mb-12 shadow-md bg-expresso/5">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority 
            sizes="(max-width: 1024px) 100vw, 896px" 
            className="object-cover"
            quality={85} 
            placeholder="blur" 
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAA8A/9k="
          />
        </div>

        {/* Markdown Content */}
        <article className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-expresso prose-p:text-foreground/85 prose-p:leading-relaxed prose-p:font-light prose-strong:text-expresso prose-blockquote:border-l-0 prose-blockquote:bg-card prose-blockquote:py-3 prose-blockquote:px-5 prose-blockquote:rounded-r-lg prose-blockquote:text-expresso prose-li:text-foreground/85 mb-16">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </article>

        {/* Lead Magnet Form */}
        <section id="relatorio" className="my-16">
          <LeadMagnetForm postTitle={post.title} />
        </section>
      </main>

      <FooterSection />
    </div>
  );
}