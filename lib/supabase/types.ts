import type { Lang } from "@/lib/translations";
import type { MergedEquipment } from "@/components/EquipmentShowcase";

export interface SpecRow {
  label_uz: string;
  label_ru: string;
  value: string;
}

/** A row in the public.equipment table. */
export interface EquipmentRow {
  id: string;
  name_uz: string;
  name_ru: string;
  category_uz: string;
  category_ru: string;
  short_uz: string;
  short_ru: string;
  description_uz: string;
  description_ru: string;
  capacity_uz: string;
  capacity_ru: string;
  fuel_uz: string;
  fuel_ru: string;
  price: number;
  image: string;
  gallery: string[] | null;
  specs: SpecRow[] | null;
  available: boolean;
  sort_order: number;
  created_at?: string;
}

/** Form payload (no id / created_at). gallery & specs are never null here. */
export interface EquipmentInput {
  name_uz: string;
  name_ru: string;
  category_uz: string;
  category_ru: string;
  short_uz: string;
  short_ru: string;
  description_uz: string;
  description_ru: string;
  capacity_uz: string;
  capacity_ru: string;
  fuel_uz: string;
  fuel_ru: string;
  price: number;
  image: string;
  gallery: string[];
  specs: SpecRow[];
  available: boolean;
  sort_order: number;
}

/** Turn a DB row into the language-specific shape the UI components consume. */
export function rowToMerged(
  row: EquipmentRow,
  lang: Lang,
  perUnit: string
): MergedEquipment {
  const pick = (uz: string, ru: string) => (lang === "uz" ? uz : ru);
  const gallery =
    row.gallery && row.gallery.length > 0 ? row.gallery : [row.image];

  return {
    id: row.id,
    price: row.price,
    image: row.image,
    gallery,
    available: row.available,
    perUnit,
    name: pick(row.name_uz, row.name_ru),
    category: pick(row.category_uz, row.category_ru),
    short: pick(row.short_uz, row.short_ru),
    description: pick(row.description_uz, row.description_ru),
    capacity: pick(row.capacity_uz, row.capacity_ru),
    fuel: pick(row.fuel_uz, row.fuel_ru),
    specs: (row.specs ?? []).map((s) => ({
      label: pick(s.label_uz, s.label_ru),
      value: s.value,
    })),
  };
}

export const emptyEquipmentInput: EquipmentInput = {
  name_uz: "",
  name_ru: "",
  category_uz: "",
  category_ru: "",
  short_uz: "",
  short_ru: "",
  description_uz: "",
  description_ru: "",
  capacity_uz: "",
  capacity_ru: "",
  fuel_uz: "Elektr",
  fuel_ru: "Электрический",
  price: 0,
  image: "",
  gallery: [],
  specs: [],
  available: true,
  sort_order: 0,
};
