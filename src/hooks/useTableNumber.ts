"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/context/CardContext";
import { parseTableNumber, type ValidTableNumber } from "@/lib/table";

/**
 * Resolves the active table number (1-3), keeps it synced with CartContext
 * across the entire customer journey, and defaults invalid/missing values to 1.
 */
export function useTableNumber(preferUrlFallbackToOne = false): ValidTableNumber {
  const searchParams = useSearchParams();
  const { tableNumber: storedTable, setTableNumber, isHydrated } = useCart();

  const rawParam = searchParams.get("table");
  const hasParam = rawParam !== null;

  const resolvedTable: ValidTableNumber = hasParam
    ? parseTableNumber(rawParam, 1)
    : preferUrlFallbackToOne
      ? 1
      : storedTable;

  useEffect(() => {
    if (!isHydrated) return;

    if (hasParam) {
      const next = parseTableNumber(rawParam, 1);
      if (next !== storedTable) {
        setTableNumber(next);
      }
    } else if (preferUrlFallbackToOne && storedTable !== 1) {
      setTableNumber(1);
    }
  }, [hasParam, rawParam, preferUrlFallbackToOne, storedTable, setTableNumber, isHydrated]);

  return resolvedTable;
}
