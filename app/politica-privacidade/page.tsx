import { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { FooterSection } from "@/components/sections/footer-section";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidade (LGPD) | ATLAS RN",
  description: "Política de privacidade e proteção de dados pessoais da Atlas RN em conformidade com a LGPD (Lei nº 13.709/2018).",
};

export default function PoliticaPrivacidadePage() {
  return (
    <div className="min-h-screen bg-areia text-expresso flex flex-col">
      <Header />

      <main className="grow pt-32 pb-24 px-6 md:px-12 lg:px-20 max-w-4xl mx-auto w-full">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-atlantico hover:text-ouro transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para o Início</span>
          </Link>
        </div>

        <div className="bg-creme rounded-2xl p-8 md:p-12 shadow-sm">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-atlantico font-semibold mb-4">
            <ShieldCheck className="w-4 h-4 text-ouro" />
            <span>LGPD Compliance</span>
          </div>

          <h1 className="font-serif text-3xl md:text-5xl font-bold text-expresso mb-6">
            Política de Privacidade e Proteção de Dados
          </h1>

          <p className="text-xs text-[#6B5E52] uppercase tracking-wider mb-8 pb-4">
            Última atualização: Agosto de 2026 • Atlas RN Inteligência Imobiliária
          </p>

          <div className="prose prose-lg max-w-none text-expresso/85 space-y-6 text-sm md:text-base leading-relaxed font-light">
            <section>
              <h2 className="font-serif text-xl md:text-2xl font-bold text-expresso mb-3">
                1. Compromisso com a Privacidade
              </h2>
              <p>
                A <strong>ATLAS RN – Inteligência Imobiliária</strong> tem o compromisso de proteger a privacidade e a segurança dos dados pessoais de todos os nossos clientes, investidores e leitores. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações de acordo com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 - LGPD).
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl md:text-2xl font-bold text-expresso mb-3">
                2. Coleta de Dados Pessoais
              </h2>
              <p>
                Coletamos dados pessoais estritamente necessários para a prestação de nossos serviços de inteligência imobiliária, consultoria patrimonial e envio de relatórios de mercado. Os dados coletados através de nossos formulários incluem:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Nome Completo;</li>
                <li>Endereço de E-mail;</li>
                <li>Número de telefone / WhatsApp;</li>
                <li>Bairro ou região de interesse de investimento imobiliário.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl md:text-2xl font-bold text-expresso mb-3">
                3. Finalidade do Tratamento de Dados
              </h2>
              <p>
                Os dados pessoais fornecidos são utilizados para:
              </p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Envio de relatórios estratégicos, estudos de mercado e edições da Atlas Insights;</li>
                <li>Atendimento a solicitações de consultoria e curadoria imobiliária personalizada;</li>
                <li>Comunicação direta via WhatsApp ou e-mail sobre oportunidade de ativos de alto padrão;</li>
                <li>Cumprimento de obrigações legais e regulatórias.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl md:text-2xl font-bold text-expresso mb-3">
                4. Segurança e Armazenamento
              </h2>
              <p>
                Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados contra acessos não autorizados, perda, destruição ou alteração. Seus dados não são vendidos, alugados ou compartilhados com terceiros para fins comerciais não relacionados às atividades da Atlas RN.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl md:text-2xl font-bold text-expresso mb-3">
                5. Seus Direitos sob a LGPD
              </h2>
              <p>
                Como titular dos dados, você tem direito a confirmar a existência de tratamento, acessar seus dados, solicitar a correção de dados incompletos ou inexatos, ou revogar o seu consentimento a qualquer momento.
              </p>
            </section>

            <section className="pt-4">
              <h2 className="font-serif text-xl md:text-2xl font-bold text-expresso mb-3">
                6. Contato do Encarregado de Dados (DPO)
              </h2>
              <p>
                Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato conosco através do e-mail <span className="font-semibold text-atlantico">privacidade@atlasrn.com.br</span> ou via WhatsApp com nossos consultores.
              </p>
            </section>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
}
