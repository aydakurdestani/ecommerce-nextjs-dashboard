"use client";

import Image from "next/image";
import { useState } from "react";

interface Props {
  images: string[];
  title: string;
}

export default function ProductImageGallery({ images, title }: Props) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      {/* MAIN IMAGE */}
      <div className="relative w-full h-96 rounded-xl overflow-hidden border">
        <Image src={activeImage} alt={title} fill className="object-cover" />
      </div>

      {/* THUMBNAILS */}
      <div className="flex gap-3 overflow-x-auto">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setActiveImage(img)}
            className={`relative w-20 h-20 rounded-lg overflow-hidden border
              ${activeImage === img ? "ring-2 ring-blue-500" : ""}`}
          >
            <Image
              src={img}
              alt={`${title}-${index}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
