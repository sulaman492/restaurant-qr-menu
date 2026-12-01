import type { Product } from "@/types/menu";
import type { ValidTableNumber } from "@/lib/table";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  tableNumber: ValidTableNumber;
  totalItems: number;
  subtotal: number;
  isHydrated: boolean;
  setTableNumber: (table: number) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}
