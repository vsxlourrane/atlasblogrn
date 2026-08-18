"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Menu, MessageCircle, X } from "lucide-react";

export function MonoHeroSection() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;
      if (totalScrollable <= 0) return;
      
      const currentScroll = Math.max(0, -rect.top);
      const progress = Math.min(1, Math.max(0, currentScroll / totalScrollable));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute opacity for day, sunset, and night images
  const dayOpacity = Math.max(0, 1 - scrollProgress * 2.2);
  const sunsetOpacity = Math.max(0, 1 - Math.abs(scrollProgress - 0.5) * 2.4);
  const nightOpacity = Math.max(0, (scrollProgress - 0.45) * 2.2);

  // Compute blur and opacity for large ATLAS RN title
  const titleBlur = Math.min(24, scrollProgress * 40);
  const titleOpacity = Math.max(0, 1 - scrollProgress * 1.8);
  const titleScale = 1 + scrollProgress * 0.15;
  const taglineOpacity = Math.max(0, Math.min(1, (scrollProgress - 0.2) * 2.2));

  return (
    <div ref={containerRef} className="relative h-[200vh] bg-expresso text-areia">
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between p-4 sm:p-6 md:p-12">
        {/* Background Image Layer (Day to Night Transition Sequence) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Day Image */}
          <div 
            className="absolute inset-0 transition-opacity duration-300 ease-out"
            style={{ opacity: dayOpacity }}
          >
            <Image
              src="/images/hero/natal-day.png"
              alt="Natal Vista Panorâmica Dia"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center brightness-75 contrast-105"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          {/* Sunset Image */}
          <div 
            className="absolute inset-0 transition-opacity duration-300 ease-out"
            style={{ opacity: sunsetOpacity }}
          >
            <Image
              src="/images/hero/natal-sunset.png"
              alt="Natal Sunset Pôr do Sol"
              fill
              sizes="100vw"
              loading="lazy"
              decoding="async"
              className="object-cover object-center brightness-85 contrast-110"
            />
          </div>

          {/* Night Image */}
          <div 
            className="absolute inset-0 transition-opacity duration-300 ease-out"
            style={{ opacity: nightOpacity }}
          >
            <Image
              src="/images/hero/natal-night.png"
              alt="Natal Skyline Noturno"
              fill
              sizes="100vw"
              loading="lazy"
              decoding="async"
              className="object-cover object-center brightness-90"
            />
          </div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-expresso via-expresso/40 to-expresso/75" />
        </div>

        {/* Top bar inside Hero only */}
        <div className="relative z-30 w-full pt-4 sm:pt-5 md:pt-6">
          <div className="flex h-12 items-center justify-end gap-2 sm:gap-3 px-1 sm:px-2">
            <div className="flex flex-col items-end gap-1.5">
              <div
                className="hidden max-w-120 items-center rounded-full border border-areia/15 bg-expresso/30 px-2.5 py-1 text-[8px] uppercase tracking-[0.18em] text-areia/80 backdrop-blur-sm md:flex"
                style={{ opacity: taglineOpacity }}
              >
                Análises de mercado, tendências urbanas e inteligência imobiliária no RN.
              </div>
              <div className="text-[8px] uppercase tracking-[0.28em] text-areia/55 md:text-[9px]">
                Editorial RN 2026
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Abrir menu"
              aria-expanded={isMenuOpen}
              aria-controls="hero-menu"
              className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-expresso/55 text-areia shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-expresso/75 hover:text-ouro sm:h-11 sm:w-11"
            >
              {isMenuOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
            </button>
          </div>

          {isMenuOpen && (
            <div id="hero-menu" className="mt-3 ml-auto w-55 rounded-2xl bg-expresso/90 p-3 shadow-2xl backdrop-blur-md">
              <nav className="flex flex-col gap-2 text-left text-sm text-areia/90">
                <Link href="/" className="rounded-xl px-3 py-2 hover:bg-ouro/10 hover:text-ouro transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Início
                </Link>
                <Link href="/blog" className="rounded-xl px-3 py-2 hover:bg-ouro/10 hover:text-ouro transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Atlas Insights
                </Link>
                <Link href="/#dados" className="rounded-xl px-3 py-2 hover:bg-ouro/10 hover:text-ouro transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Dados
                </Link>
                <Link href="/#sobre" className="rounded-xl px-3 py-2 hover:bg-ouro/10 hover:text-ouro transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Sobre
                </Link>
                <Link href="/#curadoria" className="rounded-xl px-3 py-2 hover:bg-ouro/10 hover:text-ouro transition-colors" onClick={() => setIsMenuOpen(false)}>
                  Curadoria
                </Link>
                <a
                  href="https://wa.me/5584999999999?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20consultoria%20imobili%C3%A1ria%20personalizada%20da%20Atlas%20RN."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 rounded-xl bg-ouro px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-expresso transition-colors hover:bg-[#d7b26b]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Consultoria
                </a>
              </nav>
            </div>
          )}
        </div>

        {/* Center Typography (ATLAS RN - Blurs on Scroll) */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto px-4 pointer-events-none">
          <h1 
            className="font-serif text-[3.25rem] leading-none sm:text-7xl md:text-9xl font-extrabold tracking-tighter text-areia uppercase transition-all duration-100 ease-out drop-shadow-2xl"
            style={{
              filter: `blur(${titleBlur}px)`,
              opacity: titleOpacity,
              transform: `scale(${titleScale})`,
            }}
          >
            Atlas <span className="text-ouro font-light">RN</span>
          </h1>

          <p 
            className="mt-3 max-w-[18rem] text-[0.7rem] leading-relaxed text-areia/75 sm:max-w-xl sm:text-sm md:text-lg lg:text-xl font-light font-serif italic tracking-[0.04em] transition-opacity duration-300"
            style={{ opacity: titleOpacity }}
          >
            Análises de mercado, tendências urbanas e inteligência imobiliária no RN.
          </p>
        </div>

        {/* Bottom Fixed Text Slogan (MONO Style) */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 pt-6">
          <p className="font-serif text-lg md:text-2xl text-areia font-light tracking-wide text-center md:text-left">
            "Nós entendemos para onde a cidade está indo."
          </p>

          <div className="flex items-center gap-6">
            <span className="text-xs uppercase tracking-widest text-ouro font-semibold flex items-center gap-1.5 animate-pulse">
              <span>Role para explorar</span>
              <ArrowDown className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
