import { ReactNode, HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hover?: boolean
}

const paddingMap = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-8' }

export function Card({ children, padding = 'md', hover = false, className = '', ...props }: CardProps) {
  return (
      <div
          className={`
        bg-white rounded-xl border
        ${paddingMap[padding]}
        ${hover ? 'transition-shadow duration-200 hover:shadow-md cursor-pointer' : ''}
        ${className}
      `}
          style={{ borderColor: '#E8E0EF', boxShadow: '0 1px 4px rgba(131,82,165,0.06)' }}
          {...props}
      >
        {children}
      </div>
  )
}

interface CardHeaderProps { title: string; subtitle?: string; action?: ReactNode }

export function CardHeader({ title, subtitle, action }: CardHeaderProps) {
  return (
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {subtitle && <p className="text-sm mt-0.5" style={{ color: '#7A6E85' }}>{subtitle}</p>}
        </div>
        {action && <div className="ml-4 flex-shrink-0">{action}</div>}
      </div>
  )
}

interface SectionDividerProps { className?: string }
export function SectionDivider({ className = '' }: SectionDividerProps) {
  return <div className={`border-t my-6 ${className}`} style={{ borderColor: '#E8E0EF' }} />
}