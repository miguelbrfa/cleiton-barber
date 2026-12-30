import { ArrowDown } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { Reveal } from "@/components/reveal";
import { hero, site } from "@/content/site";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100dvh] items-center overflow-hidden bg-[#111111]"
      aria-label="Apresentação"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_42%_48%_at_24%_48%,rgba(200,164,106,0.14),transparent_72%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_34%_46%_at_76%_46%,rgba(200,164,106,0.16),transparent_72%)]" />
        <div className="absolute right-[4%] top-[16%] h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(200,164,106,0.13),transparent_70%)] md:hidden" />
        <div className="absolute inset-y-0 right-[6%] top-[12%] hidden h-[72%] w-[min(42vw,40rem)] bg-[linear-gradient(135deg,transparent_0%,rgba(255,255,255,0.025)_40%,transparent_75%)] lg:block" />
        <div className="ambient-line left-[2%] top-[34%] w-[34%] lg:top-[38%]" />
        <div className="ambient-line right-[8%] top-[58%] w-[24%] [animation-delay:3s] lg:top-[56%]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#111111] to-transparent" />
        <div className="absolute inset-x-0 top-24 bottom-0 opacity-[0.032] [background-image:repeating-linear-gradient(90deg,#f5f1ea_0,#f5f1ea_1px,transparent_1px,transparent_120px)] [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_78%,transparent)]" />
      </div>

      <img
        src="/images/tesoura-de-barbeiro-dourada.webp"
        alt=""
        aria-hidden="true"
        width={1254}
        height={1254}
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute -right-[24%] top-[16%] h-[min(18rem,48%)] w-auto -rotate-[18deg] select-none opacity-[0.09] md:-right-[10%] md:top-[6%] md:h-[min(28rem,52%)] md:opacity-[0.07] lg:-right-[4%] lg:top-[10%] lg:h-[min(40rem,68%)] lg:opacity-[0.10] lg:animate-float-slow xl:right-[2%] xl:top-[12%] xl:h-[min(44rem,72%)] xl:opacity-[0.12]"
      />

      <div className="page-shell relative z-10 grid w-full gap-8 pb-20 pt-28 sm:pb-24 sm:pt-32 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10 lg:pb-24 lg:pt-32 xl:gap-12 xl:pb-28">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="mt-5 max-w-[11ch] font-heading text-[clamp(2.6rem,7.5vw,5.35rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-[#f5f1ea] lg:mt-6 animate-hero-text-fade-up">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-[30rem] text-[1rem] leading-[1.85] text-[#d2cbc0] sm:text-[1.06rem] lg:mt-6">
            {hero.text}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-8">
            <ActionLink href={hero.primaryCta.href} variant="primary" external={hero.primaryCta.href.startsWith("http")}>
              {hero.primaryCta.label}
            </ActionLink>
            <ActionLink href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </ActionLink>
          </div>
          <p className="mt-6 flex items-center gap-3 text-[0.8rem] font-semibold leading-relaxed tracking-[0.1em] uppercase text-[#a8a196] lg:mt-7 lg:text-[0.875rem]">
            <span className="h-px w-8 bg-[#6a6358]" aria-hidden="true" />
            {hero.note}
          </p>
        </Reveal>

        <Reveal className="relative hidden lg:block animate-card-hover-lift" delay={180}>
          <div className="relative ml-auto w-full max-w-[28rem] xl:max-w-[30rem]">
            <div className="absolute -left-5 bottom-8 top-8 w-px bg-gradient-to-b from-transparent via-[#c8a46a]/50 to-transparent" aria-hidden="true" />
            <div className="absolute -top-5 left-10 right-10 h-px bg-gradient-to-r from-transparent via-[#c8a46a]/35 to-transparent" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-sm border border-[#3a3631] bg-[#181715] p-6 xl:p-8">
              <div className="absolute right-0 top-0 h-28 w-28 bg-[radial-gradient(circle_at_top_right,rgba(200,164,106,0.18),transparent_70%)]" aria-hidden="true" />
              <p className="text-[0.68rem] font-bold tracking-[0.28em] uppercase text-[#c8a46a]">
                {site.name}
              </p>
              <p className="mt-6 font-heading text-[2rem] leading-[1.08] tracking-[-0.03em] text-[#f5f1ea] xl:text-[2.35rem]">
                Corte.
                <br />
                <span className="text-[#c8a46a]">Barba.</span>
                <br />
                Atitude.
              </p>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-t border-[#33302c] pt-5 text-[0.8rem]">
                <p className="text-[#bdb6aa]">Castelo Branco</p>
                <a
                  href={site.phoneHref}
                  className="font-medium text-[#ddd6cb] transition-colors hover:text-[#c8a46a] group-hover:-translate-y-1"
                >
                  {site.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <a
        href="#servicos"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-[#a8a196] transition-colors hover:text-[#c8a46a] xl:flex xl:[@media(max-height:820px)]:hidden"
        aria-label="Descer para serviços"
      >
        <span className="text-[0.62rem] font-bold tracking-[0.24em] uppercase">Descer</span>
        <ArrowDown size={16} className="animate-bounce [animation-duration:2.2s]" />
      </a>
    </section>
  );
}
