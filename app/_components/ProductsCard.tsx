"use client";

import { Product } from "../_type";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="
        block rounded-lg p-4
        shadow-md hover:shadow-xl
        transition bg-white dark:bg-gray-800
        hover:-translate-y-1
      "
    >
      <div className="relative w-full h-40 mb-3">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-cover rounded-md"
        />
      </div>

      <h2 className="font-semibold mt-2 text-gray-800 dark:text-white line-clamp-1">
        {product.title}
      </h2>

      <p className="text-gray-600 dark:text-gray-300 font-medium">
        ${product.price}
      </p>
    </Link>
  );
}
