import { Truck, BadgeCheck, PhoneCall, Lock } from "lucide-react";

export default function DashboardStats() {
  const stats = [
    {
      icon: Truck,
      label: "Sending all over the world",
      description: "24/7",
    },
    {
      icon: BadgeCheck,
      label: "Guarantee of authenticity",
      description: "Original products",
    },
    {
      icon: PhoneCall,
      label: "Free consultation",
      description: "Buy with confidence",
    },
    {
      icon: Lock,
      label: "Secure payment",
      description: "Online portal",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div
            key={s.label}
            className="flex items-center gap-4 p-5 rounded-xl bg-white dark:bg-gray-800 shadow"
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 text-blue-600">
              <Icon className="w-6 h-6" />
            </div>

            {/* Text */}
            <div>
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className="text-lg text-gray-800 font-semibold dark:text-white">
                {s.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
