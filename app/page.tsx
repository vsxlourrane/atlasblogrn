import Image from "next/image";
import Link from "next/link";
import { FooterSection } from "@/components/sections/footer-section";
import { MonoHeroSection } from "@/components/sections/mono-hero-section";
import { LeadMagnetForm } from "@/components/lead-magnet-form";
import { getAllPosts } from "@/lib/blog";
import { 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  Building, 
  MapPin, 
  BarChart3, 
  MessageCircle, 
  ChevronRight,
  Layers,
  Sparkles
} from "lucide-react";

export default function Home() {
  const posts = getAllPosts();

  const whatsappUrl = "https://wa.me/5584999999999?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20curadoria%20de%20ativos%20imobili%C3%A1rios%20personalizada%20da%20Atlas%20RN.";

  return (
    <main className="min-h-screen bg-areia text-expresso flex flex-col">
      {/* Hero Section Estilo MONO Completo */}
      <MonoHeroSection />

      {/* Seção "Últimos Insights" - Grid dos 6 Artigos */}
      <section className="py-20 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-atlantico font-semibold mb-2">
              <TrendingUp className="w-4 h-4 text-ouro" />
              <span>Publicações Recentes</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-expresso">
              Últimos Insights & Análises
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-atlantico hover:text-ouro transition-colors"
          >
            <span>Ver Todos os 6 Relatórios</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Articles Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col bg-creme rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md"
            >
              {/* Cover Image */}
              <Link href={`/blog/${post.slug}`} className="relative h-56 w-full overflow-hidden bg-expresso/5">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-expresso/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
                
                {/* Tag Overlay */}
                {post.tags.length > 0 && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-atlantico text-areia text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md font-semibold shadow-sm">
                      {post.tags[0]}
                    </span>
                  </div>
                )}
              </Link>

              {/* Card Body */}
              <div className="p-6 grow flex flex-col justify-between">
                <div>
                  <div className="text-xs text-[#6B5E52] mb-2 font-mono">
                    {new Date(post.pubDate).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </div>

                  <h3 className="font-serif text-xl font-bold leading-snug text-expresso group-hover:text-atlantico transition-colors mb-3">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-expresso/75 leading-relaxed line-clamp-3 mb-6 font-light">
                    {post.description}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-bronze uppercase tracking-wider">
                    {post.author}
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
          ))}
        </div>
      </section>

      {/* Seção "Inteligência em Dados" com Estatísticas */}
      <section id="dados" className="py-20 bg-expresso text-areia px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-ouro/20 text-ouro text-xs uppercase tracking-widest font-semibold mb-3">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Métricas de Mercado RN 2026</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-areia">
              Inteligência em Dados
            </h2>
            <p className="mt-3 text-sm md:text-base text-areia/75 font-light">
              Indicadores quantitativos consolidados sobre valorização, escassez e retorno financeiro no mercado de alto padrão potiguar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Stat 1 */}
            <div className="p-8 bg-[#1C140E] rounded-2xl text-center flex flex-col items-center justify-center">
              <span className="font-serif text-5xl md:text-6xl font-extrabold text-ouro mb-2">
                +14,2%
              </span>
              <h3 className="font-serif text-base font-bold text-areia mb-1">Apreciação Anual m²</h3>
              <p className="text-xs text-areia/70 font-light">
                Valorização média ponderada em Capim Macio e Lagoa Nova nos últimos 12 meses.
              </p>
            </div>

            {/* Stat 2 */}
            <div className="p-8 bg-[#1C140E] rounded-2xl text-center flex flex-col items-center justify-center">
              <span className="font-serif text-5xl md:text-6xl font-extrabold text-atlantico mb-2">
                11,8%
              </span>
              <h3 className="font-serif text-base font-bold text-areia mb-1">Yield Short-Stay</h3>
              <p className="text-xs text-areia/70 font-light">
                Taxa média de retorno líquido anual para compactos de luxo na orla de Ponta Negra.
              </p>
            </div>

            {/* Stat 3 */}
            <div className="p-8 bg-[#1C140E] rounded-2xl text-center flex flex-col items-center justify-center">
              <span className="font-serif text-5xl md:text-6xl font-extrabold text-ouro mb-2">
                89%
              </span>
              <h3 className="font-serif text-base font-bold text-areia mb-1">Taxa de Ocupação</h3>
              <p className="text-xs text-areia/70 font-light">
                Consolidação de lotes e residências em condomínios horizontais fechados em Cajupiranga.
              </p>
            </div>

            {/* Stat 4 */}
            <div className="p-8 bg-[#1C140E] rounded-2xl text-center flex flex-col items-center justify-center">
              <span className="font-serif text-5xl md:text-6xl font-extrabold text-bronze mb-2">
                &lt;4%
              </span>
              <h3 className="font-serif text-base font-bold text-areia mb-1">Estoque de Terrenos</h3>
              <p className="text-xs text-areia/70 font-light">
                Disponibilidade residual de solo urbano para novos lançamentos de grande porte na Zona Sul.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção "Consultoria Personalizada" com CTA WhatsApp */}
      <section className="py-20 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full">
        <div className="bg-creme rounded-3xl p-8 md:p-14 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-atlantico/10 text-atlantico text-xs uppercase tracking-widest font-semibold mb-4 border border-atlantico/20">
              <Sparkles className="w-3.5 h-3.5 text-ouro" />
              <span>Curadoria Privada</span>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl font-bold text-expresso leading-tight mb-4">
              Solicite uma Curadoria de Ativos Personalizada
            </h2>
            <p className="text-sm md:text-base text-expresso/80 font-light leading-relaxed max-w-2xl">
              Nossos especialistas realizam um diagnóstico sob medida da sua carteira imobiliária, alinhando oportunidades de alta liquidez e proteção patrimonial nas regiões mais valorizadas do RN.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4 items-start lg:items-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-expresso hover:bg-ouro text-areia hover:text-expresso font-semibold text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-ouro group-hover:text-expresso transition-colors" />
              <span>Falar com Consultor no WhatsApp</span>
            </a>
            
            <p className="text-[11px] text-expresso/60 flex items-center gap-1 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-ouro" />
              <span>Atendimento exclusivo sob sigilo corporativo</span>
            </p>
          </div>
        </div>
      </section>

      {/* Seção Lead Magnet Form */}
      <section id="curadoria" className="pb-20 px-6 md:px-12 lg:px-20 max-w-5xl mx-auto w-full">
        <LeadMagnetForm />
      </section>

      <FooterSection />
    </main>
  );
}
