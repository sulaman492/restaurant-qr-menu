import type { CartItem } from "@/types/cart";
import type { ValidTableNumber } from "@/lib/table";

export type PaymentMethod = "cash" | "easypaisa" | "jazzcash";

export interface CustomerInfo {
  name?: string;
  phone: string;
}

export interface CheckoutDraft {
  customer: CustomerInfo;
  tableNumber: ValidTableNumber;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  subtotal: number;
  createdAt: string;
}

export interface OrderRecord {
  orderId: string;
  customer: CustomerInfo;
  tableNumber: ValidTableNumber;
  items: CartItem[];
  subtotal: number;
  paymentMethod: PaymentMethod;
  paymentResult: string;
  isSimulatedPayment: boolean;
  createdAt: string;
}

export function getPaymentMethodLabel(method: PaymentMethod): string {
  switch (method) {
    case "easypaisa":
      return "EasyPaisa";
    case "jazzcash":
      return "JazzCash";
    case "cash":
    default:
      return "Cash";
  }
}
