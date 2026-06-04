"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ExternalLink,
  X,
  Loader2,
  Eye,
  EyeOff,
  AlertTriangle,
  Save,
  PackageOpen,
  Upload,
  ImagePlus,
} from "lucide-react";
import {
  emptyEquipmentInput,
  type EquipmentInput,
  type EquipmentRow,
  type SpecRow,
} from "@/lib/supabase/types";
import {
  createEquipment,
  updateEquipment,
  deleteEquipment,
  toggleAvailability,
} from "./actions";
import { formatPrice } from "@/lib/translations";

interface Props {
  initialRows: EquipmentRow[];
  loadError: string | null;
}

export default function EquipmentManager({ initialRows, loadError }: Props) {
  const router = useRouter();
  const [rows, setRows] = useState<EquipmentRow[]>(initialRows);
  const [editing, setEditing] = useState<EquipmentRow | null>(null);
  const [creating, setCreating] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const refresh = async () => {
    const res = await fetch("/api/equipment");
    const json = await res.json();
    if (json?.data) setRows(json.data as EquipmentRow[]);
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleToggle = async (row: EquipmentRow) => {
    setBusyId(row.id);
    await toggleAvailability(row.id, !row.available);
    await refresh();
    setBusyId(null);
  };

  const handleDelete = async (row: EquipmentRow) => {
    if (!confirm(`O'chirilsinmi?\n\n${row.name_uz}`)) return;
    setBusyId(row.id);
    await deleteEquipment(row.id);
    await refresh();
    setBusyId(null);
  };

  const formOpen = creating || editing !== null;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-navy-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 font-display text-base font-extrabold text-white">
              LI
            </div>
            <div>
              <div className="font-display text-lg font-extrabold leading-none text-white">
                LUCK <span className="text-orange-500">IDEAL</span>
              </div>
              <div className="text-xs text-slate-500">Admin panel</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 sm:flex"
            >
              <ExternalLink className="h-4 w-4" />
              Saytni ko'rish
            </a>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-rose-500/15 hover:text-rose-300"
            >
              <LogOut className="h-4 w-4" />
              Chiqish
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        {/* Title row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-white">
              Texnika
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Jami {rows.length} ta mahsulot
            </p>
          </div>
          <button
            onClick={() => setCreating(true)}
            className="btn-primary"
          >
            <Plus className="h-4.5 w-4.5" />
            Yangi qo'shish
          </button>
        </div>

        {/* Error banner */}
        {loadError && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-amber-200">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <div className="text-sm">
              <p className="font-semibold">
                Ma'lumotlar bazasiga ulanib bo'lmadi yoki jadval yo'q.
              </p>
              <p className="mt-1 text-amber-200/80">
                Supabase Dashboard → SQL Editor'da{" "}
                <code className="rounded bg-black/30 px-1.5 py-0.5">
                  supabase/schema.sql
                </code>{" "}
                faylini ishga tushiring. Texnik xabar: {loadError}
              </p>
            </div>
          </div>
        )}

        {/* List */}
        {rows.length === 0 && !loadError ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 py-20 text-center">
            <PackageOpen className="h-12 w-12 text-slate-600" />
            <p className="mt-4 text-slate-400">
              Hozircha mahsulot yo'q. &quot;Yangi qo'shish&quot; tugmasini bosing.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {rows.map((row) => (
              <motion.div
                key={row.id}
                layout
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-navy-900/60 p-4 sm:flex-row sm:items-center"
              >
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-navy-950">
                  {row.image ? (
                    <Image
                      src={row.image}
                      alt={row.name_uz}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  ) : null}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-semibold text-white">
                      {row.name_uz}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        row.available
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      {row.available ? "Mavjud" : "Band"}
                    </span>
                  </div>
                  <p className="truncate text-sm text-slate-400">
                    {row.name_ru} · {row.category_uz}
                  </p>
                  <p className="mt-1 text-sm font-bold text-orange-400">
                    {formatPrice(row.price, "uz")}
                    <span className="font-normal text-slate-500"> / kun</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggle(row)}
                    disabled={busyId === row.id}
                    title="Mavjudligini almashtirish"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 disabled:opacity-50"
                  >
                    {busyId === row.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : row.available ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    onClick={() => setEditing(row)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-orange-500/15 hover:text-orange-300"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(row)}
                    disabled={busyId === row.id}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-rose-500/15 hover:text-rose-300 disabled:opacity-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* Form drawer */}
      <AnimatePresence>
        {formOpen && (
          <EquipmentForm
            initial={editing}
            onClose={() => {
              setCreating(false);
              setEditing(null);
            }}
            onSaved={async () => {
              await refresh();
              setCreating(false);
              setEditing(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────── Form ─────────────────────────── */

function rowToInput(row: EquipmentRow | null): EquipmentInput {
  if (!row) return { ...emptyEquipmentInput, specs: [], gallery: [] };
  return {
    name_uz: row.name_uz,
    name_ru: row.name_ru,
    category_uz: row.category_uz,
    category_ru: row.category_ru,
    short_uz: row.short_uz,
    short_ru: row.short_ru,
    description_uz: row.description_uz,
    description_ru: row.description_ru,
    capacity_uz: row.capacity_uz,
    capacity_ru: row.capacity_ru,
    fuel_uz: row.fuel_uz,
    fuel_ru: row.fuel_ru,
    price: row.price,
    image: row.image,
    gallery: row.gallery ?? [],
    specs: row.specs ?? [],
    available: row.available,
    sort_order: row.sort_order,
  };
}

function EquipmentForm({
  initial,
  onClose,
  onSaved,
}: {
  initial: EquipmentRow | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<EquipmentInput>(rowToInput(initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = <K extends keyof EquipmentInput>(
    key: K,
    value: EquipmentInput[K]
  ) => setForm((f) => ({ ...f, [key]: value }));

  const updateSpec = (i: number, key: keyof SpecRow, value: string) =>
    setForm((f) => {
      const specs = [...f.specs];
      specs[i] = { ...specs[i], [key]: value };
      return { ...f, specs };
    });

  const addSpec = () =>
    setForm((f) => ({
      ...f,
      specs: [...f.specs, { label_uz: "", label_ru: "", value: "" }],
    }));

  const removeSpec = (i: number) =>
    setForm((f) => ({ ...f, specs: f.specs.filter((_, idx) => idx !== i) }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload: EquipmentInput = {
      ...form,
      gallery: form.gallery,
      image: form.image || form.gallery[0] || "",
    };

    const res = initial
      ? await updateEquipment(initial.id, payload)
      : await createEquipment(payload);

    if (res.ok) {
      onSaved();
    } else {
      setError(res.error || "Xatolik");
      setSaving(false);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-navy-950/70 backdrop-blur-sm"
      />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 280 }}
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-2xl flex-col bg-navy-900 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 className="font-display text-lg font-bold text-white">
            {initial ? "Tahrirlash" : "Yangi texnika"}
          </h2>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={submit}
          className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-6"
        >
          <Pair label="Nomi (o'zbekcha)" label2="Nomi (ruscha)">
            <Input value={form.name_uz} onChange={(v) => set("name_uz", v)} required />
            <Input value={form.name_ru} onChange={(v) => set("name_ru", v)} required />
          </Pair>

          <Pair label="Kategoriya (o'zbekcha)" label2="Kategoriya (ruscha)">
            <Input value={form.category_uz} onChange={(v) => set("category_uz", v)} />
            <Input value={form.category_ru} onChange={(v) => set("category_ru", v)} />
          </Pair>

          <Pair label="Qisqa tavsif (o'zbekcha)" label2="Qisqa tavsif (ruscha)">
            <Textarea value={form.short_uz} onChange={(v) => set("short_uz", v)} />
            <Textarea value={form.short_ru} onChange={(v) => set("short_ru", v)} />
          </Pair>

          <Pair label="To'liq tavsif (o'zbekcha)" label2="To'liq tavsif (ruscha)">
            <Textarea
              value={form.description_uz}
              onChange={(v) => set("description_uz", v)}
              rows={4}
            />
            <Textarea
              value={form.description_ru}
              onChange={(v) => set("description_ru", v)}
              rows={4}
            />
          </Pair>

          <Pair label="Quvvat/sig'im (o'zbekcha)" label2="Quvvat/sig'im (ruscha)">
            <Input value={form.capacity_uz} onChange={(v) => set("capacity_uz", v)} />
            <Input value={form.capacity_ru} onChange={(v) => set("capacity_ru", v)} />
          </Pair>

          <Pair label="Yoqilg'i (o'zbekcha)" label2="Yoqilg'i (ruscha)">
            <Input value={form.fuel_uz} onChange={(v) => set("fuel_uz", v)} />
            <Input value={form.fuel_ru} onChange={(v) => set("fuel_ru", v)} />
          </Pair>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Narx (so'm/kun)">
              <input
                type="number"
                min={0}
                value={form.price}
                onChange={(e) => set("price", Number(e.target.value))}
                className={inputCls}
              />
            </Field>
            <Field label="Tartib raqami">
              <input
                type="number"
                value={form.sort_order}
                onChange={(e) => set("sort_order", Number(e.target.value))}
                className={inputCls}
              />
            </Field>
          </div>

          <Field label="Asosiy rasm">
            <SingleImageUploader
              value={form.image}
              onChange={(url) => set("image", url)}
            />
          </Field>

          <Field label="Galereya (qo'shimcha rasmlar)">
            <GalleryUploader
              value={form.gallery}
              onChange={(urls) => set("gallery", urls)}
            />
          </Field>

          {/* Specs */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">
                Xususiyatlar
              </span>
              <button
                type="button"
                onClick={addSpec}
                className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
              >
                <Plus className="h-3.5 w-3.5" /> Qator
              </button>
            </div>
            <div className="mt-3 space-y-2">
              {form.specs.map((spec, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    value={spec.label_uz}
                    onChange={(e) => updateSpec(i, "label_uz", e.target.value)}
                    placeholder="Nomi (uz)"
                    className={`${inputCls} flex-1`}
                  />
                  <input
                    value={spec.label_ru}
                    onChange={(e) => updateSpec(i, "label_ru", e.target.value)}
                    placeholder="Nomi (ru)"
                    className={`${inputCls} flex-1`}
                  />
                  <input
                    value={spec.value}
                    onChange={(e) => updateSpec(i, "value", e.target.value)}
                    placeholder="Qiymat"
                    className={`${inputCls} w-28`}
                  />
                  <button
                    type="button"
                    onClick={() => removeSpec(i)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-rose-300 hover:bg-rose-500/15"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <input
              type="checkbox"
              checked={form.available}
              onChange={(e) => set("available", e.target.checked)}
              className="h-4 w-4 accent-orange-500"
            />
            <span className="text-sm text-slate-200">
              Ijaraga mavjud
            </span>
          </label>

          {error && (
            <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-300">
              {error}
            </p>
          )}
        </form>

        {/* Footer actions */}
        <div className="flex gap-3 border-t border-white/10 px-6 py-4">
          <button
            onClick={onClose}
            type="button"
            className="btn-secondary flex-1"
          >
            Bekor qilish
          </button>
          <button
            onClick={submit}
            disabled={saving}
            className="btn-primary flex-1 disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
            ) : (
              <Save className="h-4.5 w-4.5" />
            )}
            Saqlash
          </button>
        </div>
      </motion.div>
    </>
  );
}

/* ─────────────────────── image upload ─────────────────────── */

async function uploadFile(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "Yuklashda xatolik");
  return json.url as string;
}

function SingleImageUploader({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange(await uploadFile(file));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xatolik");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {value ? (
        <div className="relative h-40 w-full overflow-hidden rounded-xl border border-white/10">
          <Image src={value} alt="" fill sizes="600px" className="object-cover" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-navy-950/80 text-white backdrop-blur-md hover:bg-rose-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <label className="flex h-40 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-white/15 bg-navy-950/50 text-slate-400 transition-colors hover:border-orange-500/50 hover:text-orange-300">
          {busy ? (
            <Loader2 className="h-7 w-7 animate-spin" />
          ) : (
            <>
              <Upload className="h-7 w-7" />
              <span className="text-sm font-medium">
                Kompyuterdan rasm tanlang
              </span>
              <span className="text-xs text-slate-500">JPG, PNG · 8 MB gacha</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={onPick}
            disabled={busy}
            className="hidden"
          />
        </label>
      )}
      {error && <p className="text-xs text-rose-300">{error}</p>}
    </div>
  );
}

function GalleryUploader({
  value,
  onChange,
}: {
  value: string[];
  onChange: (urls: string[]) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;
    setBusy(true);
    setError("");
    try {
      const urls = await Promise.all(files.map(uploadFile));
      onChange([...value, ...urls]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xatolik");
    } finally {
      setBusy(false);
    }
  };

  const removeAt = (i: number) =>
    onChange(value.filter((_, idx) => idx !== i));

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {value.map((url, i) => (
          <div
            key={i}
            className="relative aspect-square overflow-hidden rounded-lg border border-white/10"
          >
            <Image src={url} alt="" fill sizes="160px" className="object-cover" />
            <button
              type="button"
              onClick={() => removeAt(i)}
              className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-md bg-navy-950/80 text-white backdrop-blur-md hover:bg-rose-500"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}

        <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-white/15 bg-navy-950/50 text-slate-400 transition-colors hover:border-orange-500/50 hover:text-orange-300">
          {busy ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            <>
              <ImagePlus className="h-6 w-6" />
              <span className="text-[11px]">Qo'shish</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={onPick}
            disabled={busy}
            className="hidden"
          />
        </label>
      </div>
      {error && <p className="text-xs text-rose-300">{error}</p>}
    </div>
  );
}

/* ─────────────────────── small helpers ─────────────────────── */

const inputCls =
  "w-full rounded-xl border border-white/10 bg-navy-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-orange-500/60";

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-slate-300">{label}</label>
      {children}
    </div>
  );
}

function Pair({
  label,
  label2,
  children,
}: {
  label: string;
  label2: string;
  children: React.ReactNode;
}) {
  const [a, b] = Array.isArray(children) ? children : [children, null];
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-300">{label}</label>
        {a}
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-slate-300">{label2}</label>
        {b}
      </div>
    </div>
  );
}

function Input({
  value,
  onChange,
  required,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      placeholder={placeholder}
      className={inputCls}
    />
  );
}

function Textarea({
  value,
  onChange,
  rows = 2,
}: {
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      className={`${inputCls} resize-none`}
    />
  );
}
