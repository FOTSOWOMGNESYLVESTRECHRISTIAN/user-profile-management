import { ReactNode } from 'react'

type BadgeVariant = 'success' | 'warning' | 'danger' | 'primary' | 'neutral' | 'orange'

interface BadgeProps {
    children: ReactNode
    variant?: BadgeVariant
    size?: 'sm' | 'md'
    dot?: boolean
}

const styles: Record<BadgeVariant, { bg: string; color: string; dot: string }> = {
    success: { bg: '#F0FDF4', color: '#16A34A', dot: '#22C55E' },
    warning: { bg: '#FFFBEB', color: '#D97706', dot: '#F59E0B' },
    danger:  { bg: '#FEF2F2', color: '#DC2626', dot: '#EF4444' },
    primary: { bg: '#F5EEF9', color: '#8352A5', dot: '#8352A5' },
    neutral: { bg: '#F5F3F7', color: '#7A6E85', dot: '#9CA3AF' },
    orange:  { bg: '#FFF7ED', color: '#C2410C', dot: '#F97316' },
}

export function Badge({ children, variant = 'primary', size = 'sm', dot = false }: BadgeProps) {
    const s = styles[variant]
    const padding = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'

    return (
        <span
            className={`inline-flex items-center gap-1.5 font-semibold rounded-full ${padding}`}
            style={{ background: s.bg, color: s.color }}
        >
      {dot && (
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.dot }} />
      )}
            {children}
    </span>
    )
}