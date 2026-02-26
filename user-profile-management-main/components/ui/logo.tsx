import Image from 'next/image'

interface LogoIconProps {
    size?: number
    className?: string
}

export function LogoIcon({ size = 48, className = '' }: LogoIconProps) {
    return (
        <Image
            src="/logo_empty.png"
            alt="Faroty"
            width={size}
            height={size}
            className={`object-contain ${className}`}
            priority
        />
    )
}

interface LogoProps {
    size?: 'sm' | 'md' | 'lg' | 'xl'
    dark?: boolean
    showText?: boolean
}

const sizes    = { sm: 40, md: 70, lg: 72, xl: 96 }
const txtSizes = { sm: 'text-base', md: 'text-xl', lg: 'text-3xl', xl: 'text-4xl' }

export function Logo({ size = 'md', dark = false, showText = false }: LogoProps) {
    return (
        <div className="flex items-center gap-2.5">
            <Image
                src="/logo_empty.png"
                alt="Faroty logo"
                width={sizes[size]}
                height={sizes[size]}
                className="object-contain"
                priority
            />
            {showText && (
                <span
                    className={`font-serif font-bold tracking-tight ${txtSizes[size]}`}
                    style={{ color: dark ? '#fff' : '#8352A5' }}
                >
          Faroty
        </span>
            )}
        </div>
    )
}