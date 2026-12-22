"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { ActionLink } from "@/components/action-link";
import { BrandMark } from "@/components/brand-mark";
import { usePreference } from "@/components/preference-context";
import { nav, site } from "@/content/site";

export function SiteHeader() {
  const { hash, navigateTo, syncHash } = usePreference();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        const headerHeight = headerRef.current?.offsetHeight ?? 80;
        const scrollTop = window.scrollY;
        let active = "#inicio";
        nav.forEach((item) => {
          const el = document.querySelector<HTMLElement>(item.href);
          if (!el) return;
          const top = el.getBoundingClientRect().top + scrollTop - headerHeight - 24;
          const bottom = top + el.offsetHeight;
          if (scrollTop >= top && scrollTop < bottom) active = item.href;
        });
        syncHash(active);
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [syncHash]);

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
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  const activeSection = hash || "#inicio";

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || open ? "border-[#2a2a2a] bg-[#111111]/96 shadow-[0_8px_30px_rgba(0,0,0,0.22)] backdrop-blur" : "border-transparent bg-transparent"
      }`}
    >
      <div className="page-shell flex h-[4.5rem] items-center justify-between gap-4 sm:h-20">
        <a
          href="#inicio"
          className="relative z-10 shrink-0"
          aria-label="CLEITON BARBER - início"
          onClick={(e) => {
            e.preventDefault();
            close();
            navigateTo("#inicio");
          }}
        >
          <BrandMark />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex section-nav">
          {nav.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`text-[0.78rem] font-semibold tracking-[0.12em] uppercase transition-colors hover:text-[#c8a46a] ${
                  isActive ? "text-[#c8a46a]" : "text-[#d8d2c8]"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.href);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <ActionLink
            href={site.bookingHref}
            variant="primary"
            className="min-h-11 px-5 py-2.5"
            onClick={(e) => {
              e.preventDefault();
              navigateTo(site.bookingHref);
            }}
          >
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
        className={`border-t border-[#2a2a2a] bg-[#111111]/98 backdrop-blur lg:hidden ${open ? "block" : "hidden"}`}
      >
        <nav aria-label="Navegação móvel" className="page-shell flex flex-col py-4">
          {nav.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`py-3 text-[0.82rem] font-semibold tracking-[0.12em] uppercase transition-colors hover:text-[#c8a46a] ${
                  isActive ? "text-[#c8a46a]" : "text-[#d8d2c8]"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  close();
                  navigateTo(item.href);
                }}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3">
            <ActionLink
              href={site.bookingHref}
              variant="primary"
              className="w-full"
              onClick={(e) => {
                e.preventDefault();
                close();
                navigateTo(site.bookingHref);
              }}
            >
              Marcar horário
            </ActionLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
