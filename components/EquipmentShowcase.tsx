"use client";

import { useMemo, useState } from "react";
import { PackageOpen } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import EquipmentCard from "./EquipmentCard";
import EquipmentModal from "./EquipmentModal";
import { useLanguage } from "@/lib/LanguageContext";
import { useEquipment } from "@/lib/EquipmentContext";
import { rowToMerged } from "@/lib/supabase/types";

export interface MergedEquipment {
  id: string;
  price: number;
  image: string;
  gallery: string[];
  available: boolean;
  perUnit: string;
  name: string;
  category: string;
  short: string;
  description: string;
  capacity: string;
  fuel: string;
  specs: { label: string; value: string }[];
}

export default function EquipmentShowcase() {
  const { t, lang } = useLanguage();
  const { rows, loading } = useEquipment();
  const [selected, setSelected] = useState<MergedEquipment | null>(null);

  const items: MergedEquipment[] = useMemo(
    () => (rows ?? []).map((row) => rowToMerged(row, lang, t.equipment.perUnit)),
    [rows, lang, t]
  );

  return (
    <section id="equipment" className="section-padding relative bg-navy-950">
      <div className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-orange-600/10 blur-[120px]" />

      <div className="container-max relative">
        <SectionHeading
          eyebrow={t.equipment.eyebrow}
          title={
            <>
              {t.equipment.titleLead}{" "}
              <span className="text-gradient-orange">
                {t.equipment.titleAccent}
              </span>
            </>
          }
          description={t.equipment.description}
        />

        {loading ? (
          // Loading skeletons
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-white/10 bg-navy-900/60"
              >
                <div className="aspect-[4/3] animate-pulse bg-white/5" />
                <div className="space-y-3 p-5">
                  <div className="h-4 w-2/3 animate-pulse rounded bg-white/10" />
                  <div className="h-3 w-full animate-pulse rounded bg-white/5" />
                  <div className="h-9 w-full animate-pulse rounded-xl bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          // Empty state — nothing in the backend yet
          <div className="mt-14 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 py-20 text-center">
            <PackageOpen className="h-12 w-12 text-slate-600" />
            <p className="mt-4 text-slate-400">{t.equipment.empty}</p>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item, i) => (
              <EquipmentCard
                key={item.id}
                item={item}
                index={i}
                onView={setSelected}
              />
            ))}
          </div>
        )}
      </div>

      <EquipmentModal item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
