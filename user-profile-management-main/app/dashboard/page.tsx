"use client"

import Link from 'next/link'
import { Settings, User, Bell, CreditCard } from 'lucide-react'
import { Logo } from '@/components/ui/logo'

export default function DashboardPage() {
    return (
        <main className="min-h-screen pt-16 pb-16" style={{ background: '#FAFAFA' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

                {/* Welcome */}
                <div className="text-center mb-12">
                    <Logo size="lg" />
                    <h1 className="mt-6 text-3xl font-bold font-serif" style={{ color: '#1A1225' }}>
                        Bienvenue sur Faroty
                    </h1>
                    <p className="mt-2 text-base" style={{ color: '#7A6E85' }}>
                        Gérez votre compte et vos contributions facilement
                    </p>
                </div>

                {/* Quick cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
                    {[
                        { icon: User,       label: 'Mon profil',       href: '/settings',               bg: '#F5EEF9', color: '#8352A5' },
                        { icon: Shield,     label: 'Sécurité',         href: '/settings?tab=security',   bg: '#FEF2F2', color: '#EF4444' },
                        { icon: CreditCard, label: 'Paiement',         href: '/settings?tab=payment',    bg: '#F0FDF4', color: '#22C55E' },
                        { icon: Bell,       label: 'Notifications',    href: '/settings?tab=notifications', bg: '#FFFBEB', color: '#F59E0B' },
                    ].map(({ icon: Icon, label, href, bg, color }) => (
                        <Link key={label} href={href}
                              className="flex flex-col items-center gap-3 p-6 rounded-2xl border bg-white text-center transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                              style={{ borderColor: '#E8E0EF' }}>
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                                 style={{ background: bg }}>
                                <Icon size={22} style={{ color }} />
                            </div>
                            <span className="text-sm font-semibold" style={{ color: '#1A1225' }}>{label}</span>
                        </Link>
                    ))}
                </div>

                <div className="text-center mt-10">
                    <Link href="/settings"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5"
                          style={{ background: 'linear-gradient(135deg, #8352A5 0%, #6B3D8A 100%)' }}>
                        <Settings size={16} />
                        Accéder aux paramètres
                    </Link>
                </div>
            </div>
        </main>
    )
}

// import Shield — missing in file above
import { Shield } from 'lucide-react'