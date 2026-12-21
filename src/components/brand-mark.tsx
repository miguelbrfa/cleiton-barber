export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col leading-none ${className}`.trim()} aria-label="CLEITON BARBER">
      <span className="font-heading text-[1.05rem] font-extrabold tracking-[0.28em] text-[#f5f1ea] sm:text-[1.15rem]">
        CLEITON
      </span>
      <span className="mt-1 flex items-center gap-2 text-[0.58rem] font-semibold tracking-[0.42em] text-[#c8a46a]">
        <span className="h-px w-4 bg-[#c8a46a]" aria-hidden="true" />
        BARBER
        <span className="h-px w-4 bg-[#c8a46a]" aria-hidden="true" />
      </span>
    </span>
  );
}
