"use client"

import { usePathname } from 'next/navigation'
import { AuthProvider } from '@/hooks/use-auth'
import { ToastProvider } from '@/components/ui/toast'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

export function ClientProviders({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    
    // Pages qui ne doivent pas avoir le header
    const noHeaderPages = ['/login', '/']
    const shouldShowHeader = !noHeaderPages.includes(pathname)

    return (
        <AuthProvider>
            {shouldShowHeader && <Header />}
            <div className="flex-1">
                {children}
            </div>
            {/* <Footer /> */}
            <ToastProvider />
        </AuthProvider>
    )
}