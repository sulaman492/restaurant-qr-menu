import type { CartItem } from "@/types/cart";
import type { ValidTableNumber } from "@/lib/table";
import type {
  CheckoutDraft,
  CustomerInfo,
  OrderRecord,
  PaymentMethod,
} from "@/types/order";

const CHECKOUT_DRAFT_KEY = "restaurant-checkout-draft";
const ORDERS_KEY = "restaurant-orders";
const CURRENT_ORDER_KEY = "restaurant-current-order";

export function saveCheckoutDraft(draft: CheckoutDraft): void {
  localStorage.setItem(CHECKOUT_DRAFT_KEY, JSON.stringify(draft));
}

export function loadCheckoutDraft(): CheckoutDraft | null {
  try {
    const raw = localStorage.getItem(CHECKOUT_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CheckoutDraft;
    if (!parsed || !Array.isArray(parsed.items) || parsed.items.length === 0) {
      return null;
    }
    return parsed;
  } catch {
    localStorage.removeItem(CHECKOUT_DRAFT_KEY);
    return null;
  }
}

export function clearCheckoutDraft(): void {
  try {
    localStorage.removeItem(CHECKOUT_DRAFT_KEY);
  } catch {
    // Storage may be unavailable.
  }
}

export function createAndSaveOrder(params: {
  customer: CustomerInfo;
  tableNumber: ValidTableNumber;
  items: CartItem[];
  subtotal: number;
  paymentMethod: PaymentMethod;
  paymentResult: string;
  isSimulatedPayment: boolean;
}): OrderRecord {
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  const order: OrderRecord = {
    orderId: `ORD-${Date.now().toString().slice(-6)}-${randomSuffix}`,
    customer: params.customer,
    tableNumber: params.tableNumber,
    items: params.items,
    subtotal: params.subtotal,
    paymentMethod: params.paymentMethod,
    paymentResult: params.paymentResult,
    isSimulatedPayment: params.isSimulatedPayment,
    createdAt: new Date().toISOString(),
  };

  let existingOrders: OrderRecord[] = [];
  try {
    const rawOrders = localStorage.getItem(ORDERS_KEY);
    const parsed: unknown = rawOrders ? JSON.parse(rawOrders) : [];
    if (Array.isArray(parsed)) {
      existingOrders = parsed as OrderRecord[];
    }
  } catch {
    existingOrders = [];
  }

  existingOrders.push(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(existingOrders));
  localStorage.setItem(CURRENT_ORDER_KEY, JSON.stringify(order));
  clearCheckoutDraft();

  return order;
}

export function findOrderById(orderId: string | null): OrderRecord | null {
  if (!orderId) return null;

  try {
    const currentRaw = localStorage.getItem(CURRENT_ORDER_KEY);
    if (currentRaw) {
      const current = JSON.parse(currentRaw) as OrderRecord;
      if (current?.orderId === orderId) {
        return current;
      }
    }

    const allRaw = localStorage.getItem(ORDERS_KEY);
    if (allRaw) {
      const all = JSON.parse(allRaw) as OrderRecord[];
      if (Array.isArray(all)) {
        const match = all.find((item) => item?.orderId === orderId);
        if (match) return match;
      }
    }
  } catch {
    return null;
  }

  return null;
}
