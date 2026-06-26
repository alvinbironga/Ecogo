import type { Product } from '../../types'
import { ProductCard } from './ProductCard'

export function ProductGrid({
  products,
  isLoading,
}: {
  products: Product[] | undefined
  isLoading: boolean
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-ink-100" />
        ))}
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ink-200 p-16 text-center text-ink-500">
        No products match your filters yet. Try a different category or search term.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
