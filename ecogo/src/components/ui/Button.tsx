import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: ReactNode
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-brand-green-600 text-white hover:bg-brand-green-700 focus-visible:outline-brand-green-600',
  secondary:
    'bg-brand-blue-600 text-white hover:bg-brand-blue-700 focus-visible:outline-brand-blue-600',
  outline:
    'border border-ink-300 text-ink-800 hover:border-ink-400 hover:bg-ink-50 focus-visible:outline-ink-400',
  ghost: 'text-ink-700 hover:bg-ink-100 focus-visible:outline-ink-300',
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
