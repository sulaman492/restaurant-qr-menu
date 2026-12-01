"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { useCart } from "@/context/CardContext";
import { useTableNumber } from "@/hooks/useTableNumber";
import { createAndSaveOrder, saveCheckoutDraft } from "@/lib/orders";
import { formatPKR } from "@/lib/table";
import type { PaymentMethod } from "@/types/order";

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  title: string;
  description: string;
}[] = [
  {
    id: "cash",
    title: "Cash",
    description: "Place your order directly and pay at the counter or table.",
  },
  {
    id: "easypaisa",
    title: "EasyPaisa",
    description: "Simulated mobile wallet payment (Demo mode).",
  },
  {
    id: "jazzcash",
    title: "JazzCash",
    description: "Simulated mobile wallet payment (Demo mode).",
  },
];

function CheckoutPageContent() {
  const router = useRouter();
  const tableNumber = useTableNumber(false);

  const { items, subtotal, totalItems, isHydrated, clearCart } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

    const trimmedPhone = phone.trim();
    const trimmedName = name.trim();

    if (!/^03\d{9}$/.test(trimmedPhone)) {
      setError("Enter a valid 11-digit mobile number (03XXXXXXXXX).");
      return;
    }

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    const customer = {
      ...(trimmedName ? { name: trimmedName } : {}),
      phone: trimmedPhone,
    };

    if (paymentMethod === "cash") {
      setSubmitting(true);
      const order = createAndSaveOrder({
        customer,
        tableNumber,
        items,
        subtotal,
        paymentMethod: "cash",
        paymentResult: "Cash on Counter / Table",
        isSimulatedPayment: false,
      });
      clearCart();
      router.push(
        `/order-confirmation?orderId=${encodeURIComponent(order.orderId)}&table=${tableNumber}`
      );
      return;
    }

    saveCheckoutDraft({
      customer,
      tableNumber,
      paymentMethod,
      items,
      subtotal,
      createdAt: new Date().toISOString(),
    });

    router.push(`/payment?table=${tableNumber}`);
  }

  if (!isHydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50">
        <p className="text-sm text-neutral-500">Loading checkout...</p>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
        <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-8 text-center">
          <h1 className="text-xl font-bold text-neutral-950">
            Your cart is empty
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Add items from the menu before checking out.
          </p>
          <Link
            href={`/menu?table=${tableNumber}`}
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
          >
            Back to Menu
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link
            href={`/cart?table=${tableNumber}`}
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-900 hover:text-neutral-600"
          >
            <ArrowLeft size={17} />
            <span>Back to Cart</span>
          </Link>

          <h1 className="text-base font-bold text-neutral-950 sm:text-lg">
            Checkout
          </h1>

          <span className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-semibold text-neutral-900">
            Table {tableNumber}
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
            Dine-In · Table {tableNumber}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
            Complete Your Order
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid gap-6 lg:grid-cols-[1fr_340px]"
        >
          <div className="space-y-5">
            {/* Customer Details */}
            <section className="rounded-xl border border-neutral-200 bg-white p-5">
              <h3 className="text-base font-bold text-neutral-950">
                Customer Details
              </h3>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="mb-1.5 block text-sm font-medium text-neutral-900"
                  >
                    Customer Name{" "}
                    <span className="font-normal text-neutral-500">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-3 text-sm text-neutral-950 outline-none transition-colors focus:border-black"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="mb-1.5 block text-sm font-medium text-neutral-900"
                  >
                    Mobile Phone Number{" "}
                    <span className="text-neutral-950">*</span>
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={phone}
                    onChange={(event) =>
                      setPhone(
                        event.target.value.replace(/\D/g, "").slice(0, 11)
                      )
                    }
                    placeholder="03XXXXXXXXX"
                    className="w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-3 text-sm text-neutral-950 outline-none transition-colors focus:border-black"
                  />
                  <p className="mt-1.5 text-xs text-neutral-500">
                    Required 11-digit mobile number (e.g. 03001234567).
                  </p>
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="rounded-xl border border-neutral-200 bg-white p-5">
              <h3 className="text-base font-bold text-neutral-950">
                Select Payment Method
              </h3>

              <div className="mt-4 space-y-2.5">
                {PAYMENT_OPTIONS.map((option) => {
                  const selected = paymentMethod === option.id;

                  return (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                        selected
                          ? "border-black bg-neutral-50"
                          : "border-neutral-200 bg-white hover:border-neutral-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option.id}
                        checked={selected}
                        onChange={() => setPaymentMethod(option.id)}
                        className="mt-0.5 h-4 w-4 accent-black"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-neutral-950">
                            {option.title}
                          </span>
                          {selected && (
                            <Check size={15} className="text-black" />
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          {option.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>

              {paymentMethod !== "cash" && (
                <div className="mt-4 rounded-lg border border-neutral-200 bg-neutral-50 p-3.5 text-xs leading-relaxed text-neutral-700">
                  <strong className="font-semibold text-neutral-950">
                    Simulated Demo Payment:
                  </strong>{" "}
                  No real payment gateway is connected and no real money will be
                  transferred.
                </div>
              )}
            </section>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-black bg-neutral-100 p-3.5 text-sm font-medium text-neutral-950"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>
                {submitting
                  ? "Placing Order..."
                  : paymentMethod === "cash"
                    ? "Place Order"
                    : "Continue to Demo Payment"}
              </span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Order Summary */}
          <aside className="h-fit rounded-xl border border-neutral-200 bg-white p-5">
            <h3 className="text-base font-bold text-neutral-950">
              Order Summary
            </h3>

            <div className="mt-4 space-y-3">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex justify-between gap-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-neutral-950">
                      {product.name}
                    </p>
                    <p className="text-xs text-neutral-500">Qty: {quantity}</p>
                  </div>
                  <span className="shrink-0 font-medium text-neutral-950">
                    {formatPKR(product.price * quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="my-4 border-t border-neutral-200" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-neutral-500">
                <span>Table</span>
                <span className="font-medium text-neutral-950">
                  Table {tableNumber}
                </span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Items</span>
                <span className="font-medium text-neutral-950">
                  {totalItems}
                </span>
              </div>
            </div>

            <div className="my-4 border-t border-neutral-200" />

            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-neutral-950">
                Total Amount
              </span>
              <span className="text-xl font-bold text-neutral-950">
                {formatPKR(subtotal)}
              </span>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-neutral-50">
          <p className="text-sm text-neutral-500">Loading checkout...</p>
        </main>
      }
    >
      <CheckoutPageContent />
    </Suspense>
  );
}
