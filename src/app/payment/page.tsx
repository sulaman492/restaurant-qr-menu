"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

import { useCart } from "@/context/CardContext";
import { useTableNumber } from "@/hooks/useTableNumber";
import { createAndSaveOrder, loadCheckoutDraft } from "@/lib/orders";
import { formatPKR, parseTableNumber } from "@/lib/table";
import {
  getPaymentMethodLabel,
  type CheckoutDraft,
  type OrderRecord,
} from "@/types/order";

function PaymentPageContent() {
  const router = useRouter();
  const urlTableNumber = useTableNumber(false);
  const { clearCart } = useCart();

  const [draft, setDraft] = useState<CheckoutDraft | null>(null);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(
    null
  );
  const [mobile, setMobile] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadedDraft = loadCheckoutDraft();

    if (!loadedDraft) {
      router.replace(`/menu?table=${urlTableNumber}`);
      return;
    }

    setDraft(loadedDraft);
    setMobile(loadedDraft.customer.phone || "");
  }, [router, urlTableNumber]);

  const effectiveTable = draft
    ? parseTableNumber(draft.tableNumber, urlTableNumber)
    : urlTableNumber;

  function handlePaymentSubmit(event: FormEvent) {
    event.preventDefault();
    if (!draft) return;

    setError("");

    const isCash = draft.paymentMethod === "cash";
    const trimmedMobile = mobile.trim();

    if (!isCash) {
      if (!/^03\d{9}$/.test(trimmedMobile)) {
        setError("Enter a valid 11-digit mobile wallet number (03XXXXXXXXX).");
        return;
      }

      if (pin.length !== 4) {
        setError("Enter the 4-digit demo PIN.");
        return;
      }

      if (pin !== "1234") {
        setError("Invalid demo PIN. Use 1234 for this simulation.");
        return;
      }
    }

    setLoading(true);

    const paymentLabel = getPaymentMethodLabel(draft.paymentMethod);

    const order = createAndSaveOrder({
      customer: draft.customer,
      tableNumber: effectiveTable,
      items: draft.items,
      subtotal: draft.subtotal,
      paymentMethod: draft.paymentMethod,
      paymentResult: isCash
        ? "Cash on Counter / Table"
        : `Paid via ${paymentLabel} (Simulated Demo)`,
      isSimulatedPayment: !isCash,
    });

    clearCart();
    setLoading(false);

    if (isCash) {
      router.push(
        `/order-confirmation?orderId=${encodeURIComponent(order.orderId)}&table=${effectiveTable}`
      );
      return;
    }

    setCompletedOrder(order);
  }

  if (completedOrder) {
    const paymentName = getPaymentMethodLabel(completedOrder.paymentMethod);

    return (
      <main className="min-h-screen bg-neutral-50">
        <header className="border-b border-neutral-200 bg-white">
          <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3.5 sm:px-6">
            <span className="text-sm font-bold tracking-tight text-neutral-950">
              THE FOOD HOUSE
            </span>
            <span className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-semibold text-neutral-900">
              Table {completedOrder.tableNumber}
            </span>
          </div>
        </header>

        <div className="mx-auto max-w-lg px-4 py-10 sm:px-6">
          <section className="rounded-xl border border-neutral-200 bg-white p-6 text-center sm:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-black">
              <CheckCircle2 size={30} />
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Simulated Demo Payment
            </p>

            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-neutral-950">
              Payment Successful
            </h1>

            <p className="mt-2 text-sm text-neutral-600">
              Your {paymentName} demo payment for{" "}
              <span className="font-semibold text-neutral-950">
                {formatPKR(completedOrder.subtotal)}
              </span>{" "}
              has been simulated successfully.
            </p>

            <div className="mt-6 space-y-2.5 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-left text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-neutral-500">Order Number</span>
                <span className="font-mono font-semibold text-neutral-950">
                  {completedOrder.orderId}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-neutral-500">Table</span>
                <span className="font-semibold text-neutral-950">
                  Table {completedOrder.tableNumber}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-neutral-500">Method</span>
                <span className="font-semibold text-neutral-950">
                  {paymentName} (Demo)
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-neutral-500">Amount</span>
                <span className="font-bold text-neutral-950">
                  {formatPKR(completedOrder.subtotal)}
                </span>
              </div>
            </div>

            <p className="mt-4 rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs leading-relaxed text-neutral-600">
              Demo notice: No real payment gateway was contacted and no real
              money was transferred.
            </p>

            <button
              type="button"
              onClick={() =>
                router.push(
                  `/order-confirmation?orderId=${encodeURIComponent(completedOrder.orderId)}&table=${completedOrder.tableNumber}`
                )
              }
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              <span>View Order Confirmation</span>
              <ArrowRight size={16} />
            </button>
          </section>
        </div>
      </main>
    );
  }

  if (!draft) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50">
        <p className="text-sm text-neutral-500">Loading payment details...</p>
      </main>
    );
  }

  const isCash = draft.paymentMethod === "cash";
  const paymentName = getPaymentMethodLabel(draft.paymentMethod);

  return (
    <main className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link
            href={`/checkout?table=${effectiveTable}`}
            className="flex items-center gap-1.5 text-sm font-medium text-neutral-900 hover:text-neutral-600"
          >
            <ArrowLeft size={17} />
            <span>Back to Checkout</span>
          </Link>

          <h1 className="text-base font-bold text-neutral-950 sm:text-lg">
            Demo Payment
          </h1>

          <span className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-semibold text-neutral-900">
            Table {effectiveTable}
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-lg px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
            Simulated Wallet Checkout
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
            {paymentName} Demo Payment
          </h2>
        </div>

        <form
          onSubmit={handlePaymentSubmit}
          noValidate
          className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6"
        >
          <div className="flex items-baseline justify-between border-b border-neutral-200 pb-4">
            <span className="text-sm text-neutral-500">Total Amount</span>
            <span className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              {formatPKR(draft.subtotal)}
            </span>
          </div>

          {!isCash && (
            <>
              <div className="mt-4 rounded-lg border border-neutral-200 bg-neutral-50 p-3.5 text-xs leading-relaxed text-neutral-700">
                <strong className="font-semibold text-neutral-950">
                  Simulated / Demo Payment Only:
                </strong>{" "}
                Do not enter real wallet credentials. No real money will be
                transferred. Use demo PIN{" "}
                <strong className="font-mono text-neutral-950">1234</strong>.
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="wallet-mobile"
                    className="mb-1.5 block text-sm font-medium text-neutral-900"
                  >
                    {paymentName} Mobile Number
                  </label>
                  <input
                    id="wallet-mobile"
                    type="tel"
                    inputMode="numeric"
                    value={mobile}
                    onChange={(event) =>
                      setMobile(
                        event.target.value.replace(/\D/g, "").slice(0, 11)
                      )
                    }
                    placeholder="03XXXXXXXXX"
                    className="w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-3 text-sm text-neutral-950 outline-none transition-colors focus:border-black"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-pin"
                    className="mb-1.5 block text-sm font-medium text-neutral-900"
                  >
                    Demo PIN
                  </label>
                  <input
                    id="demo-pin"
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={pin}
                    onChange={(event) =>
                      setPin(event.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    placeholder="Enter 1234"
                    className="w-full rounded-lg border border-neutral-200 bg-white px-3.5 py-3 text-sm tracking-widest text-neutral-950 outline-none transition-colors focus:border-black"
                  />
                  <p className="mt-1.5 text-xs text-neutral-500">
                    Demo PIN accepted: <span className="font-mono">1234</span>
                  </p>
                </div>
              </div>
            </>
          )}

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-black bg-neutral-100 p-3 text-sm font-medium text-neutral-950"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>
              {loading
                ? "Simulating Payment..."
                : isCash
                  ? "Place Order"
                  : `Confirm ${paymentName} Demo Payment`}
            </span>
            <ArrowRight size={16} />
          </button>

          <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-neutral-500">
            <ShieldCheck size={14} />
            <span>Demo mode — no real money is transferred</span>
          </div>
        </form>
      </div>
    </main>
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-neutral-50">
          <p className="text-sm text-neutral-500">Loading payment details...</p>
        </main>
      }
    >
      <PaymentPageContent />
    </Suspense>
  );
}
