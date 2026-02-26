import { ButtonHTMLAttributes, forwardRef, ReactNode } from 'react'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'destructive' | 'secondary'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  loading?: boolean
  icon?: ReactNode
  iconRight?: ReactNode
  fullWidth?: boolean
}

const variantStyles: Record<string, string> = {
  primary:     'text-white border-transparent shadow-sm hover:shadow-md active:scale-[0.98]',
  outline:     'bg-transparent border-2 hover:bg-primary-pale active:scale-[0.98]',
  ghost:       'bg-transparent border-transparent hover:bg-primary-pale active:scale-[0.98]',
  destructive: 'bg-red-600 text-white border-transparent hover:bg-red-700 shadow-sm active:scale-[0.98]',
  secondary:   'bg-primary-pale border-transparent hover:bg-primary-pale2 active:scale-[0.98]',
}

const sizeStyles: Record<string, string> = {
  xs: 'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
  sm: 'px-4 py-2 text-sm gap-2 rounded-lg',
  md: 'px-5 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'px-7 py-3.5 text-base gap-2.5 rounded-xl',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
          variant = 'primary',
          size = 'md',
          loading = false,
          icon,
          iconRight,
          fullWidth = false,
          disabled,
          children,
          className = '',
          style,
          ...props
        },
        ref
    ) => {
      const isPrimary = variant === 'primary'
      const isOutline = variant === 'outline'
      const isGhost   = variant === 'ghost'
      const isSecondary = variant === 'secondary'

      const colorStyle = isPrimary
          ? { background: 'linear-gradient(135deg, #8352A5 0%, #6B3D8A 100%)' }
          : isOutline
              ? { borderColor: '#8352A5', color: '#8352A5' }
              : isGhost || isSecondary
                  ? { color: '#8352A5' }
                  : {}

      return (
          <button
              ref={ref}
              disabled={disabled || loading}
              style={{ ...colorStyle, ...style }}
              className={`
          inline-flex items-center justify-center font-medium border
          transition-all duration-200 cursor-pointer select-none
          disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
              {...props}
          >
            {loading ? (
                <LoadingSpinner size={size === 'lg' ? 'md' : 'sm'} color={isPrimary ? '#fff' : '#8352A5'} />
            ) : (
                icon && <span className="flex-shrink-0">{icon}</span>
            )}
            {children && <span>{children}</span>}
            {!loading && iconRight && <span className="flex-shrink-0">{iconRight}</span>}
          </button>
      )
    }
)

Button.displayName = 'Button'