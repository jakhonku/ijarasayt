"use server";

import { revalidatePath } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { assertAdmin } from "@/lib/admin-auth";
import type { EquipmentInput } from "@/lib/supabase/types";

interface ActionResult {
  ok: boolean;
  error?: string;
}

function sanitize(input: EquipmentInput): EquipmentInput {
  return {
    ...input,
    price: Number(input.price) || 0,
    sort_order: Number(input.sort_order) || 0,
    gallery: (input.gallery ?? []).filter((g) => g.trim() !== ""),
    specs: (input.specs ?? []).filter(
      (s) => s.label_uz.trim() !== "" || s.value.trim() !== ""
    ),
    image: input.image.trim(),
  };
}

export async function createEquipment(
  input: EquipmentInput
): Promise<ActionResult> {
  try {
    await assertAdmin();
    const supabase = createAdminClient();
    const { error } = await supabase.from("equipment").insert(sanitize(input));
    if (error) return { ok: false, error: error.message };
    revalidatePath("/");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Error" };
  }
}

export async function updateEquipment(
  id: string,
  input: EquipmentInput
): Promise<ActionResult> {
  try {
    await assertAdmin();
    const supabase = createAdminClient();
    const { error } = await supabase
      .from("equipment")
      .update(sanitize(input))
      .eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Error" };
  }
}

export async function deleteEquipment(id: string): Promise<ActionResult> {
  try {
    await assertAdmin();
    const supabase = createAdminClient();
    const { error } = await supabase.from("equipment").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Error" };
  }
}

export async function toggleAvailability(
  id: string,
  available: boolean
): Promise<ActionResult> {
  try {
    await assertAdmin();
    const supabase = createAdminClient();
    const { error } = await supabase
      .from("equipment")
      .update({ available })
      .eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Error" };
  }
}
