import { ArrowUpRight, MapPin, Phone, Instagram, Clock } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { Reveal } from "@/components/reveal";
import { contact, site } from "@/content/site";

export function Contact() {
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

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ActionLink href={site.mapsQuery} variant="primary" external>
                {contact.directionsLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </ActionLink>
              <ActionLink href={site.phoneHref} variant="outline">
                <Phone size={16} aria-hidden="true" />
                {contact.callLabel}
              </ActionLink>
              <ActionLink href={site.instagram} variant="outline" external>
                <Instagram size={16} aria-hidden="true" />
                {contact.instagramLabel}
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
                      className="mt-2 inline-block text-[1.15rem] font-semibold tracking-[-0.01em] text-[#f5f1ea] transition-colors hover:text-[#c8a46a]"
                    >
                      {site.phoneDisplay}
                    </a>
                    <p className="mt-2 text-[0.84rem] leading-7 text-[#a8a196]">
                      Liga para marcar o teu horário.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 border-t border-[#2f2f2f] pt-7">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4a3f30] text-[#c8a46a]" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-[#8f887e]">Horário</p>
                    <dl className="mt-3 space-y-2">
                      {site.hours.map((h) => (
                        <div key={h.label} className="flex items-baseline justify-between gap-4 text-[0.9rem]">
                          <dt className="text-[#cfc8bc]">{h.label}</dt>
                          <dd className="text-[#9f988d]">{h.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-4 text-[0.8rem] leading-7 text-[#8f887e]">{site.hoursNote}</p>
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
