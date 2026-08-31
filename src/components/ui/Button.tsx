import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'notch-sm inline-flex items-center gap-2 font-pixel text-[0.82rem] tracking-wide px-7 py-3.5 transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-b from-amber-bright via-amber to-amber-deep text-[#2a1a06] shadow-[0_0_0_1px_rgba(120,84,40,0.3)_inset,0_10px_22px_-10px_rgba(166,99,31,0.55)] hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(120,84,40,0.3)_inset,0_14px_26px_-8px_rgba(166,99,31,0.65)]',
  secondary:
    'border border-border bg-ink/[0.04] text-ink hover:-translate-y-0.5 hover:border-amber-deep hover:bg-ink/[0.07] hover:text-amber-deep',
  ghost: 'text-amber-deep hover:text-moss-deep px-0 py-0 shadow-none',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: ReactNode
}

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

interface LinkButtonProps {
  to: string
  variant?: Variant
  className?: string
  children: ReactNode
}

export function LinkButton({ to, variant = 'primary', className = '', children }: LinkButtonProps) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  )
}
