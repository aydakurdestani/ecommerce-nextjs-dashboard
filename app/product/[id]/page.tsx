"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Product } from "../../_type";
import { getProductsById } from "@/app/_libs/api";
import ProductImageGallery from "@/app/_components/ProductImageGallery";

export default function ProductDetailsPage() {
  const { id } = useParams(); // دریافت id از URL
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const data = await getProductsById(Number(id));
        // console.log("FULL PRODUCT DATA 👉", data);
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
      <div className="max-w-5xl mx-auto p-6 animate-pulse space-y-4">
        <div className="h-8 w-1/3 bg-gray-300 dark:bg-gray-700 rounded" />
        <div className="h-96 bg-gray-300 dark:bg-gray-700 rounded" />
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
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* LEFT-Side -> INFO */}
        <div>
          <h1 className="text-3xl font-bold  dark:text-white">
            {product.title}
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Brand: <span className="font-medium">{product.brand}</span> •
            Category: <span className="font-medium">{product.category}</span>
          </p>

          <div className="flex gap-2 mt-3 flex-wrap">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-5 space-y-1">
            <p className="text-3xl font-bold text-blue-600">
              ${product.price}
              <span className="ml-2 text-sm text-green-600">
                -{product.discountPercentage}%
              </span>
            </p>

            <p className="text-sm text-gray-600 dark:text-gray-400">
              {product.availabilityStatus} • Stock: {product.stock}
            </p>
          </div>

          <p className="mt-6 text-gray-700 dark:text-gray-300 leading-relaxed">
            {product.description}
          </p>

          {/* EXTRA INFO */}
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold">Dimensions</p>
              <p>
                {product.dimensions.width} × {product.dimensions.height} ×{" "}
                {product.dimensions.depth}
              </p>
            </div>

            <div>
              <p className="font-semibold">Weight</p>
              <p>{product.weight} g</p>
            </div>

            <div>
              <p className="font-semibold">SKU</p>
              <p>{product.sku}</p>
            </div>

            <div>
              <p className="font-semibold">Min Order</p>
              <p>{product.minimumOrderQuantity}</p>
            </div>
          </div>

          <div className="mt-6 space-y-1 text-sm">
            <p>🚚 {product.shippingInformation}</p>
            <p>🔁 {product.returnPolicy}</p>
            <p>🛡️ {product.warrantyInformation}</p>
          </div>

          <button className="mt-8 px-6 py-3 bg-sky-200 text-sky-700 hover:bg-sky-700 hover:text-sky-200 rounded-lg shadow">
            Add to Cart
          </button>
        </div>

        {/* RIGHT-Side -> IMAGE GALLERY */}
        <ProductImageGallery images={product.images} title={product.title} />
      </div>

      {/* Comments */}
      <div className="mt-12">
        <h3 className="text-2xl font-semibold mb-4"> ✍Opinions:</h3>

        <div className="space-y-4">
          {product.reviews.map((review, i) => (
            <div
              key={i}
              className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800"
            >
              <p className="font-semibold text-gray-600 dark:text-gray-300">
                {review.reviewerName} ⭐ {review.rating}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
