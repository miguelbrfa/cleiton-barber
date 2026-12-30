import { ArrowUpRight, Instagram, Star } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { Reveal } from "@/components/reveal";
import { reviews, site } from "@/content/site";

export function Reviews() {
  return (
    <section id="avaliacoes" className="section-pad bg-[#141414]" aria-labelledby="avaliacoes-titulo">
      <div className="page-shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{reviews.eyebrow}</p>
          <h2 id="avaliacoes-titulo" className="section-title">
            {reviews.title}
          </h2>
          <p className="section-lead">{reviews.text}</p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]">
            <div className="flex flex-col justify-between border border-[#3a3328] bg-[#181714] p-6 sm:p-8">
              <div>
                <p className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-[#8f887e]">
                  Classificação no Google
                </p>
                <p className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
                  <span className="font-heading text-[3.4rem] font-extrabold leading-none tracking-[-0.04em] text-[#f5f1ea]">
                    {site.googleRating.toLocaleString("pt-PT", { minimumFractionDigits: 1 })}
                  </span>
                  <span className="pb-1 text-[0.9rem] text-[#a8a196]">/ 5</span>
                </p>
                <div className="mt-3 flex items-center gap-1 text-[#c8a46a]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-3 text-[0.9rem] leading-7 text-[#cfc8bc]">
                  Mais de {site.googleReviewCount.toLocaleString("pt-PT")} avaliações de clientes.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5 border-t border-[#2f2a23] pt-5 sm:mt-7 sm:gap-3 sm:pt-6">
                <ActionLink href={site.googleReviewsUrl} variant="outline" external className="h-11 w-full gap-2 px-4 text-[0.68rem] sm:text-[0.74rem]">
                  <span>{reviews.googleLabel}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </ActionLink>
                <ActionLink href={site.googleReviewsUrl} variant="outline" external className="h-11 w-full gap-2 px-4 text-[0.68rem] sm:text-[0.74rem]">
                  <Star size={15} aria-hidden="true" />
                  <span>{reviews.googleWriteLabel}</span>
                </ActionLink>
                <ActionLink href={site.instagram} variant="outline" external className="h-11 w-full gap-2 px-4 text-[0.68rem] sm:text-[0.74rem]">
                  <Instagram size={15} aria-hidden="true" />
                  <span>{reviews.instagramLabel}</span>
                </ActionLink>
              </div>
            </div>

            {reviews.items.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2">
                {reviews.items.map((review, i) => (
                  <Reveal key={`${review.name}-${i}`} delay={i * 70}>
                    <blockquote className="flex h-full flex-col border border-[#2f2f2f] bg-[#181818] p-7">
                      <p className="text-[1rem] leading-8 text-[#ddd6cb]">“{review.text}”</p>
                      <footer className="mt-6 border-t border-[#2f2f2f] pt-5">
                        <p className="font-heading text-[0.95rem] font-bold text-[#f5f1ea]">{review.name}</p>
                        {review.source ? <p className="mt-1 text-[0.78rem] text-[#9b9489]">{review.source}</p> : null}
                      </footer>
                    </blockquote>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="flex flex-col justify-center border border-[#2f2f2f] bg-[#181818] p-6 sm:p-8">
                <p className="eyebrow">Porquê escolher-nos</p>
                <ul className="mt-4 space-y-3 text-[0.9rem] leading-6 text-[#d6cfc4] sm:mt-5 sm:space-y-4 sm:text-[0.95rem] sm:leading-7">
                  <li className="flex gap-3">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-[#c8a46a]" aria-hidden="true" />
                    Barbearia com melhor classificação no Google em Castelo Branco.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-[#c8a46a]" aria-hidden="true" />
                    Corte, barba, pigmentação, mechas, platinado e prótese capilar no mesmo espaço.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-[#c8a46a]" aria-hidden="true" />
                    Marcação online, por telefone ou WhatsApp. Também atendemos por ordem de chegada.
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-[#c8a46a]" aria-hidden="true" />
                    Espaço com entrada, casa de banho e estacionamento acessíveis.
                  </li>
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
