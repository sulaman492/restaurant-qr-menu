"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Download, ExternalLink, QrCode, RefreshCw } from "lucide-react";

import { generateTableQR, getAppBaseUrl, getTableMenuUrl } from "@/lib/qr";
import { VALID_TABLES, type ValidTableNumber } from "@/lib/table";

interface TableQRItem {
  table: ValidTableNumber;
  url: string;
  image: string;
}

export default function QRGeneratorPage() {
  const [qrCodes, setQrCodes] = useState<TableQRItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [baseUrl, setBaseUrl] = useState("");

  const buildQRCodes = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      setBaseUrl(getAppBaseUrl());

      const generated = await Promise.all(
        VALID_TABLES.map(async (table) => {
          const [image, url] = await Promise.all([
            generateTableQR(table),
            Promise.resolve(getTableMenuUrl(table)),
          ]);
          return { table, url, image };
        })
      );

      setQrCodes(generated);
    } catch {
      setError("Unable to generate table QR codes. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    buildQRCodes();
  }, [buildQRCodes]);

  function downloadQR(table: ValidTableNumber, image: string) {
    const link = document.createElement("a");
    link.href = image;
    link.download = `table-${table}-qr.png`;
    link.click();
  }

  return (
    <main className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="text-base font-bold tracking-tight text-neutral-950"
          >
            THE FOOD HOUSE
          </Link>

          <Link
            href="/menu?table=1"
            className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-semibold text-neutral-900 hover:bg-neutral-50"
          >
            Open Menu
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              <QrCode size={15} />
              <span>Owner Tools</span>
            </div>

            <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
              Table QR Code Generator
            </h1>

            <p className="mt-1.5 max-w-xl text-sm text-neutral-500">
              Download and print these 3 QR codes for your restaurant tables.
              Scanning a code opens the digital menu with the table number
              selected automatically.
            </p>
          </div>

          <button
            type="button"
            onClick={buildQRCodes}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:opacity-50"
          >
            <RefreshCw size={15} />
            <span>{loading ? "Generating..." : "Regenerate"}</span>
          </button>
        </div>

        {/* Base URL & Production Warning */}
        <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Active Base URL (NEXT_PUBLIC_APP_URL)
            </span>
            <code className="rounded bg-neutral-100 px-2.5 py-1 font-mono text-xs text-neutral-950">
              {baseUrl || "Loading..."}
            </code>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-neutral-600">
            <strong className="font-semibold text-neutral-950">
              Production note:
            </strong>{" "}
            QR codes printed for customers must point to your live deployed
            website URL (for example{" "}
            <code className="font-mono text-neutral-950">
              https://your-restaurant.vercel.app
            </code>
            ), not <code className="font-mono text-neutral-950">localhost</code>.
            Set <code className="font-mono text-neutral-950">NEXT_PUBLIC_APP_URL</code>{" "}
            in your production environment before generating final print QR
            codes.
          </p>
        </section>

        {error && (
          <p
            role="alert"
            className="mt-6 rounded-lg border border-black bg-neutral-100 p-4 text-sm font-medium text-neutral-950"
          >
            {error}
          </p>
        )}

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {qrCodes.map(({ table, url, image }) => (
            <article
              key={table}
              className="flex flex-col items-center rounded-xl border border-neutral-200 bg-white p-5 text-center"
            >
              <span className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-neutral-950">
                Table {table}
              </span>

              <div className="mt-4 overflow-hidden rounded-lg border border-neutral-200 bg-white p-2">
                <Image
                  src={image}
                  alt={`Table ${table} QR code`}
                  width={200}
                  height={200}
                  unoptimized
                  className="h-44 w-44 sm:h-48 sm:w-48"
                />
              </div>

              <p className="mt-3 break-all font-mono text-xs text-neutral-500">
                {url}
              </p>

              <div className="mt-4 flex w-full flex-col gap-2">
                <button
                  type="button"
                  onClick={() => downloadQR(table, image)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
                >
                  <Download size={14} />
                  <span>Download QR (PNG)</span>
                </button>

                <Link
                  href={`/menu?table=${table}`}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-xs font-medium text-neutral-900 transition-colors hover:bg-neutral-50"
                >
                  <span>Preview Table {table} Menu</span>
                  <ExternalLink size={13} />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
