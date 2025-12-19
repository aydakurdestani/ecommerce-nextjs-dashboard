"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "Home Decorations",
    desc: "get what you need for your home",
    image: "/img3.jpg",
  },
  {
    title: "Cosmetics",
    desc: "all the brand you need for your skin and makeup",
    image: "/img4.jpg",
  },
  {
    title: "Foods",
    desc: "all the foods for you and your pet is here!",
    image: "/img5.jpg",
  },
];

export default function DashboardSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-52 md:h-64 rounded-xl overflow-hidden shadow-lg">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700
            ${index === active ? "opacity-100 z-10" : "opacity-0 z-0"}
          `}
        >
          {/* IMAGE */}
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/50" />

          {/* TEXT */}
          <div className="absolute inset-0 flex flex-col justify-center px-8 text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              {slide.title}
            </h2>
            <p className="max-w-md text-sm md:text-base opacity-90">
              {slide.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
