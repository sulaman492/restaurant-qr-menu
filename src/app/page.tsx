import Link from "next/link";
import { ArrowRight, QrCode, UtensilsCrossed } from "lucide-react";
import { VALID_TABLES } from "@/lib/table";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-xl border border-neutral-200 bg-white p-6 sm:p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-black text-white">
              <UtensilsCrossed size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                THE FOOD HOUSE
              </h1>
              <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
                QR Table Ordering
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-neutral-600">
            Select a table below to preview the customer digital menu, or open
            the owner QR code generator to download QR codes for Tables 1–3.
          </p>

          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Customer Menu by Table
            </h2>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {VALID_TABLES.map((table) => (
                <Link
                  key={table}
                  href={`/menu?table=${table}`}
                  className="flex items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 py-3.5 text-sm font-semibold text-neutral-950 transition-colors hover:border-black hover:bg-neutral-50"
                >
                  <span>Table {table}</span>
                  <ArrowRight size={16} />
                </Link>
              ))}
            </div>
          </div>

          <div className="my-6 border-t border-neutral-200" />

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Restaurant Owner
            </h2>

            <Link
              href="/qr-generator"
              className="mt-3 flex items-center justify-between rounded-lg bg-black px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              <span className="flex items-center gap-2">
                <QrCode size={17} />
                <span>Open QR Code Generator</span>
              </span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
