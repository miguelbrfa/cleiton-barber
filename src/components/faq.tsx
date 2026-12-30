import { ChevronDown } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { faq } from "@/content/site";

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section id="faq" className="section-pad bg-[#151515]" aria-labelledby="faq-titulo">
      <div className="page-shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="faq-titulo" className="section-title">
            {faq.title}
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-2">
          {faq.items.map((item, i) => (
            <Reveal key={item.q} delay={i * 50}>
              <details className="group border border-[#2f2f2f] bg-[#181818] px-4 py-4 open:border-[#4a3f30] sm:px-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.9rem] font-semibold text-[#f5f1ea] marker:hidden sm:text-[0.95rem]">
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-[#c8a46a] transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-[0.9rem] leading-7 text-[#bdb6aa]">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
