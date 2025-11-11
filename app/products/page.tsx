import ProductCard from '@/components/ProductCard'
import { products } from '@/lib/products'

export const dynamic = 'force-static'

export default function ProductsPage() {
  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-semibold">All products</h1>
      <p className="mt-2 text-gray-600">Curated creative goods by Ranu</p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}
