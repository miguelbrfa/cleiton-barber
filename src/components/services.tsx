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
          <p className="section-lead on-light text-lg mb-8">
            Consulta os nossos serviços, preços e duração.
          </p>
        </Reveal>

        {summary && (
          <div className="mb-8 border border-[#d8d1c6] bg-[#efe8dc] px-4 py-3 text-center text-[#1a1815]" aria-live="polite">
            <p className="text-[0.72rem] font-bold tracking-[0.14em] uppercase text-[#7a5a2f]">{summary.title}</p>
            <p className="mt-1 text-sm font-medium text-[#3d352a]">{summary.lines}</p>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, i) => {
            const isSelected = selectedService === service.name;
            return (
              <Reveal key={service.name} delay={i * 40}>
                <article
                  className={`flex flex-col gap-4 border bg-white/70 p-5 sm:flex-row sm:items-center sm:justify-between transition-colors ${
                    isSelected ? "border-[#8a6535] bg-[#efe8dc]" : "border-[#ddd5c8]"
                  }`}
                >
                  <div className="min-w-0">
                    <h3 className="font-heading text-[1.1rem] font-bold tracking-[-0.02em] text-[#1a1815]">
                      {service.name}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-heading text-[1.15rem] font-bold leading-7 tracking-[-0.01em] text-[#3d352a] sm:text-[1.2rem]">
                        {service.price}
                      </span>
                      <span className="inline-flex items-baseline gap-2 text-[0.84rem] text-[#5f594f]">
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
                    className="min-h-11 w-full px-4 py-2 text-[0.74rem] sm:w-auto"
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
