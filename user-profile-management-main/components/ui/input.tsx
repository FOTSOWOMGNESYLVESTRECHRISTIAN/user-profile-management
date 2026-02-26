import { InputHTMLAttributes, ReactNode, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    icon?: ReactNode
    iconRight?: ReactNode
    hint?: string
    error?: string
    success?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, icon, iconRight, hint, error, success, className = '', id, ...props }, ref) => {
        const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')
        const borderColor = error ? '#EF4444' : success ? '#22C55E' : '#E8E0EF'
        const focusBorder = error ? '#EF4444' : '#8352A5'

        return (
            <div className="flex flex-col gap-1.5">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="text-sm font-medium"
                        style={{ color: '#1A1225' }}
                    >
                        {label}
                    </label>
                )}

                <div className="relative">
                    {icon && (
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                              style={{ color: '#7A6E85' }}>
              {icon}
            </span>
                    )}

                    <input
                        ref={ref}
                        id={inputId}
                        className={`w-full py-2.5 text-sm rounded-xl border outline-none transition-all duration-200
              placeholder:text-[#B0A8BC] text-foreground bg-white
              ${icon ? 'pl-10' : 'pl-4'}
              ${iconRight ? 'pr-10' : 'pr-4'}
              ${className}`}
                        style={{
                            borderColor,
                            boxShadow: 'none',
                        }}
                        onFocus={e => e.currentTarget.style.borderColor = focusBorder}
                        onBlur={e => e.currentTarget.style.borderColor = borderColor}
                        {...props}
                    />

                    {iconRight && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              {iconRight}
            </span>
                    )}
                </div>

                {error && <p className="text-xs text-red-500">{error}</p>}
                {success && !error && <p className="text-xs text-green-600">{success}</p>}
                {hint && !error && !success && (
                    <p className="text-xs" style={{ color: '#7A6E85' }}>{hint}</p>
                )}
            </div>
        )
    }
)

Input.displayName = 'Input'