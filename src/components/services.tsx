"use client";

import { Clock } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { describePreference, selectedServiceName, usePreference } from "@/components/preference-context";
import { Reveal } from "@/components/reveal";
import { services } from "@/content/site";

export function Services() {
  const { preference, setPreference } = usePreference();
  const selectedService = selectedServiceName(preference);
  const summary = describePreference(preference);

  return (
    <section id="servicos" className="section-pad bg-[#f5f1ea] text-[#1a1815]" aria-labelledby="servicos-titulo">
      <div className="page-shell">
        <Reveal>
          <h2 id="servicos-titulo" className="section-title on-light mb-4">
            Feito ao teu estilo.
          </h2>
          <p className="section-lead on-light text-lg mb-6 sm:mb-8">
            Consulta os nossos serviços, preços e duração.
          </p>
        </Reveal>

        {summary && (
          <div className="mb-8 border border-[#d8d1c6] bg-[#efe8dc] px-4 py-3 text-center text-[#1a1815]" aria-live="polite">
            <p className="text-[0.72rem] font-bold tracking-[0.14em] uppercase text-[#7a5a2f]">{summary.title}</p>
            <p className="mt-1 text-sm font-medium text-[#3d352a]">{summary.lines}</p>
          </div>
        )}

        <div className="grid gap-3 md:grid-cols-2 md:gap-4">
          {services.map((service, i) => {
            const isSelected = selectedService === service.name;
            return (
              <Reveal key={service.name} delay={i * 40}>
                <article
                  className={`flex items-center justify-between gap-3 border bg-white/70 p-4 transition-colors sm:gap-4 sm:p-5 ${
                    isSelected ? "border-[#8a6535] bg-[#efe8dc]" : "border-[#ddd5c8]"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-[1rem] font-bold leading-snug tracking-[-0.02em] text-[#1a1815] sm:text-[1.1rem]">
                      {service.name}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:mt-2 sm:gap-x-4">
                      <span className="font-heading text-[1.05rem] font-bold leading-6 tracking-[-0.01em] text-[#3d352a] sm:text-[1.2rem] sm:leading-7">
                        {service.price}
                      </span>
                      <span className="inline-flex items-baseline gap-1.5 text-[0.78rem] text-[#5f594f] sm:gap-2 sm:text-[0.84rem]">
                        <Clock size={13} className="translate-y-[1px] text-[#8a6535]" aria-hidden="true" />
                        <span>{service.duration}</span>
                      </span>
                    </div>
                  </div>
                  <ActionLink
                    href="#localizacao"
                    onClick={(e) => {
                      e.preventDefault();
                      setPreference(
                        `service:${service.name}|${service.price}|${service.duration}|${service.bookingLabel}`,
                        { href: "#localizacao", scrollToTarget: true }
                      );
                    }}
                    aria-current={isSelected ? "true" : undefined}
                    variant="outline-dark"
                    className="min-h-11 shrink-0 px-4 py-2 text-[0.68rem] sm:min-h-11 sm:text-[0.74rem]"
                    ariaLabel={`Marcar ${service.name}`}
                  >
                    {service.bookingLabel}
                  </ActionLink>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
