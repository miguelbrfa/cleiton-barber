"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Share2,
} from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { OpeningStatus } from "@/components/opening-status";
import { describePreference, usePreference } from "@/components/preference-context";
import { Reveal } from "@/components/reveal";
import { contact, site } from "@/content/site";
import { formatDayHours, lisbonNow } from "@/lib/opening-hours";

export function Contact() {
  const { preference, navigateTo, clearPreference } = usePreference();
  const summary = describePreference(preference);
  const [copied, setCopied] = useState(false);
  const [today, setToday] = useState<number | null>(null);
  const copiedTimer = useRef<number | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setToday(lisbonNow().weekday), 0);
    return () => {
      window.clearTimeout(id);
      if (copiedTimer.current) window.clearTimeout(copiedTimer.current);
    };
  }, []);

  const copyAddress = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(site.address);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      const area = document.createElement("textarea");
      area.value = site.address;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(area);
    }
    if (ok) {
      setCopied(true);
      if (copiedTimer.current) window.clearTimeout(copiedTimer.current);
      copiedTimer.current = window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const shareLocation = async () => {
    const data = {
      title: site.name,
      text: `${site.name} — ${site.address}`,
      url: site.mapsQuery,
    };
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(data);
        return;
      } catch {
        return;
      }
    }
    window.open(site.whatsappShareHref, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="localizacao" className="section-pad bg-[#111111]" aria-labelledby="localizacao-titulo">
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:gap-16">
          <Reveal className="min-w-0">
            <p className="eyebrow">{contact.eyebrow}</p>
            <h2 id="localizacao-titulo" className="section-title">
              {contact.title}
            </h2>
            <p className="section-lead">{contact.text}</p>

            <div className="mt-5">
              <OpeningStatus />
            </div>

            {summary && (
              <div className="mt-6 border border-[#3a3328] bg-[#181714] px-4 py-3" aria-live="polite">
                <p className="text-[0.75rem] font-bold tracking-[0.1em] uppercase text-[#c8a46a] lg:text-[0.8125rem]">{summary.title}</p>
                <p className="mt-1 text-[0.95rem] leading-7 text-[#f5f1ea]">{summary.lines}</p>
                <p className="mt-1 text-[0.8rem] leading-6 tracking-[0.01em] text-[#a8a196] lg:text-[0.875rem]">
                  Indica esta escolha ao marcar online ou por telefone.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#2f2a23] pt-3">
                  <a
                    href={summary.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(summary.href);
                    }}
                    className="inline-flex min-h-11 items-center text-[0.8rem] font-semibold leading-6 tracking-[0.01em] text-[#c8a46a] underline decoration-[#c8a46a]/50 underline-offset-4 transition-colors hover:text-[#d8bc8b] lg:text-[0.875rem]"
                  >
                    Alterar escolha
                  </a>
                  <button
                    type="button"
                    onClick={clearPreference}
                    className="inline-flex min-h-11 items-center text-[0.8rem] font-medium leading-6 tracking-[0.01em] text-[#a8a196] underline decoration-[#a8a196]/40 underline-offset-4 transition-colors hover:text-[#f5f1ea] lg:text-[0.875rem]"
                  >
                    Limpar preferência
                  </button>
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:gap-3">
              <ActionLink href={site.bookingUrl} variant="primary" external className="h-12 w-full">
                <Clock size={18} aria-hidden="true" />
                <span>{contact.onlineLabel}</span>
              </ActionLink>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <ActionLink href={site.phoneHref} variant="outline" className="min-h-12 w-full gap-2 px-3 py-2.5 text-[0.66rem] leading-tight tracking-[0.04em] sm:text-[0.72rem]">
                  <Phone size={16} aria-hidden="true" className="shrink-0" />
                  <span>{contact.callLabel}</span>
                </ActionLink>
                <ActionLink href={site.whatsappHref} variant="outline" external className="min-h-12 w-full gap-2 px-3 py-2.5 text-[0.66rem] leading-tight tracking-[0.04em] sm:text-[0.72rem]">
                  <MessageCircle size={16} aria-hidden="true" className="shrink-0" />
                  <span>{contact.whatsappLabel}</span>
                </ActionLink>
                <ActionLink href={site.directionsHref} variant="outline" external className="min-h-12 w-full gap-2 px-3 py-2.5 text-[0.66rem] leading-tight tracking-[0.04em] sm:text-[0.72rem]">
                  <Navigation size={16} aria-hidden="true" className="shrink-0" />
                  <span>{contact.directionsLabel}</span>
                </ActionLink>
                <ActionLink href={site.instagram} variant="outline" external className="min-h-12 w-full gap-2 px-3 py-2.5 text-[0.66rem] leading-tight tracking-[0.04em] sm:text-[0.72rem]">
                  <Instagram size={16} aria-hidden="true" className="shrink-0" />
                  <span>{contact.instagramLabel}</span>
                </ActionLink>
                <button
                  type="button"
                  onClick={copyAddress}
                  aria-live="polite"
                  className="btn btn-outline min-h-12 w-full gap-2 px-3 py-2.5 text-[0.66rem] leading-tight tracking-[0.04em] sm:text-[0.72rem]"
                >
                  {copied ? <Check size={16} aria-hidden="true" className="shrink-0" /> : <Copy size={16} aria-hidden="true" className="shrink-0" />}
                  <span>{copied ? "Morada copiada" : "Copiar morada"}</span>
                </button>
                <button
                  type="button"
                  onClick={shareLocation}
                  className="btn btn-outline min-h-12 w-full gap-2 px-3 py-2.5 text-[0.66rem] leading-tight tracking-[0.04em] sm:text-[0.72rem]"
                >
                  <Share2 size={16} aria-hidden="true" className="shrink-0" />
                  <span>Partilhar</span>
                </button>
                <ActionLink href={site.emailHref} variant="outline" className="min-h-12 w-full gap-2 px-3 py-2.5 text-[0.66rem] leading-tight tracking-[0.04em] sm:text-[0.72rem]">
                  <Mail size={16} aria-hidden="true" className="shrink-0" />
                  <span>Email</span>
                </ActionLink>
                <ActionLink href={site.wazeHref} variant="outline" external className="min-h-12 w-full gap-2 px-3 py-2.5 text-[0.66rem] leading-tight tracking-[0.04em] sm:text-[0.72rem]">
                  <Navigation size={16} aria-hidden="true" className="shrink-0" />
                  <span>Waze</span>
                </ActionLink>
                <ActionLink href={site.appleMapsHref} variant="outline" external className="min-h-12 col-span-2 w-full gap-2 px-3 py-2.5 text-[0.66rem] leading-tight tracking-[0.04em] sm:col-span-1 sm:text-[0.72rem]">
                  <MapPin size={16} aria-hidden="true" className="shrink-0" />
                  <span>Apple Maps</span>
                </ActionLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="min-w-0">
            <div className="mb-6 overflow-hidden border border-[#2f2f2f] bg-[#181818]">
              <iframe
                title={`Mapa de localização de ${site.name}`}
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-[20rem] w-full grayscale-[0.25] contrast-[1.05] sm:h-[22rem]"
              />
              <a
                href={site.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 border-t border-[#2f2f2f] px-4 py-3 text-[0.78rem] font-semibold tracking-[0.04em] text-[#c8a46a] transition-colors hover:text-[#d8bc8b]"
              >
                <span>Traçar rota até à barbearia</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="border border-[#2f2f2f] bg-[#181818] p-4 sm:p-8">
              <div className="space-y-5 sm:space-y-7">
                <div className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4a3f30] text-[#c8a46a]" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-[#8f887e]">Morada</p>
                    <p className="mt-2 text-[0.98rem] leading-8 text-[#e7e0d5]">{site.address}</p>
                  </div>
                </div>

                <div className="flex gap-3 border-t border-[#2f2f2f] pt-5 sm:gap-4 sm:pt-7">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4a3f30] text-[#c8a46a]" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-[#8f887e]">Telefone e email</p>
                    <a
                      href={site.phoneHref}
                      className="mt-2 inline-block text-[1.15rem] font-semibold tracking-[-0.01em] text-[#f5f1ea] transition-colors hover:text-[#c8a46a]"
                    >
                      {site.phoneDisplay}
                    </a>
                    <p className="mt-1">
                      <a
                        href={site.emailHref}
                        className="text-[0.9rem] text-[#cfc8bc] underline decoration-[#cfc8bc]/30 underline-offset-4 transition-colors hover:text-[#c8a46a]"
                      >
                        {site.email}
                      </a>
                    </p>
                    <p className="mt-2 text-[0.84rem] leading-7 text-[#a8a196]">
                      Liga para tirar dúvidas ou envia email. Para marcar, usa o botão de marcação online.
                    </p>
                  </div>
                </div>

                <div className="flex gap-2.5 border-t border-[#2f2f2f] pt-5 sm:gap-4 sm:pt-7">
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#4a3f30] text-[#c8a46a] sm:h-10 sm:w-10" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-[#8f887e]">Horário</p>
                    <dl className="mt-3 space-y-2">
                      {site.hours.map((h) => {
                        const isToday = today === h.day;
                        return (
                          <div
                            key={h.day}
                            className={`flex items-center justify-between gap-1.5 text-[0.74rem] sm:gap-4 sm:text-[0.9rem] ${
                              isToday ? "text-[#f5f1ea]" : ""
                            }`}
                          >
                            <dt className={`flex items-center gap-1 whitespace-nowrap sm:gap-1.5 ${isToday ? "font-semibold text-[#f5f1ea]" : "text-[#cfc8bc]"}`}>
                              {h.label}
                              {isToday ? (
                                <span className="rounded-full border border-[#4a3f30] px-1 py-0.5 text-[0.5rem] font-bold tracking-[0.08em] uppercase text-[#c8a46a] sm:px-1.5 sm:text-[0.55rem]">
                                  Hoje
                                </span>
                              ) : null}
                            </dt>
                            <dd className={`whitespace-nowrap ${h.open ? (isToday ? "text-[#e7e0d5]" : "text-[#9f988d]") : "text-[#9f988d]"}`}>
                              {formatDayHours(h)}
                            </dd>
                          </div>
                        );
                      })}
                    </dl>
                    <p className="mt-3 text-[0.78rem] leading-6 text-[#8f887e] sm:mt-4 sm:text-[0.8rem] sm:leading-7">{site.hoursNote}</p>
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
