import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase, isSupabaseConfigured } from './supabase'
import type { Category, NewEnquiry, Product } from '../types'

const PRODUCT_SELECT = '*, category:categories(*), product_images(*)'

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    enabled: isSupabaseConfigured,
    queryFn: async (): Promise<Category[]> => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('display_order', { ascending: true })
      if (error) throw error
      return data ?? []
    },
  })
}

interface ProductFilters {
  categorySlug?: string
  search?: string
  featuredOnly?: boolean
}

export function useProducts(filters: ProductFilters = {}) {
  return useQuery({
    queryKey: ['products', filters],
    enabled: isSupabaseConfigured,
    queryFn: async (): Promise<Product[]> => {
      let query = supabase
        .from('products')
        .select(PRODUCT_SELECT)
        .eq('is_active', true)
        .order('display_order', { ascending: true })

      if (filters.featuredOnly) {
        query = query.eq('is_featured', true)
      }
      if (filters.search) {
        query = query.ilike('name', `%${filters.search}%`)
      }
      if (filters.categorySlug) {
        const { data: cat } = await supabase
          .from('categories')
          .select('id')
          .eq('slug', filters.categorySlug)
          .single()
        if (cat) query = query.eq('category_id', cat.id)
      }

      const { data, error } = await query
      if (error) throw error
      return (data ?? []) as unknown as Product[]
    },
  })
}

export function useProduct(slug: string | undefined) {
  return useQuery({
    queryKey: ['product', slug],
    enabled: isSupabaseConfigured && Boolean(slug),
    queryFn: async (): Promise<Product | null> => {
      const { data, error } = await supabase
        .from('products')
        .select(PRODUCT_SELECT)
        .eq('slug', slug)
        .eq('is_active', true)
        .single()
      if (error) throw error
      return data as unknown as Product
    },
  })
}

export function useCreateEnquiry() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (enquiry: NewEnquiry) => {
      const { error } = await supabase.from('enquiries').insert({
        ...enquiry,
        source: enquiry.source ?? 'website',
      })
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enquiries'] })
    },
  })
}
