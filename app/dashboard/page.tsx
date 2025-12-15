import ProductList from "@/app/_components/ProductList";
import Navbar from "@/app/_components/Navbar";
import Sidebar from "@/app/_components/Sidebar";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN AREA */}
      <div className="flex flex-col flex-1">
        {/* NAVBAR */}
        <Navbar />

        {/* CONTENT */}
        <main className="p-6">
          <h1 className="text-3xl font-bold mb-6 ">Latest Products</h1>

          <ProductList />
        </main>
      </div>
    </div>
  );
}
