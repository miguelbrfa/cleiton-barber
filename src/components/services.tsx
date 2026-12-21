import { Clock } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { Reveal } from "@/components/reveal";
import { services, site } from "@/content/site";

export function Services() {
  return (
    <section id="servicos" className="section-pad bg-[#f5f1ea] text-[#1a1815]" aria-labelledby="servicos-titulo">
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-16">
          <Reveal>
            <p className="eyebrow" style={{ color: "#8a6535" }}>
              <span className="sr-only">Secção: </span>Serviços
            </p>
            <h2 id="servicos-titulo" className="section-title on-light">
              Feito ao teu estilo.
            </h2>
            <p className="section-lead on-light">
              Serviços claros, com tempo e preço definidos para escolheres com confiança.
            </p>
            <div className="mt-8 hidden h-px w-24 bg-[#c8a46a] lg:block" aria-hidden="true" />
          </Reveal>

          <div className="divide-y divide-[#d9d1c4] border-y border-[#d9d1c4]">
            {services.map((service, i) => (
              <Reveal key={service.name} delay={i * 60}>
                <article className="group grid gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h3 className="font-heading text-[1.2rem] font-bold tracking-[-0.02em] text-[#1a1815] sm:text-[1.35rem]">
                        {service.name}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-[0.78rem] font-medium text-[#6a6359]">
                        <Clock size={13} className="text-[#8a6535]" aria-hidden="true" />
                        {service.duration}
                      </span>
                    </div>
                    <p className="mt-2 text-[1rem] font-semibold text-[#3f3a33]">{service.price}</p>
                  </div>
                  <div className="sm:justify-self-end">
                    <ActionLink
                      href={site.bookingHref}
                      variant="outline-dark"
                      className="min-h-11 px-5 py-2.5 text-[0.74rem]"
                      ariaLabel={`${service.bookingLabel} ${service.name}`}
                    >
                      {service.bookingLabel}
                    </ActionLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
