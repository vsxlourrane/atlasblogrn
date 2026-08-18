"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle, TrendingUp } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappUrl = "https://wa.me/5584991920773text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20consultoria%20imobili%C3%A1ria%20personalizada%20da%20Atlas%20RN.";

  return (
    <header 
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl transition-all duration-500 ${
        isScrolled 
          ? "bg-expresso/90 backdrop-blur-md shadow-2xl rounded-full py-3 px-4 sm:px-6" 
          : "bg-expresso/75 backdrop-blur-sm rounded-full py-3 px-4 sm:px-8"
      }`}
    >
      <div className="flex h-9 items-center justify-between gap-2 sm:h-10 md:h-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-serif text-xl md:text-2xl font-bold tracking-wider text-areia uppercase">
            Atlas<span className="text-ouro font-light">RN</span>
          </span>
          <span className="hidden sm:inline-block text-[9px] uppercase tracking-widest text-ouro pl-2.5 py-0.5 font-medium">
            Inteligência Imobiliária
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:gap-8 md:flex">
          <Link
            href="/"
            className="text-xs uppercase tracking-widest text-areia/80 hover:text-ouro transition-colors font-medium"
          >
            Início
          </Link>
          <Link
            href="/blog"
            className="text-xs uppercase tracking-widest font-semibold text-ouro hover:text-areia transition-colors flex items-center gap-1.5"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Atlas Insights</span>
          </Link>
          <Link
            href="/#dados"
            className="text-xs uppercase tracking-widest text-areia/80 hover:text-ouro transition-colors font-medium"
          >
            Dados
          </Link>
          <Link
            href="/#sobre"
            className="text-xs uppercase tracking-widest text-areia/80 hover:text-ouro transition-colors font-medium"
          >
            Sobre
          </Link>
        </nav>

        {/* WhatsApp CTA Button */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 text-xs uppercase tracking-wider font-semibold transition-all rounded-full bg-ouro text-expresso hover:bg-areia hover:text-expresso flex items-center gap-2 shadow-md group cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-expresso group-hover:scale-110 transition-transform" />
            <span>Consultoria</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-expresso/40 text-areia shadow-sm transition-all duration-200 hover:bg-expresso/60 hover:text-ouro md:hidden"
          aria-label="Alternar menu"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="bg-expresso text-areia mt-3 pt-5 pb-5 px-4 md:hidden rounded-2xl shadow-2xl">
          <nav aria-label="Menu mobile" className="flex flex-col gap-3 text-sm">
            <Link
              href="/"
              className="text-base font-serif text-areia hover:text-ouro transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Início
            </Link>
            <Link
              href="/blog"
              className="text-base font-serif font-bold text-ouro hover:text-areia transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Atlas Insights (6 Artigos)
            </Link>
            <Link
              href="/#dados"
              className="text-base font-serif text-areia hover:text-ouro transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Inteligência em Dados
            </Link>
            <Link
              href="/politica-privacidade"
              className="text-xs uppercase tracking-wider text-areia/70 hover:text-ouro"
              onClick={() => setIsMenuOpen(false)}
            >
              Política de Privacidade (LGPD)
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 bg-ouro text-expresso px-5 py-3 text-center text-xs uppercase tracking-wider font-bold rounded-full flex items-center justify-center gap-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <MessageCircle className="w-4 h-4" />
              <span>Fale com um Consultor (WhatsApp)</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
