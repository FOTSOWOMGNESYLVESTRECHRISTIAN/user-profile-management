import type { Metadata, Viewport } from 'next'
import { Roboto } from 'next/font/google'
import '../styles/globals.css'
import { ClientProviders } from '@/components/layout/client-providers'

// ── Fonts via next/font (pas d'@import CSS) ───────────────────────────────────
const roboto = Roboto({
    subsets: ['latin'],
    weight: ['300', '400', '500', '700'],
    variable: '--font-roboto',
    display: 'swap',
})

export const metadata: Metadata = {
    title:       'Faroty – Gestion de profil',
    description: 'Gérez votre profil et vos paramètres sur la plateforme Faroty',
    icons: {
        icon:  '/favicon.ico',
        apple: '/apple-touch-icon.png',
    },
}

// themeColor doit être dans viewport en Next.js 15+
export const viewport: Viewport = {
    themeColor: '#8352A5',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="fr" suppressHydrationWarning className={`${roboto.variable}`}>
        <body className="min-h-screen flex flex-col bg-background antialiased font-roboto">
        <ClientProviders>
            {children}
        </ClientProviders>
        </body>
        </html>
    )
}