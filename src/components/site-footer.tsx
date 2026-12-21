import { BrandMark } from "@/components/brand-mark";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#2a2a2a] bg-[#0d0d0d]" aria-label="Rodapé">
      <div className="page-shell py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div>
            <BrandMark />
            <p className="mt-6 max-w-sm text-[0.9rem] leading-8 text-[#a9a298]">
              Barbearia em Castelo Branco. Atenção ao detalhe em cada corte.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-[0.68rem] font-bold tracking-[0.2em] uppercase text-[#8f887e]">Navegação</p>
              <ul className="mt-4 space-y-3">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-[0.9rem] text-[#d6cfc4] transition-colors hover:text-[#c8a46a]">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.68rem] font-bold tracking-[0.2em] uppercase text-[#8f887e]">Contactos</p>
              <ul className="mt-4 space-y-3 text-[0.9rem] leading-7 text-[#d6cfc4]">
                <li>
                  <a href={site.phoneHref} className="transition-colors hover:text-[#c8a46a]">{site.phoneDisplay}</a>
                </li>
                <li className="text-[#a9a298]">{site.addressShort}</li>
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#c8a46a]">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#252525] pt-6 text-[0.76rem] text-[#8a847b] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. Todos os direitos reservados.</p>
          <p>Castelo Branco, Portugal</p>
        </div>
      </div>
    </footer>
  );
}
