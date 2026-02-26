"use client"

import { useState } from 'react'
import { Users, Plus, Trash2, Shield, Info, Mail } from 'lucide-react'
import { Card, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { toast } from '@/components/ui/toast'

type Role = 'admin' | 'moderator'

interface InvitedUser {
    id: string
    email: string
    role: Role
    status: 'pending' | 'active'
    joinedAt: string
}

const MOCK_USERS: InvitedUser[] = [
    { id: '1', email: 'alice@example.cm', role: 'admin',     status: 'active',  joinedAt: '2025-01-10' },
    { id: '2', email: 'bob@example.cm',   role: 'moderator', status: 'pending', joinedAt: '2025-02-05' },
]

const ROLE_CONFIG: Record<Role, { label: string; desc: string; color: BadgeVariant }> = {
    admin:     { label: 'Administrateur', desc: 'Accès complet à la gestion de compte', color: 'primary'  },
    moderator: { label: 'Modérateur',     desc: 'Peut modérer les contributions et commentaires', color: 'neutral' },
}
type BadgeVariant = 'primary' | 'neutral' | 'success' | 'warning'

export function UsersTab() {
    const [users, setUsers]   = useState<InvitedUser[]>(MOCK_USERS)
    const [showForm, setShowForm] = useState(false)
    const [form, setForm]     = useState({ email: '', role: 'moderator' as Role })
    const [sending, setSending] = useState(false)

    const handleInvite = async () => {
        if (!form.email.includes('@')) { toast.error('Email invalide'); return }
        setSending(true)
        await new Promise(r => setTimeout(r, 1000))
        setUsers(p => [...p, {
            id: Date.now().toString(),
            email: form.email,
            role: form.role,
            status: 'pending',
            joinedAt: new Date().toISOString().slice(0, 10),
        }])
        toast.success(`Invitation envoyée à ${form.email}`)
        setForm({ email: '', role: 'moderator' })
        setShowForm(false)
        setSending(false)
    }

    const handleRemove = (id: string) => {
        setUsers(p => p.filter(u => u.id !== id))
        toast.success('Utilisateur retiré')
    }

    const handleResend = (email: string) => {
        toast.success(`Invitation renvoyée à ${email}`)
    }

    return (
        <div className="p-6 space-y-6 animate-fade-in">
            <div>
                <h2 className="text-2xl font-bold font-serif" style={{ color: '#1A1225' }}>
                    Gestion des utilisateurs
                </h2>
                <p className="text-sm mt-1" style={{ color: '#7A6E85' }}>
                    Invitez des collaborateurs et gérez leurs rôles sur votre compte
                </p>
            </div>

            {/* Roles info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(Object.entries(ROLE_CONFIG) as [Role, typeof ROLE_CONFIG[Role]][]).map(([key, cfg]) => (
                    <div key={key} className="p-4 rounded-xl border"
                         style={{ background: '#F5EEF9', borderColor: '#D9B8F0' }}>
                        <div className="flex items-center gap-2 mb-1.5">
                            <Shield size={16} style={{ color: '#8352A5' }} />
                            <p className="text-sm font-semibold" style={{ color: '#8352A5' }}>{cfg.label}</p>
                        </div>
                        <p className="text-xs" style={{ color: '#6B5A78' }}>{cfg.desc}</p>
                    </div>
                ))}
            </div>

            {/* Users list */}
            <Card padding="md">
                <CardHeader
                    title={`Utilisateurs invités (${users.length})`}
                    action={
                        <Button size="sm" icon={<Plus size={14} />} onClick={() => setShowForm(!showForm)}>
                            Inviter
                        </Button>
                    }
                />

                {users.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                             style={{ background: '#F5EEF9' }}>
                            <Users size={28} style={{ color: '#8352A5' }} />
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Aucun utilisateur invité</h3>
                        <p className="text-sm mb-5" style={{ color: '#7A6E85' }}>
                            Invitez des collaborateurs pour gérer votre compte ensemble
                        </p>
                        <Button size="sm" icon={<Plus size={14} />} onClick={() => setShowForm(true)}>
                            Envoyer une invitation
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {users.map(u => {
                            const roleConf = ROLE_CONFIG[u.role]
                            return (
                                <div key={u.id}
                                     className="flex items-center justify-between p-4 rounded-xl border transition-colors"
                                     style={{ borderColor: '#E8E0EF', background: '#FAFAFA' }}>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                                             style={{ background: 'linear-gradient(135deg, #8352A5, #9F6DC0)' }}>
                                            {u.email[0].toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <p className="text-sm font-semibold">{u.email}</p>
                                                <Badge variant={roleConf.color} size="sm">{roleConf.label}</Badge>
                                                {u.status === 'pending'
                                                    ? <Badge variant="warning" size="sm" dot>En attente</Badge>
                                                    : <Badge variant="success" size="sm" dot>Actif</Badge>}
                                            </div>
                                            <p className="text-xs mt-0.5" style={{ color: '#7A6E85' }}>
                                                Invité le {new Date(u.joinedAt).toLocaleDateString('fr-FR')}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        {u.status === 'pending' && (
                                            <Button variant="ghost" size="xs" onClick={() => handleResend(u.email)}>
                                                Renvoyer
                                            </Button>
                                        )}
                                        <button onClick={() => handleRemove(u.id)}
                                                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-red-50"
                                                aria-label="Retirer">
                                            <Trash2 size={14} className="text-red-500" />
                                        </button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

                {/* Invite form */}
                {showForm && (
                    <div className="mt-4 pt-4 border-t space-y-4 animate-fade-in" style={{ borderColor: '#E8E0EF' }}>
                        <h4 className="font-semibold text-sm">Nouvelle invitation</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input
                                label="Adresse e-mail"
                                type="email"
                                icon={<Mail size={16} />}
                                value={form.email}
                                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                                placeholder="collaborateur@exemple.cm"
                            />
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-medium" style={{ color: '#1A1225' }}>Rôle</label>
                                <select
                                    value={form.role}
                                    onChange={e => setForm(p => ({ ...p, role: e.target.value as Role }))}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border bg-white outline-none"
                                    style={{ borderColor: '#E8E0EF' }}
                                >
                                    <option value="admin">Administrateur</option>
                                    <option value="moderator">Modérateur</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button onClick={handleInvite} loading={sending} icon={<Mail size={15} />}>
                                Envoyer l'invitation
                            </Button>
                            <Button variant="ghost" onClick={() => setShowForm(false)}>Annuler</Button>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    )
}