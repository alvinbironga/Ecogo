import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useCategories, useProducts } from '../lib/queries'
import { ProductFilters } from '../components/products/ProductFilters'
import { ProductGrid } from '../components/products/ProductGrid'

export function Products() {
  const [params, setParams] = useSearchParams()
  const activeCategory = params.get('category') ?? undefined
  const [search, setSearch] = useState('')

  const { data: categories } = useCategories()
  const { data: products, isLoading, isError } = useProducts({
    categorySlug: activeCategory,
    search: search || undefined,
  })

  function handleCategoryChange(slug: string | undefined) {
    if (slug) {
      setParams({ category: slug })
    } else {
      setParams({})
    }
  }

  return (
    <section className="section-y">
      <div className="container-page">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold text-ink-900 sm:text-4xl">Products</h1>
          <p className="mt-3 text-ink-500">
            Solar security cameras, lighting and energy solutions — browse by category or search
            for something specific.
          </p>
        </div>

        <div className="mt-8">
          <ProductFilters
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            search={search}
            onSearchChange={setSearch}
          />
        </div>

        <div className="mt-8">
          {isError ? (
            <p className="rounded-2xl border border-dashed border-ink-200 p-16 text-center text-ink-500">
              We couldn't load products right now. Please refresh, or check back shortly.
            </p>
          ) : (
            <ProductGrid products={products} isLoading={isLoading} />
          )}
        </div>
      </div>
    </section>
  )
}
