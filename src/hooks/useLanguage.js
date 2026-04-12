import { useEffect, useState } from "react";
import { STRINGS, loadLang, saveLang } from "../i18n.js";

/**
 * Владеет языком UI: читает/пишет localStorage, синхронизирует <html lang>
 * и document.title, отдаёт актуальный словарь переводов.
 */
export function useLanguage() {
  const [lang, setLang] = useState(() => loadLang());
  const t = STRINGS[lang];

  useEffect(() => { saveLang(lang); }, [lang]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = STRINGS[lang].title;
  }, [lang]);

  return { lang, setLang, t };
}
