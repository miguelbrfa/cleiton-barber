"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { BrandMark } from "@/components/brand-mark";
import { nav, site } from "@/content/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-b border-[#2e2e2e] bg-[#111111]/96 shadow-[0_8px_30px_-20px_rgba(0,0,0,.8)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="page-shell flex h-[4.5rem] items-center justify-between gap-4 sm:h-20">
        <a href="#inicio" className="relative z-10 shrink-0" aria-label="CLEITON BARBER - início" onClick={close}>
          <BrandMark />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.78rem] font-semibold tracking-[0.12em] uppercase text-[#d8d2c8] transition-colors hover:text-[#c8a46a]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ActionLink href={site.bookingHref} variant="primary" className="min-h-11 px-5 py-2.5">
            Marcar horário
          </ActionLink>
        </div>

        <button
          type="button"
          className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#3a3a3a] text-[#f5f1ea] transition-colors hover:border-[#c8a46a] hover:text-[#c8a46a] lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        id="menu-mobile"
        className={`overflow-hidden border-t border-[#2e2e2e] bg-[#111111] transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-[28rem] opacity-100" : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav aria-label="Navegação móvel" className="page-shell flex flex-col gap-1 py-5">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={close}
              className="rounded-md px-2 py-3 text-[0.82rem] font-semibold tracking-[0.12em] uppercase text-[#e8e2d8] transition-colors hover:bg-[#1c1c1c] hover:text-[#c8a46a]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4">
            <ActionLink href={site.bookingHref} variant="primary" className="w-full" ariaLabel="Marcar horário" onClick={close}>
              Marcar horário
            </ActionLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
