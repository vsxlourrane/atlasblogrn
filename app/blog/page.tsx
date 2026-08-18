import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import { getAllPosts } from "@/lib/blog";
import { Calendar, User, ArrowRight, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Atlas Insights | Inteligência Imobiliária RN",
  description: "Análises de mercado, tendências urbanas, valorização patrimonial e inteligência imobiliária no Rio Grande do Norte.",
  keywords: "inteligência imobiliária, mercado imobiliário Natal, valorização patrimonial, investimentos RN, Capim Macio, Lagoa Nova, Ponta Negra, Parnamirim",
  robots: "index, follow",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Atlas Insights | Inteligência Imobiliária RN",
    description: "Análises de mercado, tendências urbanas e inteligência imobiliária no Rio Grande do Norte.",
    type: "website",
    url: "/blog",
    images: [
      {
        url: "/images/og-blog.jpg",
        width: 1200,
        height: 630,
        alt: "Atlas Insights - Inteligência Imobiliária RN",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Insights | Inteligência Imobiliária RN",
    description: "Análises de mercado, tendências urbanas e inteligência imobiliária no RN.",
    images: ["/images/og-blog.jpg"],
  },
};

export default function BlogCatalogPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-ouro/30">
      <Header />

      {/* Hero Banner Section */}
      <section className="pt-32 pb-16 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full">
        <div className="pb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-atlantico font-semibold mb-4 bg-atlantico/10 px-3 py-1 rounded-full">
            <TrendingUp className="w-3.5 h-3.5 text-ouro" />
            <span>Publicações & Relatórios Estratégicos</span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight text-expresso max-w-4xl">
            Atlas Insights
          </h1>
          <p className="mt-4 text-base md:text-lg text-foreground/80 max-w-2xl font-light leading-relaxed">
            Análises fundamentadas, dados urbanos e perspectivas patrimoniais sobre os vetores imobiliários mais valiosos de Natal e do Rio Grande do Norte.
          </p>
        </div>
      </section>

      {/* Main Articles Grid */}
      <main className="grow pb-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full">
        {!posts || posts.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <p className="font-serif text-lg">Nenhum artigo encontrado no momento.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {posts.map((post, index) => {
              
              const isPriority = index < 2;
              
              return (
                <article
                  key={post.slug}
                  className="group flex flex-col bg-card rounded-xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-lg"
                >
                  {/* Image Container */}
                  <Link href={`/blog/${post.slug}`} className="relative h-60 w-full overflow-hidden bg-expresso/5">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      priority={isPriority} 
                      loading={isPriority ? "eager" : "lazy"} 
                      quality={80}
                      placeholder="blur" 
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAA8A/9k="
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-expresso/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
                    
                    {/* Tag Overlay */}
                    {post.tags && post.tags.length > 0 && (
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                        <span className="bg-atlantico text-areia text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md font-medium shadow-sm">
                          {post.tags[0]}
                        </span>
                      </div>
                    )}
                  </Link>

                  {/* Content */}
                  <div className="p-6 grow flex flex-col justify-between">
                    <div>
                      {/* Date and Author */}
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-bronze" />
                          <time dateTime={post.pubDate}>
                            {new Date(post.pubDate).toLocaleDateString('pt-BR', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </time>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-bronze" />
                          {post.author}
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="font-serif text-xl md:text-2xl font-bold leading-snug text-expresso group-hover:text-atlantico transition-colors mb-3">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h2>

                      {/* Description */}
                      <p className="text-xs md:text-sm text-foreground/75 leading-relaxed line-clamp-3 mb-6 font-light">
                        {post.description}
                      </p>
                    </div>

                    {/* Read Article Link */}
                    <div className="pt-4 flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-bronze truncate max-w-37.5">
                        {post.tags && post.tags.length > 1 ? post.tags.slice(1, 3).join(" • ") : "Inteligência"}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-atlantico group-hover:text-ouro transition-colors"
                      >
                        <span>Ler Análise</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <FooterSection />
    </div>
  );
}