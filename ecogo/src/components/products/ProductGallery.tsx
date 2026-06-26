import { useState } from 'react'
import type { ProductImage } from '../../types'

export function ProductGallery({ images, productName }: { images: ProductImage[]; productName: string }) {
  const sorted = [...images].sort((a, b) => a.display_order - b.display_order)
  const [active, setActive] = useState(sorted[0])

  if (sorted.length === 0) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-ink-50 text-ink-400">
        No image yet
      </div>
    )
  }

  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-2xl bg-ink-50">
        <img
          src={active.image_url}
          alt={active.alt_text ?? productName}
          className="h-full w-full object-cover"
        />
      </div>
      {sorted.length > 1 && (
        <div className="mt-3 flex gap-3">
          {sorted.map((img) => (
            <button
              key={img.id}
              onClick={() => setActive(img)}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                active.id === img.id ? 'border-brand-green-600' : 'border-transparent'
              }`}
            >
              <img src={img.image_url} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
