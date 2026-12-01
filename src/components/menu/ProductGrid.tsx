import { products } from "@/data/product";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  activeCategory: string;
}

export default function ProductGrid({ activeCategory }: ProductGridProps) {
  const filteredProducts = products.filter(
    (product) => product.category === activeCategory && product.isAvailable
  );

  if (filteredProducts.length === 0) {
    return (
      <div className="rounded-lg border border-neutral-200 bg-white p-8 text-center">
        <p className="text-sm text-neutral-500">
          No items available in this category right now.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
