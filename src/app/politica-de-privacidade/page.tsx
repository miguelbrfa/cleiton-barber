import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de privacidade e cookies do site do Cleiton Barber em Castelo Branco.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PoliticaPage() {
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
        <h1 className="section-title">Política de Privacidade</h1>
        <div className="mt-8 space-y-6 text-[0.95rem] leading-8 text-[#cfc8bc]">
          <p>
            Em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD), explicamos como tratamos os
            teus dados pessoais.
          </p>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Responsável pelo tratamento</h2>
            <p className="mt-2">
              {site.name}
              {site.legal.nif ? `, NIF ${site.legal.nif}` : ""}, com morada em {site.address}. Contacto:{" "}
              <a href={site.emailHref} className="text-[#c8a46a] underline underline-offset-4">
                {site.email}
              </a>{" "}
              ou {site.phoneDisplay}.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Dados que tratamos</h2>
            <p className="mt-2">
              Este site não tem formulários nem cria contas. Tratamos apenas os dados que nos dás quando nos
              contactas por telefone, WhatsApp, email ou Instagram (por exemplo, nome, contacto e serviço
              pretendido), para responder ao teu pedido e gerir a marcação.
            </p>
            <p className="mt-3">
              As marcações online são feitas através do serviço externo Setmore, que atua como fornecedor de
              reservas e trata os dados necessários à marcação na sua própria política de privacidade.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Fundamento legal</h2>
            <p className="mt-2">
              O tratamento baseia-se no teu consentimento, na execução do serviço de barbearia e no cumprimento de
              obrigações legais.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Conservação</h2>
            <p className="mt-2">
              Guardamos os dados apenas durante o tempo necessário para responder ao pedido e cumprir as obrigações
              legais, nomeadamente fiscais.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Os teus direitos</h2>
            <p className="mt-2">
              Podes pedir acesso, correção, apagamento, limitação ou portabilidade dos teus dados, e opor-te ao
              tratamento. Para exercer estes direitos, contacta-nos por email. Podes ainda reclamar junto da
              Comissão Nacional de Proteção de Dados (CNPD).
            </p>
          </div>
          <div>
            <h2 className="font-heading text-[1.2rem] font-bold text-[#f5f1ea]">Cookies e terceiros</h2>
            <p className="mt-2">
              Este site usa apenas armazenamento local essencial (para guardar preferências de navegação e o aviso
              de cookies). Na secção de localização incorporamos um mapa do Google e ligações para Google Maps,
              Waze, Apple Maps, WhatsApp, Instagram e Setmore. Ao usares estes serviços, aplicam-se as políticas
              desses fornecedores.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
