import { useParams, Link } from 'react-router-dom'
import { useProduct } from '../lib/queries'
import { ProductGallery } from '../components/products/ProductGallery'
import { EnquiryForm } from '../components/products/EnquiryForm'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { formatCurrency, AVAILABILITY_LABEL, buildWhatsAppLink, productEnquiryMessage } from '../utils/format'

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { data: product, isLoading, isError } = useProduct(slug)

  if (isLoading) {
    return <div className="container-page section-y">Loading product…</div>
  }

  if (isError || !product) {
    return (
      <div className="container-page section-y text-center">
        <h1 className="text-2xl font-semibold text-ink-900">Product not found</h1>
        <p className="mt-2 text-ink-500">It may have been removed or is no longer available.</p>
        <Link to="/products" className="mt-6 inline-block">
          <Button variant="outline">Back to products</Button>
        </Link>
      </div>
    )
  }

  const availability = AVAILABILITY_LABEL[product.availability_status] ?? AVAILABILITY_LABEL.in_stock
  const specs = Object.entries(product.specifications ?? {})

  return (
    <div className="container-page section-y">
      <nav className="mb-8 text-sm text-ink-500">
        <Link to="/products" className="hover:text-ink-700">Products</Link>
        {product.category && (
          <>
            {' / '}
            <Link to={`/products?category=${product.category.slug}`} className="hover:text-ink-700">
              {product.category.name}
            </Link>
          </>
        )}
        {' / '}
        <span className="text-ink-700">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2">
        <ProductGallery images={product.product_images ?? []} productName={product.name} />

        <div>
          {product.category && (
            <span className="text-xs font-medium uppercase tracking-wide text-brand-green-600">
              {product.category.name}
            </span>
          )}
          <h1 className="mt-2 text-3xl font-semibold text-ink-900">{product.name}</h1>
          <p className="mt-1 text-sm text-ink-400">SKU: {product.sku}</p>

          {product.short_description && (
            <p className="mt-4 leading-relaxed text-ink-600">{product.short_description}</p>
          )}

          <div className="mt-6 flex items-center gap-4">
            <span className="text-3xl font-semibold text-ink-900">
              {formatCurrency(product.price, product.currency)}
            </span>
            <Badge tone={availability.tone}>{availability.label}</Badge>
          </div>

          {product.features.length > 0 && (
            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-ink-600">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green-600" />
                  {feature}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#enquire">
              <Button>Enquire about this product</Button>
            </a>
            <a
              href={buildWhatsAppLink(productEnquiryMessage(product.name, product.sku))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline">Ask on WhatsApp</Button>
            </a>
          </div>
        </div>
      </div>

      {(product.description || specs.length > 0) && (
        <div className="mt-16 grid gap-12 border-t border-ink-100 pt-12 lg:grid-cols-2">
          {product.description && (
            <div>
              <h2 className="text-lg font-semibold text-ink-900">Description</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-600">
                {product.description}
              </p>
            </div>
          )}
          {specs.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-ink-900">Specifications</h2>
              <dl className="mt-3 divide-y divide-ink-100">
                {specs.map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-4 py-2.5 text-sm">
                    <dt className="text-ink-500">{key}</dt>
                    <dd className="text-right font-medium text-ink-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      )}

      <div id="enquire" className="mt-16 max-w-xl border-t border-ink-100 pt-12">
        <h2 className="text-lg font-semibold text-ink-900">Enquire about this product</h2>
        <p className="mt-2 text-sm text-ink-500">
          Tell us a bit about what you need and we'll get back to you shortly.
        </p>
        <div className="mt-6">
          <EnquiryForm productId={product.id} productName={product.name} />
        </div>
      </div>
    </div>
  )
}
