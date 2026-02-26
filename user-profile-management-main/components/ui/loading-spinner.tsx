interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg'
    color?: string
    className?: string
}

const sizes = { sm: 16, md: 22, lg: 40 }

export function LoadingSpinner({ size = 'md', color = '#8352A5', className = '' }: LoadingSpinnerProps) {
    const s = sizes[size]
    return (
        <svg
            width={s} height={s}
            viewBox="0 0 24 24"
            fill="none"
            className={`animate-spin ${className}`}
            aria-label="Chargement…"
        >
            <circle cx="12" cy="12" r="10" stroke={color} strokeOpacity="0.2" strokeWidth="3" />
            <path
                d="M12 2a10 10 0 0 1 10 10"
                stroke={color} strokeWidth="3" strokeLinecap="round"
            />
        </svg>
    )
}