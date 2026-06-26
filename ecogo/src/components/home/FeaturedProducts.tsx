import { Link } from 'react-router-dom'
import { useProducts } from '../../lib/queries'
import { ProductGrid } from '../products/ProductGrid'
import { Button } from '../ui/Button'

export function FeaturedProducts() {
  const { data: products, isLoading } = useProducts({ featuredOnly: true })

  return (
    <section className="section-y bg-white">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold text-ink-900 sm:text-3xl">Featured products</h2>
            <p className="mt-2 max-w-xl text-ink-500">
              A few of our most popular solar cameras and lighting solutions.
            </p>
          </div>
          <Link to="/products">
            <Button variant="outline">View all products</Button>
          </Link>
        </div>
        <div className="mt-10">
          <ProductGrid products={products} isLoading={isLoading} />
        </div>
      </div>
    </section>
  )
}
