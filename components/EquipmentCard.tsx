"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Fuel, Gauge } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { formatPrice } from "@/lib/translations";
import type { MergedEquipment } from "./EquipmentShowcase";

interface EquipmentCardProps {
  item: MergedEquipment;
  index: number;
  onView: (item: MergedEquipment) => void;
}

export default function EquipmentCard({
  item,
  index,
  onView,
}: EquipmentCardProps) {
  const { t, lang } = useLanguage();

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-900/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-900/20"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />

        {/* Availability badge */}
        <div className="absolute left-3 top-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md ${
              item.available
                ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30"
                : "bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/30"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.available ? "bg-emerald-400" : "bg-rose-400"
              }`}
            />
            {item.available ? t.equipment.available : t.equipment.rented}
          </span>
        </div>

        {/* Category */}
        <div className="absolute right-3 top-3">
          <span className="rounded-full bg-navy-950/60 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-md">
            {item.category}
          </span>
        </div>

        {/* Price tag */}
        <div className="absolute bottom-3 left-3">
          <div className="flex items-baseline gap-1 rounded-xl bg-orange-500/90 px-3 py-1.5 shadow-lg backdrop-blur-md">
            <span className="font-display text-lg font-extrabold text-white">
              {formatPrice(item.price, lang)}
            </span>
            <span className="text-xs font-medium text-orange-50">
              /{item.perUnit}
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold text-white">
          {item.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
          {item.short}
        </p>

        {/* Quick specs */}
        <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <Gauge className="h-3.5 w-3.5 text-orange-400" />
            {item.capacity}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Fuel className="h-3.5 w-3.5 text-orange-400" />
            {item.fuel}
          </span>
        </div>

        <button
          onClick={() => onView(item)}
          className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-orange-500/40 hover:bg-orange-500/10"
        >
          {t.equipment.viewDetails}
          <ArrowUpRight className="h-4 w-4 text-orange-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
}
