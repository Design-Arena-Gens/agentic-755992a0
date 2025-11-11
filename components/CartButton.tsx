'use client'

import Link from 'next/link'
import { useCart } from '@/components/CartProvider'

export default function CartButton() {
  const { items } = useCart()
  const count = Object.values(items).reduce((a, b) => a + b, 0)

  return (
    <Link href="/cart" className="relative inline-flex items-center rounded-md border px-3 py-2 text-sm hover:bg-gray-50">
      <span>Cart</span>
      {count > 0 && (
        <span className="ml-2 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brand px-1 text-xs text-white">
          {count}
        </span>
      )}
    </Link>
  )
}
