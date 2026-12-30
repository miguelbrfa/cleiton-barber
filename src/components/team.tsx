"use client";

import Image from "next/image";

import { ActionLink } from "@/components/action-link";
import { describePreference, selectedTeamName, usePreference } from "@/components/preference-context";
import { Reveal } from "@/components/reveal";
import { team } from "@/content/site";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function Team() {
  const { preference, setPreference } = usePreference();
  const selectedMember = selectedTeamName(preference);
  const summary = describePreference(preference);

  return (
    <section id="equipa" className="section-pad bg-[#151515]" aria-labelledby="equipa-titulo">
      <div className="page-shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Equipa</p>
          <h2 id="equipa-titulo" className="section-title">
            A equipa.
          </h2>
          <p className="section-lead">
            Cortes e barba com atenção ao detalhe.
          </p>
        </Reveal>

        {summary && (
          <div className="mt-8 border border-[#3a3328] bg-[#1a1816] px-4 py-3 text-center" aria-live="polite">
            <p className="text-[0.72rem] font-bold tracking-[0.14em] uppercase text-[#c8a46a]">{summary.title}</p>
            <p className="mt-1 text-sm font-medium text-[#f5f1ea]">{summary.lines}</p>
          </div>
        )}

        <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {team.map((member, i) => {
            const isSelected = selectedMember === member.name;
            return (
              <Reveal key={member.name} delay={i * 70}>
                <article
                  className={`group flex h-full items-center gap-3 border p-4 transition-[border-color,transform,background-color] duration-300 hover:-translate-y-1 hover:bg-[#1b1b1b] sm:flex-col sm:items-stretch sm:gap-0 sm:p-6 ${
                    isSelected
                      ? "border-[#c8a46a] bg-[#221e18]"
                      : "border-[#2f2f2f] bg-[#181818] hover:border-[#5a4a35]"
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3 sm:items-start sm:gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#4a3f30] bg-[#1f1c18] font-heading text-[0.82rem] font-bold tracking-[0.08em] text-[#c8a46a] sm:h-14 sm:w-14 sm:text-[0.95rem]"
                      aria-hidden={member.photo ? undefined : true}
                    >
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={`Retrato de ${member.name}, barbeiro do Cleiton Barber`}
                          width={56}
                          height={56}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full rounded-full object-cover"
                        />
                      ) : (
                        initials(member.name)
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-[1.15rem] font-bold leading-tight tracking-[-0.02em] text-[#f5f1ea] sm:text-[1.45rem]">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-[0.78rem] leading-snug text-[#bcb5a9] sm:mt-1 sm:text-[0.85rem] sm:leading-relaxed">{member.role}</p>
                      {isSelected && (
                        <p className="mt-1 text-[0.68rem] font-bold tracking-[0.12em] uppercase text-[#c8a46a]">
                          Selecionado
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="shrink-0 sm:mt-5 sm:border-t sm:border-[#2f2f2f] sm:pt-4">
                    <ActionLink
                      href="#localizacao"
                      onClick={(e) => {
                        e.preventDefault();
                        setPreference(
                          `team:${member.name}|${member.role}|${member.bookingLabel}`,
                          { href: "#localizacao", scrollToTarget: true }
                        );
                      }}
                      aria-current={isSelected ? "true" : undefined}
                      variant="ghost-gold"
                      className={`min-h-10 w-auto justify-center gap-1.5 rounded-full border border-[#3f382e] px-3.5 py-2 text-[0.66rem] font-medium leading-5 tracking-[0.04em] transition-colors sm:min-h-11 sm:w-full sm:gap-2 sm:border-0 sm:px-4 sm:text-[0.8rem] sm:leading-6 sm:tracking-[0.05em] lg:text-[0.875rem] ${
                        isSelected ? "border-[#c8a46a] bg-[#2a251f]" : "hover:border-[#c8a46a] hover:bg-[#2a251f]"
                      }`}
                      ariaLabel={member.bookingLabel}
                    >
                      <span className="sm:hidden">Marcar</span>
                      <span className="hidden sm:inline">{member.bookingLabel}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </ActionLink>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
