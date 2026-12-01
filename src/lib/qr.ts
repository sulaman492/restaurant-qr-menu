import QRCode from "qrcode";
import { parseTableNumber } from "@/lib/table";

export function getAppBaseUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_APP_URL?.trim();

  if (configuredUrl) {
    return configuredUrl.replace(/\/+$/, "");
  }

  if (typeof window !== "undefined" && window.location.origin) {
    return window.location.origin.replace(/\/+$/, "");
  }

  return "http://localhost:3000";
}

export function getTableMenuUrl(tableNumber: number): string {
  const validTable = parseTableNumber(tableNumber);
  return `${getAppBaseUrl()}/menu?table=${validTable}`;
}

export async function generateTableQR(tableNumber: number): Promise<string> {
  const menuUrl = getTableMenuUrl(tableNumber);

  return QRCode.toDataURL(menuUrl, {
    width: 500,
    margin: 2,
    errorCorrectionLevel: "H",
    color: {
      dark: "#000000",
      light: "#FFFFFF",
    },
  });
}
