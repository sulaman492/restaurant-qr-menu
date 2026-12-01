"use client";

import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import { useCart } from "@/context/CardContext";
import { useTableNumber } from "@/hooks/useTableNumber";
import { formatPKR } from "@/lib/table";

function CartPageContent() {
  const tableNumber = useTableNumber(false);

  const {
    items,
    totalItems,
    subtotal,
    isHydrated,
    updateQuantity,
    removeFromCart,
  } = useCart();

  if (!isHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50">
        <p className="text-sm text-neutral-500">Loading cart...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link
            href={`/menu?table=${tableNumber}`}
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-900 hover:text-neutral-600"
          >
            <ArrowLeft size={17} />
            <span>Back to Menu</span>
          </Link>

          <h1 className="text-base font-bold text-neutral-950 sm:text-lg">
            Your Cart
          </h1>

          <span className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-semibold text-neutral-900">
            Table {tableNumber}
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Table {tableNumber} Order
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
              Review Your Cart
            </h2>
          </div>

          <p className="text-sm text-neutral-500">
            {totalItems} {totalItems === 1 ? "item" : "items"}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="rounded-xl border border-neutral-200 bg-white px-5 py-14 text-center">
            <ShoppingBag size={40} className="mx-auto text-neutral-300" />

            <h3 className="mt-4 text-lg font-bold text-neutral-950">
              Your cart is empty
            </h3>

            <p className="mt-1.5 text-sm text-neutral-500">
              Browse the menu for Table {tableNumber} and add items to begin.
            </p>

            <Link
              href={`/menu?table=${tableNumber}`}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              <span>Return to Menu</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
            <section className="space-y-3">
              {items.map(({ product, quantity }) => (
                <article
                  key={product.id}
                  className="flex gap-3.5 rounded-lg border border-neutral-200 bg-white p-3 sm:gap-4 sm:p-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-neutral-100 sm:h-24 sm:w-24">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-neutral-950 sm:text-base">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-neutral-500 sm:text-sm">
                          {formatPKR(product.price)} each
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="rounded-md p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-black"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-lg border border-neutral-200 bg-neutral-50">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          aria-label={`Decrease ${product.name} quantity`}
                          className="flex h-8 w-8 items-center justify-center text-neutral-700 hover:text-black"
                        >
                          <Minus size={14} />
                        </button>

                        <span className="min-w-7 text-center text-sm font-semibold text-neutral-950">
                          {quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          aria-label={`Increase ${product.name} quantity`}
                          className="flex h-8 w-8 items-center justify-center text-neutral-700 hover:text-black"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-neutral-950">
                        {formatPKR(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <aside className="h-fit rounded-xl border border-neutral-200 bg-white p-5">
              <h3 className="text-base font-bold text-neutral-950">
                Order Summary
              </h3>

              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Table</span>
                  <span className="font-medium text-neutral-950">
                    Table {tableNumber}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500">
                    Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})
                  </span>
                  <span className="font-medium text-neutral-950">
                    {formatPKR(subtotal)}
                  </span>
                </div>
              </div>

              <div className="my-4 border-t border-neutral-200" />

              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-neutral-950">
                  Total
                </span>
                <span className="text-xl font-bold text-neutral-950">
                  {formatPKR(subtotal)}
                </span>
              </div>

              <Link
                href={`/checkout?table=${tableNumber}`}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </Link>

              <Link
                href={`/menu?table=${tableNumber}`}
                className="mt-2.5 flex w-full items-center justify-center rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-50"
              >
                Add More Items
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default function CartPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-neutral-50">
          <p className="text-sm text-neutral-500">Loading cart...</p>
        </main>
      }
    >
      <CartPageContent />
    </Suspense>
  );
}
