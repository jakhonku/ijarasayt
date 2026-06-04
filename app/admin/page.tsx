import { createAdminClient } from "@/lib/supabase/admin";
import type { EquipmentRow } from "@/lib/supabase/types";
import EquipmentManager from "./EquipmentManager";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  let rows: EquipmentRow[] = [];
  let loadError: string | null = null;

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("equipment")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error) loadError = error.message;
    else rows = (data as EquipmentRow[]) ?? [];
  } catch (e) {
    loadError = e instanceof Error ? e.message : "Connection error";
  }

  return <EquipmentManager initialRows={rows} loadError={loadError} />;
}
