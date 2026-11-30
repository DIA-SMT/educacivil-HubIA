import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  /** Texto chico arriba del título (sin píldora ni ícono). */
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  /** Link o botón a la derecha del título en escritorio. */
  action?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

/** Encabezado de sección de la portada: jerarquía clara, sin adornos. */
export function SectionHeader({ eyebrow, title, description, action, align = 'left', className }: SectionHeaderProps) {
  const centered = align === 'center'
  return (
    <div
      className={cn(
        'mb-10 flex flex-col gap-4 sm:mb-12',
        centered ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-2xl', centered && 'mx-auto')}>
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.08em] text-primary">{eyebrow}</p>}
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
        {description && <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
