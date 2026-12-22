"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type PreferenceContextValue = {
  preference: string;
  setPreference: (value: string, options?: { scrollToContact?: boolean }) => void;
};

const CHANGE_EVENT = "cleiton-preference-change";

function readPreferenceFromUrl() {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("pref") || "";
}

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("hashchange", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("hashchange", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getServerSnapshot() {
  return "";
}

const PreferenceContext = createContext<PreferenceContextValue>({
  preference: "",
  setPreference: () => {},
});

export function PreferenceProvider({ children }: { children: ReactNode }) {
  const preference = useSyncExternalStore(subscribe, readPreferenceFromUrl, getServerSnapshot);

  const setPreference = useCallback(
    (value: string, options?: { scrollToContact?: boolean }) => {
      const url = new URL(window.location.href);
      if (value) {
        url.searchParams.set("pref", value);
      } else {
        url.searchParams.delete("pref");
      }
      window.history.pushState({ pref: value }, "", `${url.pathname}${url.search}${url.hash}`);
      window.dispatchEvent(new Event(CHANGE_EVENT));

      if (options?.scrollToContact) {
        const el = document.querySelector<HTMLElement>("#localizacao");
        const headerHeight = document.querySelector<HTMLElement>("header")?.offsetHeight ?? 80;
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: Math.max(top, 0), behavior: reduced ? "auto" : "smooth" });
        }
      }
    },
    []
  );

  return (
    <PreferenceContext.Provider value={{ preference, setPreference }}>
      {children}
    </PreferenceContext.Provider>
  );
}

export function usePreference() {
  return useContext(PreferenceContext);
}

function preferenceParts(pref: string) {
  const [head, ...rest] = pref.split("|");
  const [kind, name] = head.split(":");
  return { kind, name, rest };
}

export function describePreference(pref: string) {
  if (!pref) return null;
  const { kind, name, rest } = preferenceParts(pref);
  if (kind === "service") {
    return {
      kind: "service" as const,
      title: "Serviço selecionado",
      lines: [name, rest[0], rest[1]].filter(Boolean).join(" — "),
    };
  }
  if (kind === "team") {
    return {
      kind: "team" as const,
      title: "Profissional selecionado",
      lines: [name, rest[0]].filter(Boolean).join(" — "),
    };
  }
  return { kind: "other" as const, title: "Preferência guardada", lines: pref };
}

export function selectedServiceName(pref: string) {
  const { kind, name } = preferenceParts(pref);
  return kind === "service" ? name : undefined;
}

export function selectedTeamName(pref: string) {
  const { kind, name } = preferenceParts(pref);
  return kind === "team" ? name : undefined;
}
