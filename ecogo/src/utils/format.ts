export function formatCurrency(amount: number, currency = 'KES'): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '254700000000'

/** Builds a wa.me deep link pre-filled with a message, e.g. naming the product. */
export function buildWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export function productEnquiryMessage(productName: string, sku: string): string {
  return `Hi Ecogo, I'd like to ask about the ${productName} (SKU: ${sku}). Is it available?`
}

export const AVAILABILITY_LABEL: Record<string, { label: string; tone: 'green' | 'amber' | 'red' | 'gray' }> = {
  in_stock: { label: 'In stock', tone: 'green' },
  low_stock: { label: 'Low stock', tone: 'amber' },
  out_of_stock: { label: 'Out of stock', tone: 'red' },
  preorder: { label: 'Pre-order', tone: 'amber' },
  discontinued: { label: 'Discontinued', tone: 'gray' },
}
