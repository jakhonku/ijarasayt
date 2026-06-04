"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Accelerate then settle
        const increment = prev < 70 ? Math.random() * 9 + 4 : Math.random() * 4 + 1;
        return Math.min(prev + increment, 100);
      });
    }, 130);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => setDone(true), 550);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-950"
        >
          {/* Background grid + glow */}
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-40" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/20 blur-[120px]" />

          <div className="relative flex flex-col items-center gap-10 px-6">
            {/* Crane animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <CraneSVG progress={progress} />
            </motion.div>

            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 font-display text-xl font-extrabold text-white shadow-lg shadow-orange-600/40">
                  LI
                </div>
                <span className="font-display text-3xl font-extrabold tracking-tight text-white">
                  LUCK <span className="text-gradient-orange">IDEAL</span>
                </span>
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-slate-400">
                {t.loading.tagline}
              </p>
            </motion.div>

            {/* Progress bar */}
            <div className="flex w-64 flex-col items-center gap-3 sm:w-80">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-orange-400 to-orange-600"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>
              <div className="flex w-full items-center justify-between text-xs font-medium text-slate-400">
                <span>{t.loading.prepare}</span>
                <span className="tabular-nums text-orange-400">
                  {Math.round(progress)}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CraneSVG({ progress }: { progress: number }) {
  // Hook lifts as progress increases
  const hookDrop = 30 + (progress / 100) * 40;

  return (
    <svg
      width="180"
      height="150"
      viewBox="0 0 180 150"
      fill="none"
      className="drop-shadow-[0_8px_24px_rgba(255,90,16,0.25)]"
    >
      {/* Base */}
      <rect x="20" y="135" width="70" height="8" rx="2" fill="#1f3666" />
      {/* Mast */}
      <rect x="48" y="30" width="10" height="108" fill="#ff5a10" />
      <rect x="48" y="30" width="10" height="108" fill="url(#mastGrad)" />
      {/* Mast lattice */}
      {[40, 58, 76, 94, 112].map((y) => (
        <line
          key={y}
          x1="48"
          y1={y}
          x2="58"
          y2={y + 10}
          stroke="#0b1733"
          strokeWidth="1.5"
        />
      ))}
      {/* Jib (horizontal arm) */}
      <rect x="53" y="30" width="110" height="8" rx="1" fill="#ff5a10" />
      {/* Counter jib */}
      <rect x="20" y="30" width="33" height="8" rx="1" fill="#c72c07" />
      <rect x="24" y="22" width="12" height="10" rx="1" fill="#142447" />
      {/* Cab */}
      <rect x="46" y="38" width="16" height="14" rx="2" fill="#142447" />
      {/* Cable + hook (animated) */}
      <motion.g
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <line
          x1="150"
          y1="38"
          x2="150"
          y2={38 + hookDrop}
          stroke="#94a3b8"
          strokeWidth="1.5"
        />
        <path
          d={`M146 ${38 + hookDrop} h8 v4 a4 4 0 0 1 -8 0 z`}
          fill="#fbbf24"
        />
      </motion.g>
      {/* Rotating gear top */}
      <motion.g
        style={{ transformOrigin: "53px 34px" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="53" cy="34" r="5" fill="#fbbf24" />
        <circle cx="53" cy="34" r="2" fill="#0b1733" />
      </motion.g>
      <defs>
        <linearGradient id="mastGrad" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ff7a37" />
          <stop offset="1" stopColor="#c72c07" />
        </linearGradient>
      </defs>
    </svg>
  );
}
