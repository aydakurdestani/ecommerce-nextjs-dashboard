"use client";
import { Product } from "../_type";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/app/_store/userStore";
import { useState } from "react";
import LoginAlert from "./LoginAlert";

import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const user = useUserStore((s) => s.user);
  const [showAlert, setShowAlert] = useState(false);

  const handleClick = () => {
    if (!user) {
      setShowAlert(true);
      return;
    }
    router.push(`/product/${product.id}`);
  };

  return (
    <>
      <div
        onClick={handleClick}
        className="border rounded-lg p-4 shadow-sm hover:shadow-md transition bg-white dark:bg-gray-800"
      >
        <div className="relative w-full h-40 mb-3">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover rounded-md"
          />
        </div>

        <h2 className="font-semibold mt-2 text-gray-800">{product.title}</h2>
        <p className="text-gray-600 dark:text-gray-300">${product.price}</p>
      </div>
      {showAlert && <LoginAlert onClose={() => setShowAlert(false)} />}
    </>
  );
}
