"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type Lang = "en" | "zh";

type LanguageContextType = {
  language: Lang;
  setLanguage: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const stored = typeof window !== "undefined" ? localStorage.getItem("zipzip_language") : null;
      if (stored === "zh") {
        setLanguage("zh");
      } else {
        setLanguage("en");
      }
    } catch {}
  }, []);

  const setLanguage = (lang: Lang) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("zipzip_language", lang);
      if (typeof document !== "undefined") {
        if (lang === "zh") {
          const host = window.location.hostname;
          document.cookie = "googtrans=/en/zh-CN; path=/";
          document.cookie = `googtrans=/en/zh-CN; domain=${host}; path=/`;
          const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
          if (select) {
            select.value = "zh-CN";
            select.dispatchEvent(new Event("change"));
          }
        } else {
          document.cookie = "googtrans=/en/en; path=/";
        }
      }
    } catch {}
  };

  const value = useMemo(() => ({ language, setLanguage }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
