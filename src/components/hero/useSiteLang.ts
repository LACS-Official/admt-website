import { useEffect, useState } from "react";
import { LANG_STORAGE_KEY, translations, type Language } from "@/config/i18n";

type Dict = typeof translations.zh;

function detectLanguage(): Language {
  if (typeof window === "undefined") return "zh";
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // ignore storage errors
  }
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : "zh";
}

/**
 * 读取站点当前语言并监听 LanguageToggle 派发的切换事件，
 * 供 React 岛屿内的装饰性文案同步中英文。
 */
export function useSiteLang(): { lang: Language; t: Dict } {
  const [lang, setLang] = useState<Language>("zh");

  useEffect(() => {
    setLang(detectLanguage());
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<{ lang?: Language }>).detail;
      if (detail?.lang === "zh" || detail?.lang === "en") {
        setLang(detail.lang);
      }
    };
    window.addEventListener("admt-language-change", handler);
    return () => window.removeEventListener("admt-language-change", handler);
  }, []);

  return { lang, t: translations[lang] as Dict };
}
