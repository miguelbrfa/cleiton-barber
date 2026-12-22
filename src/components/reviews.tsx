import { Reveal } from "@/components/reveal";
import { reviews } from "@/content/site";

export function Reviews() {
  if (!reviews.items.length) return null;

  return (
    <section id="avaliacoes" className="section-pad bg-[#141414]" aria-labelledby="avaliacoes-titulo">
      <div className="page-shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{reviews.eyebrow}</p>
          <h2 id="avaliacoes-titulo" className="section-title">
            {reviews.title}
          </h2>
          {/* Manutenção: adicionar avaliações reais em reviews.items (site.ts) */}
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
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
      </div>
    </section>
  );
}
