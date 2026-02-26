"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { User, Shield, CreditCard, Bell, Users, Monitor, LogOut } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/hooks/use-auth'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import { ProfileTab }      from '@/components/settings/profile-tab'
import { SecurityTab }     from '@/components/settings/security-tab'
import { PaymentTab }      from '@/components/settings/payment-tab'
import { NotificationsTab } from '@/components/settings/notifications-tab'
import { UsersTab }        from '@/components/settings/users-tab'
import { SessionTab }      from '@/components/settings/session-tab'

type TabId = 'profile' | 'security' | 'payment' | 'notifications' | 'users' | 'sessions'

const TABS: Array<{ id: TabId; label: string; Icon: React.ElementType; desc: string }> = [
    { id: 'profile',       label: 'Profil',         Icon: User,       desc: 'Informations personnelles'  },
    { id: 'security',      label: 'Sécurité',        Icon: Shield,     desc: 'Mot de passe, PIN, KYC'     },
    // { id: 'payment',       label: 'Paiement',        Icon: CreditCard, desc: 'Numéros Mobile Money'       },
    // { id: 'notifications', label: 'Notifications',   Icon: Bell,       desc: 'Email, SMS, alertes'        },
    // { id: 'users',         label: 'Utilisateurs',    Icon: Users,      desc: 'Invitations, rôles'         },
    { id: 'sessions',      label: 'Sessions',        Icon: Monitor,    desc: 'Appareils connectés'        },
]

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState<TabId>('profile')
    const router  = useRouter()
    const { user, isAuthenticated, initializing, updateProfile, logout } = useAuth()

    useEffect(() => {
        if (!initializing && !isAuthenticated) router.push('/login')
    }, [initializing, isAuthenticated, router])

    if (initializing) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <LoadingSpinner size="lg" />
                    <p className="text-sm" style={{ color: '#7A6E85' }}>Chargement…</p>
                </div>
            </div>
        )
    }

    if (!user) return null

    const handleLogout = () => { logout(); router.push('/login') }
    const initials = user.fullName.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()

    return (
        <main className="min-h-screen pt-16 pb-16" style={{ background: '#FAFAFA' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ── Page header ── */}
                <div className="py-8" style={{ borderColor: '#E8E0EF' }}>
                    <div className="flex items-center justify-between">
                        <div className="text-center">
                            <h1 className="text-3xl font-bold" style={{ color: '#1A1225' }}>
                                Paramètres
                            </h1>
                            <p className="text-sm mt-1" style={{ color: '#7A6E85' }}>
                                Gérez votre compte et vos préférences
                            </p>
                        </div>
                        <div className="w-44" />
                    </div>
                </div>

                {/* ── Two column layout ── */}
                <div className="flex flex-col lg:flex-row gap-8 mt-8">

                    {/* ── Sidebar ── */}
                    <aside className="lg:w-72 flex-shrink-0">
                        <div className="bg-white rounded-2xl border p-4 lg:sticky lg:top-24"
                             style={{ borderColor: '#E8E0EF', boxShadow: '0 2px 8px rgba(131,82,165,0.08)' }}>

                            {/* User card */}
                            <div className="flex items-center gap-3 px-3 py-4 mb-3 rounded-xl"
                                 style={{ background: 'linear-gradient(135deg, #F5EEF9 0%, #EAD9F5 100%)' }}>
                                <div className="w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                                     style={{ background: 'linear-gradient(135deg, #8352A5 0%, #9F6DC0 100%)' }}>
                                    {initials}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold truncate" style={{ color: '#1A1225' }}>{user.fullName}</p>
                                    <p className="text-xs truncate" style={{ color: '#7A6E85' }}>{user.email}</p>
                                </div>
                            </div>

                            {/* Nav */}
                            <nav className="space-y-0.5">
                                {TABS.map(({ id, label, Icon, desc }) => {
                                    const isActive = activeTab === id
                                    return (
                                        <button
                                            key={id}
                                            onClick={() => setActiveTab(id)}
                                            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 text-left"
                                            style={isActive
                                                ? { background: 'linear-gradient(135deg, #8352A5 0%, #9F6DC0 100%)', color: '#fff' }
                                                : { color: '#1A1225' }}
                                            onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = '#F5EEF9' }}
                                            onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
                                        >
                                            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                                                 style={{ background: isActive ? 'rgba(255,255,255,0.2)' : '#F5EEF9' }}>
                                                <Icon size={16} style={{ color: isActive ? '#fff' : '#8352A5' }} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-medium leading-tight">{label}</p>
                                                <p className="text-xs leading-tight truncate"
                                                   style={{ color: isActive ? 'rgba(255,255,255,0.7)' : '#7A6E85' }}>
                                                    {desc}
                                                </p>
                                            </div>
                                        </button>
                                    )
                                })}
                            </nav>

                            {/* Logout */}
                            <div className="mt-4 pt-4 border-t" style={{ borderColor: '#E8E0EF' }}>
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors text-red-600 hover:bg-red-50"
                                >
                                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-red-50">
                                        <LogOut size={15} className="text-red-500" />
                                    </div>
                                    <span className="text-sm font-medium">Déconnexion</span>
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* ── Content ── */}
                    <div className="flex-1 min-w-0">
                        <div className="bg-white rounded-2xl border min-h-[600px]"
                             style={{ borderColor: '#E8E0EF', boxShadow: '0 2px 8px rgba(131,82,165,0.08)' }}>
                            {activeTab === 'profile'       && <ProfileTab user={user} updateProfile={updateProfile} />}
                            {activeTab === 'security'      && <SecurityTab user={user} />}
                            {activeTab === 'payment'       && <PaymentTab />}
                            {activeTab === 'notifications' && <NotificationsTab />}
                            {activeTab === 'users'         && <UsersTab />}
                            {activeTab === 'sessions'      && <SessionTab />}
                        </div>
                    </div>
                </div>

            </div>
        </main>
    )
}