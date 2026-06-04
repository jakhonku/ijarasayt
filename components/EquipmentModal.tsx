"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Fuel,
  Gauge,
  Phone,
  Send,
  CheckCircle2,
  CircleSlash,
} from "lucide-react";
import { company } from "@/lib/data";
import { useLanguage } from "@/lib/LanguageContext";
import { formatPrice } from "@/lib/translations";
import type { MergedEquipment } from "./EquipmentShowcase";

interface EquipmentModalProps {
  item: MergedEquipment | null;
  onClose: () => void;
}

export default function EquipmentModal({ item, onClose }: EquipmentModalProps) {
  const { t, lang } = useLanguage();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [item]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (item) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-950/80 backdrop-blur-md"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-navy-900 shadow-2xl lg:flex-row"
          >
            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-navy-950/70 text-white backdrop-blur-md transition-colors hover:bg-orange-500"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Gallery */}
            <div className="flex flex-col gap-3 bg-navy-950/40 p-4 lg:w-1/2 lg:p-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={item.gallery[activeImage]}
                      alt={`${item.name} ${activeImage + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute left-3 top-3">
                  <span className="rounded-full bg-orange-500/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 gap-3">
                {item.gallery.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative aspect-[4/3] overflow-hidden rounded-xl ring-2 transition-all ${
                      activeImage === i
                        ? "ring-orange-500"
                        : "ring-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${item.name} ${i + 1}`}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-1 flex-col overflow-y-auto p-6 lg:w-1/2 lg:p-8">
              <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                {item.name}
              </h3>

              <div className="mt-2 flex items-center gap-3">
                {item.available ? (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" /> {t.modal.availableNow}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-400">
                    <CircleSlash className="h-4 w-4" /> {t.modal.currentlyRented}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>

              {/* Price + key facts */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                  <div className="font-display text-lg sm:text-xl font-extrabold text-orange-400">
                    {formatPrice(item.price, lang)}
                  </div>
                  <div className="text-[11px] uppercase tracking-wide text-slate-400">
                    / {item.perUnit}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                  <Gauge className="mx-auto h-5 w-5 text-orange-400" />
                  <div className="mt-1 text-[11px] leading-tight text-slate-300">
                    {item.capacity}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
                  <Fuel className="mx-auto h-5 w-5 text-orange-400" />
                  <div className="mt-1 text-[11px] text-slate-300">
                    {item.fuel}
                  </div>
                </div>
              </div>

              {/* Specs */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
                  {t.modal.fullSpecs}
                </h4>
                <dl className="mt-3 divide-y divide-white/5">
                  {item.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between py-2.5 text-sm"
                    >
                      <dt className="text-slate-400">{spec.label}</dt>
                      <dd className="font-semibold text-white">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`tel:${company.phoneHref}`}
                  className="btn-primary flex-1"
                >
                  <Phone className="h-4.5 w-4.5" />
                  {t.modal.contactToRent}
                </a>
                <a
                  href={company.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#229ED9] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#229ED9]/30 transition-all hover:-translate-y-0.5 hover:bg-[#2aa9e6]"
                >
                  <Send className="h-4.5 w-4.5" />
                  {t.modal.telegram}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
