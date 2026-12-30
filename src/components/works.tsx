import { ArrowUpRight } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { PhotoSlot } from "@/components/photo-slot";
import { Reveal } from "@/components/reveal";
import { site, works } from "@/content/site";

export function Works() {
  return (
        <section id="trabalhos" className="section-pad bg-[#141414] border-y border-[#3a3a3a] lg:pb-24" aria-labelledby="trabalhos-titulo">
      <div className="page-shell">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">{works.eyebrow}</p>
            <h2 id="trabalhos-titulo" className="section-title">
              {works.title}
            </h2>
            <p className="section-lead">{works.text}</p>
          </div>
          <ActionLink href={site.instagram} variant="outline" external className="self-start md:self-auto">
            {works.instagramLabel}
            <ArrowUpRight size={16} aria-hidden="true" />
          </ActionLink>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-3">
          {works.slots.map((slot, i) => (
            <Reveal key={slot.file || slot.label} delay={i * 70}>
              <figure className="group">
                {/* Manutenção: adicionar fotografias em public/images/trabalhos e atualizar works.slots em site.ts */}
                <PhotoSlot
                  label={slot.label}
                  src={slot.file || undefined}
                  priority={i === 0}
                  aspect="aspect-[4/5]"
                  className="transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <figcaption className="mt-2 flex items-center gap-2 text-[0.62rem] font-semibold tracking-[0.1em] uppercase text-[#a8a196] sm:mt-3 sm:gap-3 sm:text-[0.72rem] sm:tracking-[0.14em]">
                  <span className="h-px w-3 shrink-0 bg-[#6d6559] sm:w-5" aria-hidden="true" />
                  {slot.label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
