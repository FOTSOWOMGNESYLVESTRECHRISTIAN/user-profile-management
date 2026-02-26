"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from '@/components/ui/logo'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'

export function Header() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const pathname = usePathname()
    const { user, isAuthenticated } = useAuth()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Générer les initiales de l'utilisateur
    const getUserInitials = () => {
        if (!user?.fullName) return 'U'
        return user.fullName
            .split(' ')
            .map(word => word[0])
            .slice(0, 2)
            .join('')
            .toUpperCase()
    }

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-border'
                    : 'bg-white border-b border-border/60'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* ── Logo ── */}
                    <Link href="/dashboard" className="flex items-center">
                        <Logo size="md" />
                    </Link>

                    {/* ── User avatar ── */}
                    {isAuthenticated && user ? (
                        <div className="hidden md:flex items-center gap-3">
                            <button
                                className="relative w-9 h-9 rounded-full flex items-center justify-center transition-colors hover:bg-primary-pale"
                                aria-label="Notifications"
                            >
                                <BellIcon />
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary border-2 border-white" />
                            </button>
                            <Link href="/settings">
                                <div className="w-9 h-9 rounded-full border-2 border-white shadow-sm cursor-pointer overflow-hidden" 
                                     style={{ background: 'linear-gradient(135deg, #8352A5 0%, #9F6DC0 100%)' }}>
                                    {user.profilePictureUrl ? (
                                        <img 
                                            src={user.profilePictureUrl} 
                                            alt="Photo de profil"
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full rounded-full flex items-center justify-center text-white text-sm font-bold">
                                            {getUserInitials()}
                                        </div>
                                    )}
                                </div>
                            </Link>
                        </div>
                    ) : (
                        <div className="hidden md:flex items-center gap-3">
                            <Link href="/login">
                                <Button size="sm">Se connecter</Button>
                            </Link>
                        </div>
                    )}

                    {/* ── Mobile hamburger ── */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-primary-pale transition-colors"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Menu"
                    >
                        <div className="w-5 flex flex-col gap-1">
                            <span className={`block h-0.5 bg-primary rounded transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                            <span className={`block h-0.5 bg-primary rounded transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
                            <span className={`block h-0.5 bg-primary rounded transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
                        </div>
                    </button>
                </div>
            </div>

            {/* ── Mobile menu ── */}
            {mobileOpen && (
                <div className="md:hidden bg-white border-t border-border px-4 py-3 animate-fade-in">
                    {/* User info for mobile */}
                    {isAuthenticated && user && (
                        <div className="mt-4 pt-4 border-t border-border">
                            <div className="flex items-center gap-3 px-4 py-3">
                                <div className="w-10 h-10 rounded-full border-2 border-white shadow-sm overflow-hidden"
                                     style={{ background: 'linear-gradient(135deg, #8352A5 0%, #9F6DC0 100%)' }}>
                                    {user.profilePictureUrl ? (
                                        <img 
                                            src={user.profilePictureUrl} 
                                            alt="Photo de profil"
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full rounded-full flex items-center justify-center text-white text-sm font-bold">
                                            {getUserInitials()}
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{user.fullName}</p>
                                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </header>
    )
}

function BellIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
             stroke="#8352A5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
    )
}