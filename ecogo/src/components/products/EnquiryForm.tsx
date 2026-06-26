import { useState, type FormEvent } from 'react'
import { useCreateEnquiry } from '../../lib/queries'
import { Button } from '../ui/Button'

interface EnquiryFormProps {
  productId?: string
  productName?: string
}

export function EnquiryForm({ productId, productName }: EnquiryFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState(
    productName ? `I'd like to know more about the ${productName}.` : ''
  )
  const { mutate, isPending, isSuccess, isError } = useCreateEnquiry()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    mutate({ name, email, phone, message, product_id: productId, source: productId ? 'product_page' : 'contact_page' })
  }

  if (isSuccess) {
    return (
      <div className="rounded-2xl bg-brand-green-50 p-6 text-brand-green-800">
        <p className="font-medium">Thanks, {name.split(' ')[0]} — we've received your message.</p>
        <p className="mt-1 text-sm">Our team will get back to you shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-ink-700">Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none ring-brand-green-500 focus:ring-2"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-ink-700">Phone (optional)</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none ring-brand-green-500 focus:ring-2"
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-ink-700">Email</label>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none ring-brand-green-500 focus:ring-2"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-ink-700">Message</label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-lg border border-ink-200 px-3 py-2.5 text-sm outline-none ring-brand-green-500 focus:ring-2"
        />
      </div>
      {isError && (
        <p className="text-sm text-red-600">
          Something went wrong sending your message. Please try again or reach us on WhatsApp.
        </p>
      )}
      <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
        {isPending ? 'Sending…' : 'Send enquiry'}
      </Button>
    </form>
  )
}
