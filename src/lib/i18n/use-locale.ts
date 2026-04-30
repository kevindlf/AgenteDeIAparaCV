"use client";

import { useEffect, useState } from "react";
import { dict, type Locale } from "./dict";

const STORAGE_KEY = "career-coach-locale";

function readInitial(): Locale {
  if (typeof window === "undefined") return "es";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "es" || stored === "en") return stored;
  const browser = window.navigator.language?.toLowerCase() ?? "";
  return browser.startsWith("es") ? "es" : "en";
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>("es");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setLocaleState(readInitial());
    setHydrated(true);
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  };

  return { locale, setLocale, t: dict[locale], hydrated };
}
