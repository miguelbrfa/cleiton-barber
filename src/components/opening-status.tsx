"use client";

import { useEffect, useState } from "react";

import { getOpenStatus, type OpenStatus } from "@/lib/opening-hours";

export function OpeningStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus());
    const first = window.setTimeout(update, 0);
    const id = window.setInterval(update, 60_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  if (!status) return null;

  return (
    <p
      className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.82rem] ${className}`.trim()}
      aria-live="polite"
    >
      <span
        className={`inline-block h-2 w-2 rounded-full ${status.open ? "bg-[#5cc27a]" : "bg-[#c86a5c]"}`}
        aria-hidden="true"
      />
      <span className={`font-semibold ${status.open ? "text-[#7bd694]" : "text-[#e29a8e]"}`}>
        {status.label}
      </span>
      <span className="text-[#a8a196]">· {status.detail}</span>
    </p>
  );
}
