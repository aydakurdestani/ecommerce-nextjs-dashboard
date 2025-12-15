"use client";

import { useRouter } from "next/navigation";

export default function LoginAlert({ onClose }: { onClose: () => void }) {
  const router = useRouter();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-80 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg text-gray-900 font-bold dark:text-white">
            Login Required
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-300"
          >
            ✕
          </button>
        </div>

        <p className="text-gray-700 dark:text-gray-300 mb-6">
          To view product details, please login to your account.
        </p>

        <button
          onClick={() => router.push("/login")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
        >
          Go to Login
        </button>
      </div>
    </div>
  );
}
