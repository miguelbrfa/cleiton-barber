import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Termos e Condições",
  description: "Termos e condições de utilização do site e dos serviços do Cleiton Barber em Castelo Branco.",
  alternates: { canonical: "/termos" },
};

export default function TermosPage() {
  return (
    <section className="section-pad bg-[#111111]">
      <div className="page-shell max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[0.78rem] font-semibold tracking-[0.1em] uppercase text-[#c8a46a] transition-colors hover:text-[#d8bc8b]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Voltar ao início
        </Link>
        <h1 className="section-title">Termos e Condições</h1>
        <div className="mt-8 space-y-6 text-[0.95rem] leading-8 text-[#cfc8bc]">
          <p>
            Este site pertence a {site.name}, barbearia em Castelo Branco. Ao usar o site, aceitas estes termos.
          </p>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Marcações</h2>
            <p className="mt-2">
              As marcações online são feitas na plataforma Setmore. As regras de remarcação e cancelamento são
              definidas nessa plataforma. Também atendemos por ordem de chegada, sem marcação.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Preços e serviços</h2>
            <p className="mt-2">
              Os preços e tempos indicados no site são informativos e podem mudar sem aviso prévio. Confirma sempre
              o preço final antes do serviço.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Conteúdo</h2>
            <p className="mt-2">
              As fotografias, textos e marca apresentados são propriedade de {site.name} ou usados com autorização.
              Não podes copiar ou reutilizar o conteúdo sem autorização.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Reclamações</h2>
            <p className="mt-2">
              Podes apresentar reclamação no{" "}
              <a
                href={site.legal.livroReclamacoes}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c8a46a] underline underline-offset-4"
              >
                Livro de Reclamações eletrónico
              </a>
              . Para qualquer questão, contacta-nos por telefone ou email.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Lei aplicável</h2>
            <p className="mt-2">Aplica-se a lei portuguesa. Para litígios de consumo, podes usar as entidades de resolução alternativa de litígios competentes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
