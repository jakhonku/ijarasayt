"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { company } from "@/lib/data";
import { useLanguage } from "@/lib/LanguageContext";

export default function FloatingTelegram() {
  const { t } = useLanguage();
  return (
    <motion.a
      href={company.telegram}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Telegram"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
      className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#229ED9] text-white shadow-lg shadow-[#229ED9]/40"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#229ED9] opacity-40" />
      <Send className="relative h-6 w-6" />
      <span className="absolute right-16 hidden whitespace-nowrap rounded-lg bg-navy-900 px-3 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 lg:block">
        {t.telegramFloat}
      </span>
    </motion.a>
  );
}
