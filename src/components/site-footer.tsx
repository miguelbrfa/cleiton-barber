import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#2a2a2a] bg-[#0d0d0d]" aria-label="Rodapé">
      <div className="page-shell pb-10 pt-9 lg:pb-12 lg:pt-10">
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 min-[360px]:grid-cols-2 min-[360px]:gap-y-7 lg:grid-cols-[1fr_1fr_1fr] lg:gap-10">
          <div className="min-[360px]:col-span-2 lg:col-span-1">
            <BrandMark />
            <p className="mt-2 text-[0.85rem] leading-relaxed text-[#a9a298]">
              Barbearia em Castelo Branco. Atenção ao detalhe em cada corte.
            </p>
            <p className="mt-3 text-[0.85rem] leading-relaxed text-[#a9a298]">
              {site.addressShort}
            </p>
          </div>

          <div>
            <p className="text-[0.68rem] font-bold tracking-[0.2em] uppercase text-[#8f887e]">Navegação</p>
            <ul className="mt-2 space-y-1 text-[0.78rem] text-[#d6cfc4] sm:text-[0.85rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-block py-1 transition-colors hover:text-[#c8a46a]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.68rem] font-bold tracking-[0.2em] uppercase text-[#8f887e]">Contactos</p>
            <ul className="mt-2 space-y-1 text-[0.72rem] leading-6 text-[#d6cfc4] sm:text-[0.85rem]">
              <li>
                <a href={site.phoneHref} className="inline-block py-1 transition-colors hover:text-[#c8a46a]">
                  <span className="font-bold text-[#f5f1ea]">{site.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="inline-block py-1 transition-colors hover:text-[#c8a46a]">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-block py-1 transition-colors hover:text-[#c8a46a]">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-block py-1 transition-colors hover:text-[#c8a46a]">
                  Marcar online
                </a>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-block py-1 transition-colors hover:text-[#c8a46a]">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-1 border-t border-[#252525] pt-4 text-[0.72rem] text-[#8a847b] sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:pt-5">
          <p>
            © {year} {site.name}. Todos os direitos reservados.
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/politica-de-privacidade" className="inline-block py-1 transition-colors hover:text-[#c8a46a]">
              Política de Privacidade
            </Link>
            <Link href="/termos" className="inline-block py-1 transition-colors hover:text-[#c8a46a]">
              Termos e Condições
            </Link>
            <a href={site.legal.livroReclamacoes} target="_blank" rel="noopener noreferrer" className="inline-block py-1 transition-colors hover:text-[#c8a46a]">
              Livro de Reclamações
            </a>
            {site.legal.nif ? <span>NIF: {site.legal.nif}</span> : null}
          </p>
        </div>
      </div>
    </footer>
  );
}
