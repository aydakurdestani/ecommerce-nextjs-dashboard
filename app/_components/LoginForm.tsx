"use client";

import { useState } from "react";
import { useUserStore } from "@/app/_store/userStore";
import { useRouter } from "next/navigation";
import { useAlertStore } from "@/app/_store/alertStore";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const login = useUserStore((state) => state.login);
  const router = useRouter();
  const showAlert = useAlertStore((s) => s.showAlert);
  const hideAlert = useAlertStore((s) => s.hideAlert);
  const show = useAlertStore((s) => s.show);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      showAlert("You must enter your userName and Password Both!");
      return;
    }
    if (show) hideAlert();
    login(username, password);
    router.push("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* USERNAME */}
      <input
        type="text"
        className="
      w-full p-3 rounded-lg 
      bg-white/40 dark:bg-white/20 
      border border-gray-300 dark:border-white/40 
      text-gray-900 dark:text-white 
      placeholder-gray-600 dark:placeholder-white/70
      focus:outline-none backdrop-blur-md
    "
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      {/* PASSWORD */}
      <input
        type="password"
        className="
      w-full p-3 rounded-lg 
      bg-white/40 dark:bg-white/20 
      border border-gray-300 dark:border-white/40 
      text-gray-900 dark:text-white
      placeholder-gray-600 dark:placeholder-white/70
      focus:outline-none backdrop-blur-md
    "
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        type="submit"
        className="
      w-full p-3 rounded-lg font-semibold
      bg-sky-300 hover:bg-blue-500/50 hover:text-white text-blue-500
    "
      >
        Login
      </button>
    </form>
  );
}
