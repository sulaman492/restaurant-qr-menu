"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Receipt, UtensilsCrossed } from "lucide-react";

import { useTableNumber } from "@/hooks/useTableNumber";
import { findOrderById } from "@/lib/orders";
import { formatPKR, parseTableNumber } from "@/lib/table";
import { getPaymentMethodLabel, type OrderRecord } from "@/types/order";

function formatOrderDateTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return "Just now";
  }

  return date.toLocaleString("en-PK", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const fallbackTable = useTableNumber(false);

  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [checkedStorage, setCheckedStorage] = useState(false);

  useEffect(() => {
    setOrder(findOrderById(orderId));
    setCheckedStorage(true);
  }, [orderId]);

  if (!checkedStorage) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50">
        <p className="text-sm text-neutral-500">Loading order confirmation...</p>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
        <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-8 text-center">
          <Receipt size={38} className="mx-auto text-neutral-300" />

          <h1 className="mt-4 text-xl font-bold text-neutral-950">
            Order not found
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            We couldn&apos;t locate that order on this device.
          </p>

          <Link
            href={`/menu?table=${fallbackTable}`}
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
          >
            Return to Menu
          </Link>
        </div>
      </main>
    );
  }

  const tableNumber = parseTableNumber(order.tableNumber, fallbackTable);
  const paymentName = getPaymentMethodLabel(order.paymentMethod);

  return (
    <main className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white">
              <UtensilsCrossed size={16} />
            </div>
            <span className="text-sm font-bold tracking-tight text-neutral-950 sm:text-base">
              THE FOOD HOUSE
            </span>
          </div>

          <span className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-semibold text-neutral-900">
            Table {tableNumber}
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Confirmation Hero */}
        <section className="rounded-xl border border-neutral-200 bg-white p-6 text-center sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-black">
            <CheckCircle2 size={32} />
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
            Order Placed Successfully
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            {order.customer.name
              ? `Thank you, ${order.customer.name}. Your order has been recorded for Table ${tableNumber}.`
              : `Thank you. Your order has been recorded for Table ${tableNumber}.`}
          </p>

          <div className="mt-6 inline-block rounded-lg border border-neutral-200 bg-neutral-50 px-5 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Order Number
            </p>
            <p className="mt-1 font-mono text-lg font-bold tracking-wide text-neutral-950 sm:text-xl">
              {order.orderId}
            </p>
          </div>
        </section>

        {/* Order Metadata & Items */}
        <section className="mt-4 rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-neutral-950">
            Order Details
          </h2>

          <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
              <dt className="text-xs text-neutral-500">Table Number</dt>
              <dd className="mt-0.5 font-semibold text-neutral-950">
                Table {tableNumber}
              </dd>
            </div>

            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
              <dt className="text-xs text-neutral-500">Order Date & Time</dt>
              <dd className="mt-0.5 font-semibold text-neutral-950">
                {formatOrderDateTime(order.createdAt)}
              </dd>
            </div>

            {order.customer.name && (
              <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
                <dt className="text-xs text-neutral-500">Customer Name</dt>
                <dd className="mt-0.5 font-semibold text-neutral-950">
                  {order.customer.name}
                </dd>
              </div>
            )}

            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3">
              <dt className="text-xs text-neutral-500">Mobile Number</dt>
              <dd className="mt-0.5 font-semibold text-neutral-950">
                {order.customer.phone}
              </dd>
            </div>
          </dl>

          <div className="my-5 border-t border-neutral-200" />

          <h3 className="text-sm font-bold text-neutral-950">Ordered Items</h3>

          <div className="mt-3 space-y-3">
            {order.items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-start justify-between gap-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-neutral-950">
                    {product.name}
                  </p>
                  <p className="text-xs text-neutral-500">
                    Qty: {quantity} × {formatPKR(product.price)}
                  </p>
                </div>

                <span className="shrink-0 font-semibold text-neutral-950">
                  {formatPKR(product.price * quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="my-5 border-t border-neutral-200" />

          <div className="flex items-baseline justify-between">
            <span className="text-sm font-semibold text-neutral-950">
              Total Amount
            </span>
            <span className="text-xl font-bold text-neutral-950">
              {formatPKR(order.subtotal)}
            </span>
          </div>
        </section>

        {/* Payment Details */}
        <section className="mt-4 rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-neutral-950">
            Payment Summary
          </h2>

          <div className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-neutral-500">Payment Method</span>
              <span className="font-semibold text-neutral-950">
                {paymentName}
              </span>
            </div>

            <div className="flex justify-between gap-2">
              <span className="text-neutral-500">Payment Result</span>
              <span className="font-semibold text-neutral-950">
                {order.paymentResult}
              </span>
            </div>
          </div>

          {order.isSimulatedPayment && (
            <p className="mt-4 rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs leading-relaxed text-neutral-600">
              This was a simulated demo payment. No real money was transferred.
            </p>
          )}
        </section>

        <div className="mt-6">
          <Link
            href={`/menu?table=${tableNumber}`}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
          >
            <UtensilsCrossed size={16} />
            <span>Back to Menu (Table {tableNumber})</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-neutral-50">
          <p className="text-sm text-neutral-500">
            Loading order confirmation...
          </p>
        </main>
      }
    >
      <OrderConfirmationContent />
    </Suspense>
  );
}
