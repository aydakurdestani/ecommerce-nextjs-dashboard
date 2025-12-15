"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/app/_libs/api";
import ProductCard from "@/app/_components/ProductsCard";
import { Product } from "../_type";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    async function load() {
      try {
        const data = await getProducts(page);
        setProducts(data.products);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, [page]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
