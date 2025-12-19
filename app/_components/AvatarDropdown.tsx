"use client";

import { useState } from "react";
import { useUserStore } from "@/app/_store/userStore";
import { Settings } from "lucide-react";
import Link from "next/link";
import img2 from "@/public/img2.jpg";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function AvatarDropdown() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useUserStore();
  const router = useRouter();

  return (
    <div className="relative">
      {/* AVATAR BUTTON */}
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-10 h-10 rounded-full border cursor-pointer 
             flex items-center justify-center 
             bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 transition"
      >
        {" "}
        {user ? (
          <>
            <Image
              width="50"
              height="50"
              src={img2}
              alt="profile"
              className="w-10 h-10 rounded-full border"
            />
          </>
        ) : (
          <>
            <Settings size={22} className="text-gray-700 dark:text-gray-200" />
          </>
        )}
      </button>

      {/* DROPDOWN */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-3 border dark:border-gray-700 z-50">
          {user ? (
            <div>
              <p className="font-semibold mb-2 px-3 text-gray-900 dark:text-white">
                Hi, {user.username}
              </p>

              <button
                onClick={() => {
                  logout();
                  router.push("/");
                  setOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-md 
        text-red-600 dark:text-red-400
        hover:bg-red-100 dark:hover:bg-red-900"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="block px-3 py-2 rounded-md 
      text-gray-900 dark:text-white
      hover:bg-gray-100 dark:hover:bg-gray-700"
              onClick={() => setOpen(false)}
            >
              Login
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
