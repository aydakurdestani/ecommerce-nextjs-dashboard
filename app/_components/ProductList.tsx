"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/app/_libs/api";
import ProductCard from "@/app/_components/ProductsCard";
import { Product } from "../_type";

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function load() {
      const data = await getProducts(page);
      setProducts(data.products);
    }
    load();
  }, [page]);

  return (
    <div className="space-y-10">
      {/* PRODUCTS GRID */}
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

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-6">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="
            px-5 py-2 rounded-lg border
            text-gray-700 dark:text-gray-200
            bg-white dark:bg-gray-800
            hover:bg-gray-100 dark:hover:bg-gray-700
            disabled:opacity-50
          "
        >
          ← Prev
        </button>

        <span className="text-gray-600 dark:text-gray-400 font-medium">
          Page {page}
        </span>

        <button
          onClick={() => setPage((p) => p + 1)}
          className="
            px-5 py-2 rounded-lg border
            text-gray-700 dark:text-gray-200
            bg-white dark:bg-gray-800
            hover:bg-gray-100 dark:hover:bg-gray-700
          "
        >
          Next →
        </button>
      </div>
    </div>
  );
}
