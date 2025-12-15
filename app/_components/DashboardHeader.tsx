"use client";
import ThemeToggle from "../_components//ThemeToggle";
import AvatarDropdown from "../_components/AvatarDropdown";

export default function DashboardHeader() {
  return (
    <header className="h-16 bg-white dark:bg-gray-800 border-b dark:border-gray-700 flex items-center justify-between px-6">
      <h1 className="font-semibold text-lg text-gray-800 dark:text-white">
        Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <AvatarDropdown />
      </div>
    </header>
  );
}
