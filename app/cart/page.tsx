'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/components/CartProvider'
import { formatPrice } from '@/lib/utils'

export default function CartPage() {
  const { items, productsById, total, clearCart, removeItem, addItem } = useCart()
  const entries = Object.entries(items)

  return (
    <div className="container-page py-10">
      <h1 className="text-3xl font-semibold">Your cart</h1>
      {entries.length === 0 ? (
        <div className="mt-8 rounded-lg border p-8 text-center">
          <p className="text-gray-600">Your cart is empty.</p>
          <Link href="/products" className="mt-4 inline-block rounded-md bg-brand px-5 py-3 text-white font-medium hover:bg-brand-dark transition">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-4">
            {entries.map(([id, qty]) => {
              const p = productsById[id]
              return (
                <div key={id} className="flex items-center gap-4 rounded-lg border p-4">
                  <div className="relative w-24 h-24 shrink-0">
                    <Image src={p.image} alt={p.name} fill className="object-cover rounded-md" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{p.name}</div>
                    <div className="text-sm text-gray-600">{formatPrice(p.price)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button aria-label="Decrease" onClick={() => removeItem(p.id)} className="h-9 w-9 rounded-md border text-lg leading-none">?</button>
                    <div className="w-10 text-center">{qty}</div>
                    <button aria-label="Increase" onClick={() => addItem(p)} className="h-9 w-9 rounded-md border text-lg leading-none">+</button>
                  </div>
                </div>
              )
            })}
          </div>
          <aside className="rounded-lg border p-6 h-fit">
            <h2 className="text-xl font-semibold">Order summary</h2>
            <div className="mt-4 flex justify-between text-gray-700">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="mt-1 flex justify-between text-gray-700">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <hr className="my-4" />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <a
              href={`mailto:orders@ranu.shop?subject=New%20Order&body=${encodeURIComponent(JSON.stringify({ items, total }, null, 2))}`}
              className="mt-6 block text-center rounded-md bg-brand px-5 py-3 text-white font-medium hover:bg-brand-dark transition"
            >
              Proceed to checkout
            </a>
            <button onClick={clearCart} className="mt-3 w-full rounded-md border px-5 py-3 font-medium hover:bg-gray-50 transition">Clear cart</button>
          </aside>
        </div>
      )}
    </div>
  )
}
