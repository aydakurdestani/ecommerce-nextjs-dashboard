"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getProductsByCategory } from "@/app/_libs/api";
import ProductCard from "@/app/_components/ProductsCard";
import { Product } from "@/app/_type";

export default function CategoryPage() {
  const params = useParams();
  const categorySlug = params.category as string;
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        const data = await getProductsByCategory(categorySlug);
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [categorySlug]);

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 space-y-10">
      <h1 className="text-2xl font-bold mb-4 capitalize">
        categories : {categorySlug.replace("-", " ")}
      </h1>

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div
          className="
            grid gap-6
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
          "
        >
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
