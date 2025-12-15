import ProductList from "../_components/ProductList";

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold dark:text-white">Products</h1>
        <p className="text-gray-500 dark:text-gray-200 mt-1">
          Manage and browse all available products
        </p>
      </div>

      <ProductList />
    </div>
  );
}
