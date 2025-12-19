import Navbar from "@/app/_components/Navbar";
import Sidebar from "@/app/_components/Sidebar";
import DashboardStats from "@/app/_components/DashboardStats";
import DashboardSwiper from "@/app/_components/SwiperDashboard";
import ProductList from "@/app/_components/ProductList";
import ProtectedRoute from "../_components/ProtectedRoute";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex flex-col flex-1">
          <Navbar />

          <main className="p-6 space-y-10">
            {/* PAGE TITLE */}
            <h1 className="text-3xl font-bold dark:text-white">
              Dashboard Overview
            </h1>
            <DashboardSwiper />
            {/*STATS */}
            <DashboardStats />

            <ProductList />
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
