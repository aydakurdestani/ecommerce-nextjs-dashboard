"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";

import { useUserStore } from "@/app/_store/userStore";
import { useCategoryStore } from "@/app/_store/categoryStore";

const menu = [
  { label: "Contact Us", href: "/contactus" },
  { label: "About Us", href: "/aboutus" },
];

export default function Sidebar() {
  const { user, logout } = useUserStore();
  const { categories, fetchCategories } = useCategoryStore();
  const router = useRouter();
  const pathname = usePathname();

  const [openProducts, setOpenProducts] = useState<boolean>(false);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // openning the productsCategory
  useEffect(() => {
    if (pathname?.startsWith("/product")) {
      Promise.resolve().then(() => setOpenProducts(true));
    }
  }, [pathname]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const isActive = (href: string) => pathname === href;

  return (
    <aside className="w-64 shadow-md dark:border-gray-700 hidden md:block">
      {/* HEADER */}
      <div className="p-6 font-bold text-xl text-sky-400/50">
        {user?.username ? `${user.username}'s Panel` : "Panel"}
      </div>

      {/* NAV */}
      <nav className="flex flex-col gap-2 px-4">
        {/* DASHBOARD */}
        <Link
          href="/dashboard"
          className={`px-4 py-2 rounded-md
            hover:bg-blue-100 dark:hover:bg-gray-700
            ${
              isActive("/dashboard")
                ? "bg-blue-200 dark:bg-gray-700"
                : "text-gray-700 dark:text-gray-200"
            }`}
        >
          Dashboard
        </Link>

        {/* PRODUCTS + CATEGORIES */}
        <div>
          <button
            onClick={() => setOpenProducts((prev) => !prev)}
            className="w-full flex justify-between items-center px-4 py-2 rounded-md
              text-gray-700 dark:text-gray-200
              hover:bg-blue-100 dark:hover:bg-gray-700"
          >
            <span>Products</span>
            <ChevronRight
              className={`transition-transform duration-200 ${
                openProducts ? "rotate-90" : "rotate-0"
              }`}
              size={18}
            />
          </button>

          {/* products categories */}
          <div
            className={`ml-4 mt-1 flex flex-col gap-1 overflow-hidden transition-[max-height] duration-300 ${
              openProducts ? "max-h-96" : "max-h-0"
            }`}
          >
            {/* ALL PRODUCTS */}
            <Link
              href="/product"
              className={`px-4 py-1 text-sm rounded-md
      hover:bg-blue-50 dark:hover:bg-gray-800
      ${
        pathname === "/product"
          ? "bg-blue-100 dark:bg-gray-700 text-gray-900 dark:text-white"
          : "text-gray-600 dark:text-gray-300"
      }`}
            >
              All Products
            </Link>

            {/* CATEGORIES */}
            {categories.map((category: any) => (
              <Link
                key={category.slug}
                href={`/product/category/${category.slug}`} // nested route
                className={`px-4 py-1 text-sm rounded-md
        hover:bg-blue-50 dark:hover:bg-gray-800
        ${
          pathname === `/product/category/${category.slug}`
            ? "bg-blue-100 dark:bg-gray-700 text-gray-900 dark:text-white"
            : "text-gray-600 dark:text-gray-300"
        }`}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        {/* OTHER MENU ITEMS */}
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`px-4 py-2 rounded-md
              hover:bg-blue-100 dark:hover:bg-gray-700
              ${
                isActive(item.href)
                  ? "bg-blue-200 dark:bg-gray-700"
                  : "text-gray-700 dark:text-gray-200"
              }`}
          >
            {item.label}
          </Link>
        ))}

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="mt-4 px-4 py-2 rounded-md text-left
            text-red-600 dark:text-red-400
            hover:bg-red-100 dark:hover:bg-red-900"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
}
