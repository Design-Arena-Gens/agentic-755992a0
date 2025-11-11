'use client'

import Image from 'next/image'
import { type Product } from '@/lib/products'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/components/CartProvider'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()

  return (
    <div className="group rounded-xl border p-3 hover:shadow-md transition bg-white">
      <div className="relative aspect-[4/3] mb-3">
        <Image src={product.image} alt={product.name} fill className="rounded-lg object-cover" />
      </div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-medium leading-tight">{product.name}</div>
          <div className="text-sm text-gray-600">{formatPrice(product.price)}</div>
        </div>
        <button
          onClick={() => addItem(product)}
          className="shrink-0 inline-flex items-center rounded-md bg-brand px-3 py-2 text-white text-sm font-medium hover:bg-brand-dark transition"
        >
          Add to cart
        </button>
      </div>
    </div>
  )
}
