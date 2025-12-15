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
    <div className="space-y-6">
      {/* GRID OF PRODUCTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center gap-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 bg-gray-200 text-gray-00 dark:bg-gray-700 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <button
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 bg-gray-200 text-gray-800 dark:bg-gray-700 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
