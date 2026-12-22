"use client";

import { ArrowUpRight, Clock, Instagram, MapPin, Phone } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { Reveal } from "@/components/reveal";
import { contact, site } from "@/content/site";

function usePreference() {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams(window.location.search);
  return params.get("pref") || "";
}

function formatPreference(pref: string) {
  const parts = pref.split("|");
  if (parts[0]?.startsWith("service:")) {
    const name = parts[0].replace("service:", "");
    return `${name} — ${parts[1] ?? ""} — ${parts[2] ?? ""}`.trim();
  }
  if (parts[0]?.startsWith("team:")) {
    const name = parts[0].replace("team:", "");
    return `${name} — ${parts[1] ?? ""}`.trim();
  }
  return pref;
}

const allHoursFilled = site.hours.every((h) => h.value !== "A preencher");

export function Contact() {
  const preference = usePreference();
  const hasPreference = preference !== "";

  return (
    <section id="localizacao" className="section-pad bg-[#111111]" aria-labelledby="localizacao-titulo">
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:gap-16">
          <Reveal>
            <p className="eyebrow">{contact.eyebrow}</p>
            <h2 id="localizacao-titulo" className="section-title">
              {contact.title}
            </h2>
            <p className="section-lead">{contact.text}</p>

            {hasPreference && (
              <div className="mt-6 border border-[#3a3328] bg-[#181714] px-4 py-3">
                <p className="text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#c8a46a]">Preferência guardada</p>
                <p className="mt-1 text-[0.92rem] text-[#f5f1ea]">{formatPreference(preference)}</p>
                <p className="mt-1 text-[0.78rem] text-[#a8a196]">Indica esta escolha quando ligares.</p>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ActionLink href={site.phoneHref} variant="primary" className="min-h-12">
                <Phone size={18} aria-hidden="true" />
                <span>{contact.callLabel}</span>
              </ActionLink>
              <ActionLink href={site.mapsQuery} variant="outline" external className="min-h-12 gap-2">
                <MapPin size={18} aria-hidden="true" />
                <span>{contact.directionsLabel}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </ActionLink>
            </div>

            <div className="mt-3">
              <ActionLink href={site.instagram} variant="outline" external className="min-h-11 gap-2">
                <Instagram size={18} aria-hidden="true" />
                <span>{contact.instagramLabel}</span>
              </ActionLink>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-[#2f2f2f] bg-[#181818] p-7 sm:p-8">
              <div className="space-y-7">
                <div className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4a3f30] text-[#c8a46a]" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-[#8f887e]">Morada</p>
                    <p className="mt-2 text-[0.98rem] leading-8 text-[#e7e0d5]">{site.address}</p>
                  </div>
                </div>

                <div className="flex gap-4 border-t border-[#2f2f2f] pt-7">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4a3f30] text-[#c8a46a]" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-[#8f887e]">Telefone</p>
                    <a
                      href={site.phoneHref}
                      className={`mt-2 inline-block text-[1.15rem] font-semibold tracking-[-0.01em] text-[#f5f1ea] transition-colors hover:text-[#c8a46a] ${hasPreference ? "underline decoration-[#c8a46a] underline-offset-4" : ""}`}
                    >
                      {site.phoneDisplay}
                    </a>
                    <p className="mt-2 text-[0.84rem] leading-7 text-[#a8a196]">
                      Liga para consultar preços, horários e reservar o serviço.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 border-t border-[#2f2f2f] pt-7">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4a3f30] text-[#c8a46a]" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-[#8f887e]">Horário</p>
                    {allHoursFilled ? (
                      <>
                        <dl className="mt-3 space-y-2">
                          {site.hours.map((h) => (
                            <div key={h.label} className="flex items-baseline justify-between gap-4 text-[0.9rem]">
                              <dt className="text-[#cfc8bc]">{h.label}</dt>
                              <dd className="text-[#9f988d]">{h.value}</dd>
                            </div>
                          ))}
                        </dl>
                        <p className="mt-4 text-[0.8rem] leading-7 text-[#8f887e]">{site.hoursNote}</p>
                      </>
                    ) : (
                      <p className="mt-3 text-[0.9rem] leading-7 text-[#a8a196]">
                        Consulta os horários disponíveis por telefone.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
