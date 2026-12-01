"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Plus } from "lucide-react";

import type { Product } from "@/types/menu";
import { useCart } from "@/context/CardContext";
import { formatPKR } from "@/lib/table";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { items, addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  if (!product.isAvailable) return null;

  const cartItem = items.find((item) => item.product.id === product.id);
  const quantityInCart = cartItem?.quantity ?? 0;

  function handleAddToCart() {
    addToCart(product);
    setJustAdded(true);

    setTimeout(() => {
      setJustAdded(false);
    }, 900);
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {product.isPopular && (
          <span className="absolute left-2 top-2 rounded bg-black px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
            Popular
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <h3 className="text-sm font-semibold leading-snug text-neutral-950 sm:text-base">
            {product.name}
          </h3>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-500">
            {product.description}
          </p>
        </div>

        <div className="mt-3 pt-2">
          <p className="text-sm font-bold text-neutral-950">
            {formatPKR(product.price)}
          </p>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            className={`mt-2.5 flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border text-xs font-semibold transition-colors sm:text-sm ${
              justAdded
                ? "border-black bg-neutral-100 text-black"
                : "border-black bg-black text-white hover:bg-neutral-800"
            }`}
          >
            {justAdded ? (
              <>
                <Check size={15} />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus size={15} />
                <span>
                  {quantityInCart > 0 ? `Add (${quantityInCart})` : "Add to Cart"}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
