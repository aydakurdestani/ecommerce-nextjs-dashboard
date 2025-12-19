export default function AboutUsPage() {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-12">
      {/* Hero Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-700 dark:text-blue-400 mb-2">
          About Our Store
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          We build modern e-commerce experiences
        </p>
      </div>

      {/* Our Story */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-blue-600 dark:text-blue-300">
          Our Story
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          Founded in 2025, our e-commerce store is dedicated to providing
          high-quality products with amazing customer experience. We value
          trust, transparency, and innovation.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 border rounded-lg bg-blue-50 dark:bg-gray-800">
          <h3 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">
            🎯 Mission
          </h3>
          <p className="text-gray-700 dark:text-gray-300">
            Deliver top-notch products with excellent support for everyone.
          </p>
        </div>
        <div className="p-6 border rounded-lg bg-blue-50 dark:bg-gray-800">
          <h3 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">
            🚀 Vision
          </h3>
          <p className="text-gray-700 dark:text-gray-300">
            Become the most trusted online store in our market.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 text-center">
        <div className="p-6 bg-blue-50 dark:bg-gray-800 rounded-lg">
          <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">
            10K+
          </p>
          <p className="text-gray-600 dark:text-gray-300">Customers</p>
        </div>
        <div className="p-6 bg-blue-50 dark:bg-gray-800 rounded-lg">
          <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">
            500+
          </p>
          <p className="text-gray-600 dark:text-gray-300">Products</p>
        </div>
        <div className="p-6 bg-blue-50 dark:bg-gray-800 rounded-lg">
          <p className="text-3xl font-bold text-blue-700 dark:text-blue-400">
            24/7
          </p>
          <p className="text-gray-600 dark:text-gray-300">Support</p>
        </div>
      </div>
    </div>
  );
}
