import { NextResponse } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("equipment")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message, data: [] },
        { status: 200 }
      );
    }

    return NextResponse.json({ ok: true, data: data ?? [] });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message, data: [] });
  }
}
