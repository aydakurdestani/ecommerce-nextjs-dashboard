"use client";

import LoginForm from "@/app/_components/LoginForm";

export default function LoginPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center p-4"
      style={{
        backgroundImage: "url('/bgLogin.jpg')",
      }}
    >
      <div className="backdrop-blur-lg bg-white/20 dark:bg-black/30 p-8 rounded-2xl shadow-xl w-full max-w-sm border border-white/30">
        <h2 className="text-2xl font-bold text-center mb-6 text-white">
          Welcome Back 👋
        </h2>

        <LoginForm />
      </div>
    </div>
  );
}
