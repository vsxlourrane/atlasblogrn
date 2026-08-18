"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { Download, CheckCircle, Mail, User, Phone, MapPin, ShieldCheck, Lock } from "lucide-react";

interface LeadMagnetFormProps {
  postTitle?: string;
}

export function LeadMagnetForm({ postTitle }: LeadMagnetFormProps) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [bairro, setBairro] = useState("Capim Macio");
  const [lgpdConsent, setLgpdConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  
  const fone = "5584991920773"; 

  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!nome || !email || !whatsapp) {
      setErrorMsg("Por favor, preencha todos os campos obrigatórios.");
      return;
    }
    if (!lgpdConsent) {
      setErrorMsg("Você precisa aceitar os termos da Política de Privacidade (LGPD) para prosseguir.");
      return;
    }

    setErrorMsg("");
    setIsSubmitting(true);

   
    const msg = `Olá! Meu nome é ${nome} (${email}). Gostaria de solicitar o Relatório de Tendências Imobiliárias do RN 2026 para a região de ${bairro}. Seguem meus dados para contato: WhatsApp: ${whatsapp}.`;
    
  
    window.open(`https://wa.me/${fone}?text=${encodeURIComponent(msg)}`, "_blank");

 
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  }, [nome, email, whatsapp, bairro, lgpdConsent]);

  return (
    <div className="bg-expresso text-areia rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-ouro/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-atlantico/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-ouro/20 text-ouro text-xs uppercase tracking-widest font-semibold mb-4">
          <ShieldCheck className="w-4 h-4" />
          <span>Exclusivo para Investidores</span>
        </div>

        <h3 className="font-serif text-2xl md:text-4xl font-bold tracking-tight text-areia mb-3">
          Relatório de Tendências Imobiliárias do RN 2026
        </h3>
        <p className="text-sm md:text-base text-areia/75 font-light leading-relaxed mb-8">
          Receba nosso estudo exclusivo sobre curva de valorização patrimonial, escassez de terrenos e projeções de liquidez no Rio Grande do Norte.
        </p>

        {submitted ? (
          <div className="bg-creme text-expresso rounded-xl p-8 text-center">
            <CheckCircle className="w-12 h-12 text-atlantico mx-auto mb-3" />
            <h4 className="font-serif text-2xl font-bold text-expresso mb-2">
              Solicitação Confirmada, {nome}!
            </h4>
            <p className="text-sm text-expresso/80 max-w-md mx-auto leading-relaxed mb-4">
              Já abrimos o WhatsApp para você! Agora é só enviar a mensagem que preparamos com seus dados. O link de download do relatório será enviado pelo consultor no seu chat do WhatsApp.
            </p>
            <button
              onClick={() => { setSubmitted(false); setNome(""); setEmail(""); setWhatsapp(""); setLgpdConsent(false); }}
              className="text-xs uppercase tracking-wider font-bold text-bronze hover:text-expresso transition-colors underline cursor-pointer"
            >
              Cadastrar outro investidor
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
            {errorMsg && (
              <div className="bg-red-900/40 border border-red-500/50 text-red-200 text-xs p-3 rounded-lg">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nome Completo */}
              <div>
                <label htmlFor="lead-name" className="block text-xs uppercase tracking-wider font-medium text-ouro mb-2">
                  Nome Completo *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-ouro/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Ex: Roberto Alencar"
                    className="w-full bg-[#1C140E] border border-bronze/40 rounded-lg py-3 pl-10 pr-4 text-sm text-areia placeholder-areia/40 focus:outline-none focus:border-ouro focus:ring-1 focus:ring-ouro transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="lead-email" className="block text-xs uppercase tracking-wider font-medium text-ouro mb-2">
                  E-mail Profissional *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-ouro/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="roberto@empresa.com.br"
                    className="w-full bg-[#1C140E] border border-bronze/40 rounded-lg py-3 pl-10 pr-4 text-sm text-areia placeholder-areia/40 focus:outline-none focus:border-ouro focus:ring-1 focus:ring-ouro transition-colors"
                  />
                </div>
              </div>

              {/* WhatsApp */}
              <div>
                <label htmlFor="lead-whatsapp" className="block text-xs uppercase tracking-wider font-medium text-ouro mb-2">
                  WhatsApp (com DDD) *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-ouro/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="lead-whatsapp"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="(84) 99999-9999"
                    className="w-full bg-[#1C140E] border border-bronze/40 rounded-lg py-3 pl-10 pr-4 text-sm text-areia placeholder-areia/40 focus:outline-none focus:border-ouro focus:ring-1 focus:ring-ouro transition-colors"
                  />
                </div>
              </div>

              {/* Bairro de Interesse */}
              <div>
                <label htmlFor="lead-bairro" className="block text-xs uppercase tracking-wider font-medium text-ouro mb-2">
                  Bairro / Região de Interesse
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-ouro/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="lead-bairro"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    className="w-full bg-[#1C140E] border border-bronze/40 rounded-lg py-3 pl-10 pr-4 text-sm text-areia focus:outline-none focus:border-ouro focus:ring-1 focus:ring-ouro transition-colors appearance-none cursor-pointer"
                  >
                    <option value="Capim Macio">Capim Macio</option>
                    <option value="Lagoa Nova">Lagoa Nova</option>
                    <option value="Ponta Negra">Ponta Negra</option>
                    <option value="Nova Parnamirim">Nova Parnamirim</option>
                    <option value="Cajupiranga">Cajupiranga</option>
                    <option value="Cotovelo">Cotovelo</option>
                    <option value="Pirangi">Pirangi</option>
                    <option value="Outro">Outra região do RN</option>
                  </select>
                </div>
              </div>
            </div>

            {/* LGPD Consent Checkbox */}
            <div className="mt-2 flex items-start gap-3">
              <input
                id="lgpd-checkbox"
                type="checkbox"
                required
                checked={lgpdConsent}
                onChange={(e) => setLgpdConsent(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-bronze bg-[#1C140E] text-ouro focus:ring-ouro cursor-pointer"
              />
              <label htmlFor="lgpd-checkbox" className="text-xs text-areia/75 leading-normal cursor-pointer">
                Li e concordo com a{" "}
                <Link href="/politica-privacidade" target="_blank" className="text-ouro underline hover:text-areia">
                  Política de Privacidade (LGPD)
                </Link>{" "}
                e autorizo a Atlas RN a enviar relatórios imobiliários.
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-4 w-full bg-ouro hover:bg-[#D4AF60] text-expresso font-semibold text-sm uppercase tracking-wider py-4 px-6 rounded-lg transition-all shadow-lg flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-70"
            >
              {isSubmitting ? (
                <span>Processando Solicitação...</span>
              ) : (
                <>
                  <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                  <span>Baixar Relatório de Tendências Imobiliárias do RN 2026</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-areia/50 text-center mt-1">
              <Lock className="w-3 h-3 text-ouro" />
              <span>Seus dados estão protegidos sob sigilo corporativo conforme a LGPD.</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
