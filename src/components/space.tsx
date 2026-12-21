import { Accessibility, Car, Bath } from "lucide-react";

import { PhotoSlot } from "@/components/photo-slot";
import { Reveal } from "@/components/reveal";
import { space } from "@/content/site";

const icons = [Accessibility, Bath, Car, Bath];

export function Space() {
  return (
    <section id="espaco" className="section-pad bg-[#f5f1ea] text-[#1a1815]" aria-labelledby="espaco-titulo">
      <div className="page-shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
          <Reveal>
            <PhotoSlot
              label={space.imageLabel}
              note="Adicionar fotografia em public/images/espaco"
              aspect="aspect-[4/5] sm:aspect-[5/6]"
              tone="light"
              className="min-h-[20rem]"
            />
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow" style={{ color: "#8a6535" }}>O nosso espaço</p>
            <h2 id="espaco-titulo" className="section-title on-light">
              {space.title}
            </h2>
            <p className="section-lead on-light">{space.text}</p>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {space.amenities.map((item, i) => {
                const Icon = icons[i] ?? Accessibility;
                return (
                  <li key={item.title} className="flex gap-4 border-t border-[#d9d1c4] pt-5">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ccbda6] text-[#7a5a2f]" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3 className="text-[0.92rem] font-bold text-[#1a1815]">{item.title}</h3>
                      <p className="mt-1 text-[0.86rem] leading-7 text-[#5f594f]">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
