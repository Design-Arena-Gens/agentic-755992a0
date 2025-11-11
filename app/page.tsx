import Image from 'next/image'
import Link from 'next/link'
import { products } from '@/lib/products'
import ProductCard from '@/components/ProductCard'

export default function HomePage() {
  const featured = products.slice(0, 6)

  return (
    <div>
      <section className="bg-gradient-to-b from-brand/10 to-transparent">
        <div className="container-page py-16 sm:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Creative shopping by <span className="text-brand">Ranu</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Discover thoughtfully designed goods for a beautiful, modern lifestyle.
            </p>
            <div className="mt-8 flex gap-4">
              <Link href="/products" className="inline-flex items-center rounded-md bg-brand px-5 py-3 text-white font-medium hover:bg-brand-dark transition">
                Shop products
              </Link>
              <a href="#about" className="inline-flex items-center rounded-md border border-gray-300 px-5 py-3 font-medium text-gray-700 hover:bg-gray-50 transition">
                Learn more
              </a>
            </div>
          </div>
          <div className="relative aspect-[5/4]">
            <Image
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&q=80&auto=format&fit=crop"
              alt="Creative product collage"
              fill
              className="rounded-xl object-cover shadow-xl"
              priority
            />
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl font-semibold">Featured products</h2>
          <Link className="text-brand hover:underline" href="/products">View all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section id="about" className="bg-gray-50 border-t border-gray-100">
        <div className="container-page py-14 grid md:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-video">
            <Image
              src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1600&q=80&auto=format&fit=crop"
              alt="Studio workspace"
              fill
              className="rounded-xl object-cover"
            />
          </div>
          <div>
            <h3 className="text-2xl font-semibold">Designed with purpose</h3>
            <p className="mt-4 text-gray-600">
              Ranu curates timeless, functional pieces crafted by independent makers. We value sustainability, transparency, and long-lasting quality.
            </p>
            <p className="mt-3 text-gray-600">
              Every collection is small-batch with attention to detail so you can shop confidently and creatively.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
