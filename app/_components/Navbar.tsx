"use client";
import ThemeToggle from "@/app/_components/ThemeToggle";
import AvatarDropdown from "./AvatarDropdown";
import { useUserStore } from "../_store/userStore";

export default function Navbar() {
  const user = useUserStore((state) => state.user);
  return (
    <div className="flex items-center justify-between p-4 shadow-md">
      <h1 className="text-xl font-bold dark:text-white">E-Commerce</h1>

      <div className="flex items-center gap-4">
        {user?.username}
        <AvatarDropdown />
        <ThemeToggle />
      </div>
    </div>
  );
}
