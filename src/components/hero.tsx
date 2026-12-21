import { ArrowDown } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { Reveal } from "@/components/reveal";
import { hero, site } from "@/content/site";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#111111]"
      aria-label="Apresentação"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_72%_38%,rgba(200,164,106,0.16),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_45%_at_18%_70%,rgba(200,164,106,0.07),transparent_68%)]" />
        <div className="absolute inset-y-0 right-0 w-[min(52vw,48rem)] bg-[linear-gradient(135deg,transparent_0%,rgba(255,255,255,0.02)_35%,transparent_70%)]" />
        <div className="ambient-line left-[-10%] top-[22%] w-[55%]" />
        <div className="ambient-line right-[-5%] top-[68%] w-[38%] [animation-delay:3s]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#111111] to-transparent" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:repeating-linear-gradient(90deg,#f5f1ea_0,#f5f1ea_1px,transparent_1px,transparent_120px)]" />
      </div>

      <div className="page-shell relative z-10 grid w-full gap-10 pb-14 pt-32 sm:pb-18 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-12 lg:pb-20 lg:pt-36">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="mt-6 max-w-[11ch] font-heading text-[clamp(2.6rem,7.5vw,5.35rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-[#f5f1ea]">
            {hero.title}
          </h1>
          <p className="mt-7 max-w-[30rem] text-[1rem] leading-[1.9] text-[#d2cbc0] sm:text-[1.06rem]">
            {hero.text}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ActionLink href={hero.primaryCta.href} variant="primary">
              {hero.primaryCta.label}
            </ActionLink>
            <ActionLink href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </ActionLink>
          </div>
          <p className="mt-8 flex items-center gap-3 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-[#9e978d]">
            <span className="h-px w-8 bg-[#6a6358]" aria-hidden="true" />
            {hero.note}
          </p>
        </Reveal>

        <Reveal className="relative hidden lg:block" delay={180}>
          <div className="relative ml-auto w-full max-w-[32rem]">
            <div className="absolute -left-5 bottom-10 top-10 w-px bg-gradient-to-b from-transparent via-[#c8a46a]/50 to-transparent" aria-hidden="true" />
            <div className="absolute -top-5 left-10 right-10 h-px bg-gradient-to-r from-transparent via-[#c8a46a]/35 to-transparent" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-sm border border-[#3a3631] bg-[#181715] p-8 xl:p-10">
              <div className="absolute right-0 top-0 h-32 w-32 bg-[radial-gradient(circle_at_top_right,rgba(200,164,106,0.18),transparent_70%)]" aria-hidden="true" />
              <p className="text-[0.68rem] font-bold tracking-[0.28em] uppercase text-[#c8a46a]">
                {site.name}
              </p>
              <div className="mt-8 space-y-7">
                <div className="border-b border-[#33302c] pb-6">
                  <p className="font-heading text-[2rem] leading-[1.1] tracking-[-0.03em] text-[#f5f1ea] xl:text-[2.4rem]">
                    Corte.
                    <br />
                    <span className="text-[#c8a46a]">Barba.</span>
                    <br />
                    Atitude.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6 text-sm">
                  <div>
                    <p className="text-[0.64rem] font-bold tracking-[0.18em] uppercase text-[#8f887e]">Local</p>
                    <p className="mt-2 leading-7 text-[#ddd6cb]">Castelo Branco, Portugal</p>
                  </div>
                  <div>
                    <p className="text-[0.64rem] font-bold tracking-[0.18em] uppercase text-[#8f887e]">Contacto</p>
                    <p className="mt-2 leading-7 text-[#ddd6cb]">{site.phoneDisplay}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <span className="h-px flex-1 bg-[#33302c]" aria-hidden="true" />
                  <span className="text-[0.62rem] font-bold tracking-[0.24em] uppercase text-[#8a8278]">Desde Castelo Branco</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <a
        href="#servicos"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-[#8f887e] transition-colors hover:text-[#c8a46a] sm:flex"
        aria-label="Descer para serviços"
      >
        <span className="text-[0.62rem] font-bold tracking-[0.24em] uppercase">Descer</span>
        <ArrowDown size={16} className="animate-bounce [animation-duration:2.2s]" />
      </a>
    </section>
  );
}
