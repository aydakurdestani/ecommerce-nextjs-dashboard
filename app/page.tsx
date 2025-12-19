import ProductList from "@/app/_components/ProductList";
import Navbar from "@/app/_components/Navbar";

export default function Home() {
  return (
    <main className="p-6">
      <Navbar />
      <h1 className="text-3xl font-bold mt-3 mb-6">Latest Products</h1>
      <ProductList />
    </main>
  );
}
