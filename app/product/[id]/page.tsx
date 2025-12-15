"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Product } from "../../_type";
import Image from "next/image";
import { getProductsById } from "@/app/_libs/api";

export default function ProductDetailsPage() {
  const { id } = useParams(); // دریافت id از URL
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProductsById(id);
        setProduct(data);
      } catch (err) {
        console.error("Error loading product:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="p-6 animate-pulse">
        <div className="h-10 w-40 bg-gray-300 dark:bg-gray-700 rounded mb-4" />
        <div className="h-80 bg-gray-300 dark:bg-gray-700 rounded mb-6" />
        <div className="h-6 w-60 bg-gray-300 dark:bg-gray-700 rounded mb-2" />
        <div className="h-6 w-40 bg-gray-300 dark:bg-gray-700 rounded mb-2" />
        <div className="h-20 bg-gray-300 dark:bg-gray-700 rounded" />
      </div>
    );
  }

  if (!product) {
    return (
      <p className="text-center text-red-500 p-10 text-xl">
        Product Not Found 😢
      </p>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Title */}
      <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-2">
        {product.title}
      </h1>

      {/* Price */}
      <p className="text-2xl font-bold text-blue-600 mb-4">${product.price}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="relative w-full h-80 rounded-xl overflow-hidden shadow">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Info */}
        <div>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {product.description}
          </p>

          {product.rating && (
            <p className="mt-3 font-semibold text-yellow-500">
              ⭐ Rating: {product.rating}
            </p>
          )}

          <button className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
