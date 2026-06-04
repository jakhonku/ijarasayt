"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { EquipmentRow } from "@/lib/supabase/types";

interface EquipmentContextValue {
  /** null while loading, then the array (possibly empty) from the backend. */
  rows: EquipmentRow[] | null;
  loading: boolean;
}

const EquipmentContext = createContext<EquipmentContextValue>({
  rows: null,
  loading: true,
});

export function EquipmentProvider({ children }: { children: ReactNode }) {
  const [rows, setRows] = useState<EquipmentRow[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/equipment")
      .then((r) => r.json())
      .then((json) => {
        if (!active) return;
        setRows(json?.ok && Array.isArray(json.data) ? json.data : []);
      })
      .catch(() => {
        if (active) setRows([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <EquipmentContext.Provider value={{ rows, loading }}>
      {children}
    </EquipmentContext.Provider>
  );
}

export function useEquipment() {
  return useContext(EquipmentContext);
}
