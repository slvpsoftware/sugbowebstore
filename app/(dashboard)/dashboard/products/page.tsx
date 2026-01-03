import { Card } from "@/components/ui";

export default function ProductsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-dark-slate">Products</h1>
        <a
          href="/dashboard/products/new"
          className="bg-primary-blue text-white px-6 py-3 rounded-button font-semibold hover:bg-blue-600 transition-colors"
        >
          + Add Product
        </a>
      </div>

      <Card>
        <p className="text-slate-gray text-center py-12">
          No products yet. Add your first product to get started!
        </p>
      </Card>
    </div>
  );
}
