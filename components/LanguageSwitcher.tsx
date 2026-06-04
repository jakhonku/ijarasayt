"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import type { Lang } from "@/lib/translations";

const options: { code: Lang; label: string }[] = [
  { code: "uz", label: "UZ" },
  { code: "ru", label: "RU" },
];

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`relative flex items-center rounded-full border border-white/15 bg-white/5 p-1 ${
        compact ? "" : "backdrop-blur-md"
      }`}
    >
      {options.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            onClick={() => setLang(opt.code)}
            aria-label={`Switch to ${opt.label}`}
            className={`relative z-10 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
              active ? "text-white" : "text-slate-300 hover:text-white"
            }`}
          >
            {active && (
              <motion.span
                layoutId={compact ? "lang-pill-mobile" : "lang-pill"}
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-orange-500 to-orange-600"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
