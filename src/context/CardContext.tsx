"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/types/menu";
import type { CartItem, CartContextType } from "@/types/cart";
import { parseTableNumber, type ValidTableNumber } from "@/lib/table";

const STORAGE_KEY = "restaurant-cart";
const TABLE_STORAGE_KEY = "restaurant-table";

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [tableNumber, setTableNumberState] = useState<ValidTableNumber>(1);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEY);
      if (savedCart) {
        const parsedCart: unknown = JSON.parse(savedCart);
        if (Array.isArray(parsedCart)) {
          const validItems = parsedCart.filter(
            (item): item is CartItem =>
              item !== null &&
              typeof item === "object" &&
              item.product !== null &&
              typeof item.product === "object" &&
              typeof item.product.id === "string" &&
              typeof item.product.price === "number" &&
              typeof item.quantity === "number" &&
              Number.isInteger(item.quantity) &&
              item.quantity > 0
          );
          setItems(validItems);
        }
      }

      const savedTable = localStorage.getItem(TABLE_STORAGE_KEY);
      if (savedTable) {
        setTableNumberState(parseTableNumber(savedTable, 1));
      }
    } catch {
      try {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(TABLE_STORAGE_KEY);
      } catch {
        // Storage may be unavailable.
      }
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      localStorage.setItem(TABLE_STORAGE_KEY, String(tableNumber));
    } catch {
      // Storage may be unavailable.
    }
  }, [items, tableNumber, isHydrated]);

  const setTableNumber = useCallback((table: number) => {
    setTableNumberState(parseTableNumber(table, 1));
  }, []);

  const addToCart = useCallback((product: Product) => {
    if (!product.isAvailable) return;

    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentItems, { product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.product.id !== productId)
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (!Number.isInteger(quantity) || quantity < 1) {
        removeFromCart(productId);
        return;
      }

      setItems((currentItems) =>
        currentItems.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setItems([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage may be unavailable.
    }
  }, []);

  const totalItems = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      ),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      tableNumber,
      totalItems,
      subtotal,
      isHydrated,
      setTableNumber,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      tableNumber,
      totalItems,
      subtotal,
      isHydrated,
      setTableNumber,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
