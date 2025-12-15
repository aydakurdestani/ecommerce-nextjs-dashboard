"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/app/_store/themestore";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme } = useThemeStore();

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");

    document.documentElement.classList.add(theme);
  }, [theme]);

  return <>{children}</>;
}
