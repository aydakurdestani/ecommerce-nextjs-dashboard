"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/app/_store/userStore";

const menu = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Products", href: "/product" },
];

export default function Sidebar() {
  const { user, logout } = useUserStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <aside className="w-64 shadow-md  dark:border-gray-700 hidden md:block">
      {/* HEADER */}
      <div className="p-6 font-bold text-xl text-sky-400/50">
        {user?.username ? `${user.username}'s Panel` : "Panel"}
      </div>

      {/* NAV */}
      <nav className="flex flex-col gap-2 px-4">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="px-4 py-2 rounded-md 
              text-gray-700 dark:text-gray-200 
              hover:bg-blue-100 dark:hover:bg-gray-700"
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
