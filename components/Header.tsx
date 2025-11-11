'use client'

import Link from 'next/link'
import CartButton from '@/components/CartButton'

export default function Header() {
  return (
    <header className="border-b">
      <div className="container-page flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-brand text-white font-bold">R</span>
          <span className="font-semibold text-lg">Ranu</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/" className="text-gray-700 hover:text-gray-900">Home</Link>
          <Link href="/products" className="text-gray-700 hover:text-gray-900">Products</Link>
          <Link href="/cart" className="text-gray-700 hover:text-gray-900">Cart</Link>
        </nav>
        <div className="flex items-center gap-3">
          <CartButton />
        </div>
      </div>
    </header>
  )
}
