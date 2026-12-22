"use client";

import { Clock } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { Reveal } from "@/components/reveal";
import { services } from "@/content/site";

function usePreference() {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams(window.location.search);
  return params.get("pref") || "";
}

function formatServicePreference(pref: string) {
  if (!pref.startsWith("service:")) return null;
  const [name, price, duration] = pref.replace("service:", "").split("|");
  return [name, price, duration].filter(Boolean).join(" — ");
}

export function Services() {
  const preference = usePreference();

  const updatePreference = (service: (typeof services)[0]) => {
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.set("pref", `service:${service.name}|${service.price}|${service.duration}|${service.bookingLabel}`);
    const newUrl = `${window.location.pathname}?${searchParams.toString()}#localizacao`;
    window.history.replaceState(null, "", newUrl);
  };

  const displayPreference = formatServicePreference(preference);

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

        {displayPreference && (
          <div className="mb-8 border border-[#d8d1c6] bg-[#efe8dc] px-4 py-3 text-center text-[#1a1815]">
            <p className="text-[0.72rem] font-bold tracking-[0.14em] uppercase text-[#7a5a2f]">Serviço selecionado</p>
            <p className="mt-1 text-sm font-medium text-[#3d352a]">{displayPreference}</p>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.name} delay={i * 40}>
              <article className="flex flex-col gap-4 border border-[#ddd5c8] bg-white/70 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h3 className="font-heading text-[1.1rem] font-bold tracking-[-0.02em] text-[#1a1815]">
                    {service.name}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.84rem] text-[#5f594f]">
                    <span className="font-semibold text-[#3d352a]">{service.price}</span>
                    <span className="inline-flex items-center gap-2">
                      <Clock size={13} className="text-[#8a6535]" aria-hidden="true" />
                      <span>{service.duration}</span>
                    </span>
                  </div>
                </div>
                <ActionLink
                  href="#localizacao"
                  onClick={() => updatePreference(service)}
                  variant="outline-dark"
                  className="min-h-11 w-full px-4 py-2 text-[0.74rem] sm:w-auto"
                  ariaLabel={`Marcar ${service.name}`}
                >
                  {service.bookingLabel}
                </ActionLink>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
