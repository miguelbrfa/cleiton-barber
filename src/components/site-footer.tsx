import { BrandMark } from "@/components/brand-mark";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#2a2a2a] bg-[#0d0d0d]" aria-label="Rodapé">
      <div className="page-shell pb-10 pt-9 lg:pb-12 lg:pt-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr_1fr] lg:gap-10">
          <div>
            <BrandMark />
            <p className="text-[0.85rem] leading-relaxed text-[#a9a298]">
              Barbearia em Castelo Branco. Atenção ao detalhe em cada corte.
            </p>
          </div>

          <div>
            <p className="text-[0.68rem] font-bold tracking-[0.2em] uppercase text-[#8f887e]">Navegação</p>
            <ul className="space-y-2 text-[0.85rem] text-[#d6cfc4]">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-[#c8a46a]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.68rem] font-bold tracking-[0.2em] uppercase text-[#8f887e]">Contactos</p>
            <ul className="space-y-2 text-[0.85rem] leading-6 text-[#d6cfc4]">
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-[#c8a46a]">
                  <span className="font-bold text-[#f5f1ea]">{site.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#c8a46a]">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 border-t border-[#252525] pt-4 text-[0.7rem] text-[#8a847b] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. Todos os direitos reservados.</p>
          <p>Castelo Branco, Portugal</p>
        </div>
      </div>
    </footer>
  );
}
