"use client";

import Link from "next/link";
import { ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useCart } from "@/context/CardContext";
import type { ValidTableNumber } from "@/lib/table";

interface MenuHeaderProps {
  tableNumber: ValidTableNumber;
}

export default function MenuHeader({ tableNumber }: MenuHeaderProps) {
  const { totalItems } = useCart();

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <Link
          href={`/menu?table=${tableNumber}`}
          className="flex min-w-0 items-center gap-2.5"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-black text-white">
            <UtensilsCrossed size={18} />
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-base font-bold tracking-tight text-neutral-950 sm:text-lg">
              THE FOOD HOUSE
            </h1>
            <p className="text-[10px] uppercase tracking-[0.16em] text-neutral-500">
              Dine-In Digital Menu
            </p>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs font-semibold text-neutral-900">
            Table {tableNumber}
          </span>

          <Link
            href={`/cart?table=${tableNumber}`}
            className="relative flex h-10 items-center gap-2 rounded-lg bg-black px-3 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
            aria-label={`Open cart (${totalItems} items)`}
          >
            <ShoppingBag size={16} />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex min-w-5 items-center justify-center rounded bg-white px-1.5 py-0.5 text-[11px] font-bold text-black">
              {totalItems}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
