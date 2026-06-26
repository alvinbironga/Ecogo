import { Link } from 'react-router-dom'
import type { Product } from '../../types'
import { formatCurrency, AVAILABILITY_LABEL } from '../../utils/format'
import { Badge } from '../ui/Badge'

export function ProductCard({ product }: { product: Product }) {
  const primaryImage =
    product.product_images?.find((img) => img.is_primary) ?? product.product_images?.[0]
  const availability = AVAILABILITY_LABEL[product.availability_status] ?? AVAILABILITY_LABEL.in_stock

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-shadow hover:shadow-lg"
    >
      <div className="aspect-square overflow-hidden bg-ink-50">
        {primaryImage ? (
          <img
            src={primaryImage.image_url}
            alt={primaryImage.alt_text ?? product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-ink-400">
            No image yet
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        {product.category && (
          <span className="text-xs font-medium uppercase tracking-wide text-brand-green-600">
            {product.category.name}
          </span>
        )}
        <h3 className="text-base font-semibold text-ink-900">{product.name}</h3>
        {product.short_description && (
          <p className="line-clamp-2 text-sm text-ink-500">{product.short_description}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-semibold text-ink-900">
            {formatCurrency(product.price, product.currency)}
          </span>
          <Badge tone={availability.tone}>{availability.label}</Badge>
        </div>
      </div>
    </Link>
  )
}
