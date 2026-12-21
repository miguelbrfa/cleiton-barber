import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="page-shell flex min-h-[70vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">Erro 404</p>
      <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-[-0.04em] text-[#f5f1ea] sm:text-5xl">
        Página não encontrada
      </h1>
      <p className="mt-4 max-w-md text-base leading-8 text-[#cfc8bc]">
        O endereço que tentou abrir não existe ou foi movido.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        <ArrowLeft className="size-4" />
        Voltar ao início
      </Link>
    </section>
  );
}
