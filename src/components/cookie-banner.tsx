"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "cb-cookie-notice";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        if (!window.localStorage.getItem(STORAGE_KEY)) setVisible(true);
      } catch {
        setVisible(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  if (!visible) return null;

  const accept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // sem armazenamento local: apenas fecha o aviso
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl border border-[#3a3328] bg-[#181714]/98 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur sm:flex sm:items-center sm:justify-between sm:gap-5"
    >
      <p className="text-[0.82rem] leading-6 text-[#cfc8bc]">
        Este site usa apenas cookies essenciais e carrega o mapa do Google. Ao continuares, aceitas a{" "}
        <Link href="/politica-de-privacidade" className="text-[#c8a46a] underline underline-offset-4">
          política de privacidade
        </Link>
        .
      </p>
      <button type="button" onClick={accept} className="btn btn-primary mt-3 min-h-10 shrink-0 px-5 py-2 text-[0.72rem] sm:mt-0">
        Aceitar
      </button>
    </div>
  );
}
