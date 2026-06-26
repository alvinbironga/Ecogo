// These types mirror the Supabase schema defined in supabase/migrations.
// Keep them in sync any time a migration changes a column.

export type AvailabilityStatus =
  | 'in_stock'
  | 'low_stock'
  | 'out_of_stock'
  | 'preorder'
  | 'discontinued'

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  display_order: number
  icon: string | null
}

export interface ProductImage {
  id: string
  product_id: string
  image_url: string
  alt_text: string | null
  display_order: number
  is_primary: boolean
}

export interface Product {
  id: string
  sku: string
  slug: string
  name: string
  category_id: string
  short_description: string | null
  description: string | null
  features: string[]
  specifications: Record<string, string>
  price: number
  currency: string
  stock_quantity: number
  availability_status: AvailabilityStatus
  is_featured: boolean
  is_active: boolean
  display_order: number
  meta_title: string | null
  meta_description: string | null
  created_at: string
  updated_at: string
  // Joined relations (present when queried with a select that includes them)
  category?: Category
  product_images?: ProductImage[]
}

export interface Enquiry {
  id: string
  name: string
  email: string
  phone: string | null
  product_id: string | null
  message: string
  source: string
  status: string
  created_at: string
}

export type NewEnquiry = Pick<Enquiry, 'name' | 'email' | 'message'> &
  Partial<Pick<Enquiry, 'phone' | 'product_id' | 'source'>>
