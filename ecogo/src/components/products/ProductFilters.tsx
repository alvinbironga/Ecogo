import type { Category } from '../../types'

interface ProductFiltersProps {
  categories: Category[] | undefined
  activeCategory: string | undefined
  onCategoryChange: (slug: string | undefined) => void
  search: string
  onSearchChange: (value: string) => void
}

export function ProductFilters({
  categories,
  activeCategory,
  onCategoryChange,
  search,
  onSearchChange,
}: ProductFiltersProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="-mx-1 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
        <button
          onClick={() => onCategoryChange(undefined)}
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            !activeCategory
              ? 'bg-brand-green-600 text-white'
              : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
          }`}
        >
          All products
        </button>
        {categories?.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.slug)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              activeCategory === cat.slug
                ? 'bg-brand-green-600 text-white'
                : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="relative w-full sm:w-64">
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search products…"
          className="w-full rounded-full border border-ink-200 bg-white px-4 py-2 text-sm outline-none ring-brand-green-500 focus:ring-2"
        />
      </div>
    </div>
  )
}
