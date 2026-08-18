"use client";

import Link from "next/link";
import { MessageCircle, ShieldCheck } from "lucide-react";

const whatsappUrl = "https://wa.me/5584991920773?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20um%20consultor%20da%20Atlas%20RN%20sobre%20curadoria%20de%20ativos.";

const footerLinks = {
  artigos: [
    { label: "Capim Macio & Lagoa Nova", href: "/blog/capim-macio-lagoa-nova" },
    { label: "Parnamirim & Cajupiranga", href: "/blog/parnamirim-cajupiranga" },
    { label: "Litoral Sul & Ponta Negra", href: "/blog/litoral-sul-ponta-negra-cotovelo-pirangi" },
    { label: "Ativos Multifamiliares", href: "/blog/inteligencia-patrimonial-multifamiliar" },
    { label: "Short-Stay Yields", href: "/blog/rentabilidade-short-stay-ponta-negra" },
    { label: "Vetor de Expansão Sul", href: "/blog/vetor-expansao-zona-sul-natal" },
  ],
  atlas: [
    { label: "Atlas Insights (Blog)", href: "/blog" },
    { label: "Inteligência em Dados", href: "/#dados" },
    { label: "Relatórios de Tendências 2026", href: "/#relatorio" },
    { label: "Política de Privacidade (LGPD)", href: "/politica-privacidade" },
  ],
};

export function FooterSection() {
  return (
    <footer className="bg-expresso text-areia">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:px-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-12">
          {/* Brand & Consultoria CTA */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-3xl font-bold tracking-wider text-areia uppercase">
                Atlas<span className="text-ouro font-light">RN</span>
              </span>
            </Link>
            <p className="mt-2 text-xs tracking-widest uppercase text-ouro font-semibold">
              Inteligência Imobiliária Potiguar
            </p>
            <p className="mt-4 max-w-sm text-xs md:text-sm leading-relaxed text-areia/75 font-light">
              Plataforma independente de consultoria patrimonial, análise de dados de solo e valuation preditivo para o mercado de alto padrão no Rio Grande do Norte.
            </p>

            {/* WhatsApp Consultant Trigger */}
            <div className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ouro text-expresso font-semibold text-xs uppercase tracking-wider hover:bg-areia transition-all shadow-md group cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>Fale com um consultor no WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Relatórios & Artigos */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-ouro">
              Estudos & Relatórios
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.artigos.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-areia/75 transition-colors hover:text-ouro"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institucional & LGPD */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-ouro">
              Navegação & Legal
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.atlas.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs text-areia/75 transition-colors hover:text-ouro"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Atendimento & Cobertura */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-ouro">
              Área de Atuação
            </h4>
            <p className="text-xs text-areia/75 leading-relaxed mb-4 font-light">
              Natal (Capim Macio, Lagoa Nova, Ponta Negra), Parnamirim (Cajupiranga) e Litoral Sul (Cotovelo, Pirangi).
            </p>
            <div className="flex items-center gap-1.5 text-xs text-atlantico bg-creme/10 p-2.5 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-ouro" />
              <span className="text-[11px] text-areia/80 font-medium">LGPD 100% em conformidade</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto px-6 py-6 md:px-12">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row text-xs text-areia/60">
          <p>© 2026 ATLAS RN – Inteligência Imobiliária. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <Link href="/politica-privacidade" className="hover:text-ouro transition-colors">
              Política de Privacidade (LGPD)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
