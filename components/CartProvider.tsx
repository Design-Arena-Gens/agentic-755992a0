'use client'

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { products, type Product } from '@/lib/products'

export type CartItems = Record<string, number>

interface CartContextValue {
  items: CartItems
  productsById: Record<string, Product>
  total: number
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItems>({})

  // Load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('ranu_cart_v1')
      if (raw) setItems(JSON.parse(raw))
    } catch {}
  }, [])

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ranu_cart_v1', JSON.stringify(items))
    } catch {}
  }, [items])

  const productsById = useMemo(() => Object.fromEntries(products.map(p => [p.id, p])), [])

  const total = useMemo(() => {
    return Object.entries(items).reduce((sum, [id, qty]) => {
      const p = productsById[id]
      return sum + (p?.price ?? 0) * qty
    }, 0)
  }, [items, productsById])

  const addItem = (product: Product) => {
    setItems(prev => ({ ...prev, [product.id]: (prev[product.id] ?? 0) + 1 }))
  }

  const removeItem = (productId: string) => {
    setItems(prev => {
      const next = { ...prev }
      if (!next[productId]) return prev
      if (next[productId] <= 1) delete next[productId]
      else next[productId] -= 1
      return next
    })
  }

  const clearCart = () => setItems({})

  const value: CartContextValue = { items, productsById, total, addItem, removeItem, clearCart }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
