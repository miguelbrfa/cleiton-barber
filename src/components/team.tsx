import { ActionLink } from "@/components/action-link";
import { Reveal } from "@/components/reveal";
import { site, team } from "@/content/site";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function Team() {
  return (
    <section id="equipa" className="section-pad bg-[#111111]" aria-labelledby="equipa-titulo">
      <div className="page-shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Equipa</p>
          <h2 id="equipa-titulo" className="section-title">
            Quem cuida do teu estilo.
          </h2>
          <p className="section-lead">
            Uma equipa próxima, com mão firme no detalhe e respeito pelo teu tempo.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 70}>
              <article className="group flex h-full flex-col border border-[#2f2f2f] bg-[#181818] p-6 transition-[border-color,transform,background-color] duration-300 hover:-translate-y-1 hover:border-[#5a4a35] hover:bg-[#1b1b1b]">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full border border-[#4a3f30] bg-[#1f1c18] font-heading text-[0.95rem] font-bold tracking-[0.08em] text-[#c8a46a]"
                    aria-hidden="true"
                  >
                    {initials(member.name)}
                  </div>
                  <span className="text-[0.62rem] font-bold tracking-[0.22em] uppercase text-[#7f7870]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-8 flex-1">
                  <h3 className="font-heading text-[1.55rem] font-bold tracking-[-0.02em] text-[#f5f1ea]">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-7 text-[#bcb5a9]">{member.role}</p>
                </div>
                <div className="mt-8 border-t border-[#2f2f2f] pt-5">
                  <ActionLink
                    href={site.bookingHref}
                    variant="ghost-gold"
                    className="px-0 text-[0.72rem]"
                    ariaLabel={member.bookingLabel}
                  >
                    {member.bookingLabel}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </ActionLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
