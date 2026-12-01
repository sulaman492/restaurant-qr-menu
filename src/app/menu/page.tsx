"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";

import MenuHeader from "@/components/menu/MenuHeader";
import CategoryNav from "@/components/menu/CategoryNav";
import ProductGrid from "@/components/menu/ProductGrid";
import { categories } from "@/data/categories";
import { RESTAURANT_BANNER_IMAGE } from "@/data/product";
import { useCart } from "@/context/CardContext";
import { useTableNumber } from "@/hooks/useTableNumber";
import { formatPKR } from "@/lib/table";

function MenuPageContent() {
  const tableNumber = useTableNumber(true);
  const { totalItems, subtotal } = useCart();

  const [activeCategory, setActiveCategory] = useState(categories[0].slug);

  const activeCategoryName =
    categories.find((c) => c.slug === activeCategory)?.name ?? activeCategory;

  return (
    <main className="min-h-screen bg-neutral-50 pb-24 sm:pb-12">
      <MenuHeader tableNumber={tableNumber} />

      {/* Prominent Responsive Restaurant Banner */}
      <section className="mx-auto max-w-5xl px-4 pt-4 sm:px-6 sm:pt-6">
        <div className="relative h-52 w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 sm:h-72 md:h-80">
          <Image
            src={RESTAURANT_BANNER_IMAGE}
            alt="The Food House signature kitchen banner"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
          <div className="absolute inset-0 bg-black/55" />

          <div className="relative z-10 flex h-full flex-col justify-between p-5 text-white sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-md bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
                Table {tableNumber}
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-200">
                Dine-In Service
              </span>
            </div>

            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
                THE FOOD HOUSE
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-200 sm:text-sm">
                Handcrafted burgers, stone-baked pizzas, chilled drinks, and
                signature dips prepared fresh to order for your table.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-5">
        <CategoryNav
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="text-lg font-bold tracking-tight text-neutral-950 sm:text-xl">
            {activeCategoryName}
          </h3>
          <span className="text-xs text-neutral-500">
            Ordering for Table {tableNumber}
          </span>
        </div>

        <ProductGrid activeCategory={activeCategory} />
      </section>

      {/* Mobile-first sticky cart bar when items are in cart */}
      {totalItems > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-neutral-200 bg-white p-3 sm:hidden">
          <Link
            href={`/cart?table=${tableNumber}`}
            className="mx-auto flex max-w-md items-center justify-between rounded-lg bg-black px-4 py-3 text-sm font-semibold text-white"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag size={16} />
              <span>
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span>{formatPKR(subtotal)}</span>
              <ArrowRight size={16} />
            </div>
          </Link>
        </div>
      )}
    </main>
  );
}

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-neutral-50">
          <p className="text-sm text-neutral-500">Loading menu...</p>
        </main>
      }
    >
      <MenuPageContent />
    </Suspense>
  );
}
