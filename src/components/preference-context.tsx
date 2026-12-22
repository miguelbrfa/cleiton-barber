"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type UrlFragment = {
  pref: string;
  hash: string;
};

type SiteNavigationContextValue = {
  preference: string;
  hash: string;
  setPreference: (
    value: string,
    options?: { href?: string; scrollToTarget?: boolean }
  ) => void;
  navigateTo: (href: string) => void;
  clearPreference: () => void;
  syncHash: (href: string) => void;
};

const CHANGE_EVENT = "cleiton-url-change";
let suppressScrollSyncUntil = 0;

const EMPTY_URL: UrlFragment = { pref: "", hash: "" };
let cachedUrl: UrlFragment | null = null;
let cachedSearch = "";
let cachedHash = "";

function readUrl(): UrlFragment {
  if (typeof window === "undefined") return EMPTY_URL;
  const search = window.location.search;
  const hash = window.location.hash || "";
  if (cachedUrl && cachedSearch === search && cachedHash === hash) return cachedUrl;
  cachedUrl = {
    pref: new URLSearchParams(search).get("pref") || "",
    hash,
  };
  cachedSearch = search;
  cachedHash = hash;
  return cachedUrl;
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

function getServerSnapshot(): UrlFragment {
  return EMPTY_URL;
}

function scrollToHash(href: string, smooth: boolean) {
  if (!href) return;
  const el = document.querySelector<HTMLElement>(href);
  if (!el) return;
  const headerHeight = document.querySelector<HTMLElement>("header")?.offsetHeight ?? 80;
  const top = el.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: Math.max(top, 0),
    behavior: smooth && !reduced ? "smooth" : "instant",
  });
}

function updateUrl(next: { pref?: string; hash?: string }, replace: boolean) {
  const url = new URL(window.location.href);
  if (next.pref !== undefined) {
    if (next.pref) url.searchParams.set("pref", next.pref);
    else url.searchParams.delete("pref");
  }
  if (next.hash !== undefined) {
    url.hash = next.hash.replace(/^#/, "");
  }
  const relative = `${url.pathname}${url.search}${url.hash}`;
  if (replace) {
    window.history.replaceState({ pref: url.searchParams.get("pref") || "" }, "", relative);
  } else {
    window.history.pushState({ pref: url.searchParams.get("pref") || "" }, "", relative);
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const SiteNavigationContext = createContext<SiteNavigationContextValue>({
  preference: "",
  hash: "",
  setPreference: () => {},
  navigateTo: () => {},
  clearPreference: () => {},
  syncHash: () => {},
});

export function PreferenceProvider({ children }: { children: ReactNode }) {
  const url = useSyncExternalStore(subscribe, readUrl, getServerSnapshot);

  useEffect(() => {
    if (window.location.hash) {
      suppressScrollSyncUntil = Date.now() + 500;
      const t = window.setTimeout(() => scrollToHash(window.location.hash, false), 80);
      return () => window.clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      suppressScrollSyncUntil = Date.now() + 500;
      const hash = window.location.hash;
      if (hash) {
        window.setTimeout(() => scrollToHash(hash, false), 0);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const setPreference = useCallback<SiteNavigationContextValue["setPreference"]>(
    (value, options) => {
      updateUrl(
        {
          pref: value,
          ...(options?.href !== undefined ? { hash: options.href } : {}),
        },
        false
      );
      if (options?.scrollToTarget) {
        suppressScrollSyncUntil = Date.now() + 900;
        scrollToHash(options.href ?? window.location.hash, true);
      }
    },
    []
  );

  const navigateTo = useCallback<SiteNavigationContextValue["navigateTo"]>((href) => {
    updateUrl({ hash: href }, false);
    suppressScrollSyncUntil = Date.now() + 900;
    scrollToHash(href, true);
  }, []);

  const clearPreference = useCallback<SiteNavigationContextValue["clearPreference"]>(() => {
    updateUrl({ pref: "", hash: "#localizacao" }, false);
  }, []);

  const syncHash = useCallback<SiteNavigationContextValue["syncHash"]>((href) => {
    if (Date.now() < suppressScrollSyncUntil) return;
    if (window.location.hash === href) return;
    updateUrl({ hash: href }, true);
  }, []);

  return (
    <SiteNavigationContext.Provider
      value={{ preference: url.pref, hash: url.hash, setPreference, navigateTo, clearPreference, syncHash }}
    >
      {children}
    </SiteNavigationContext.Provider>
  );
}

export function usePreference() {
  return useContext(SiteNavigationContext);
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
      href: "#servicos",
    };
  }
  if (kind === "team") {
    return {
      kind: "team" as const,
      title: "Profissional selecionado",
      lines: [name, rest[0]].filter(Boolean).join(" — "),
      href: "#equipa",
    };
  }
  return { kind: "other" as const, title: "Preferência guardada", lines: pref, href: "#localizacao" };
}

export function selectedServiceName(pref: string) {
  const { kind, name } = preferenceParts(pref);
  return kind === "service" ? name : undefined;
}

export function selectedTeamName(pref: string) {
  const { kind, name } = preferenceParts(pref);
  return kind === "team" ? name : undefined;
}
