import type { ReactNode } from 'react'

type Tone = 'green' | 'amber' | 'red' | 'gray' | 'blue'

const TONE_CLASSES: Record<Tone, string> = {
  green: 'bg-brand-green-50 text-brand-green-700',
  amber: 'bg-amber-50 text-amber-700',
  red: 'bg-red-50 text-red-700',
  gray: 'bg-ink-100 text-ink-600',
  blue: 'bg-brand-blue-50 text-brand-blue-700',
}

export function Badge({ tone = 'gray', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${TONE_CLASSES[tone]}`}
    >
      {children}
    </span>
  )
}
