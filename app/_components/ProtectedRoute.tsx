"use client";

import { useUserStore } from "@/app/_store/userStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useUserStore((s) => s.user);
  const router = useRouter();

  const [mounted, setMounted] = useState(false);

  // wait until the user Mounted
  useEffect(() => {
    Promise.resolve().then(() => setMounted(true));
  }, []);

  useEffect(() => {
    if (mounted && !user) {
      router.replace("/login");
    }
  }, [mounted, user, router]);

  // until the usr and mounted be
  if (!mounted || !user) return null;

  return <>{children}</>;
}
