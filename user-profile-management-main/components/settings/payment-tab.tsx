"use client"

import { useState } from 'react'
import { Phone, Plus, CheckCircle, Trash2, CreditCard } from 'lucide-react'
import { Card, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { toast } from '@/components/ui/toast'

interface PaymentNumber {
    id: string
    number: string
    provider: 'orange' | 'mtn' | 'other'
    isPrimary: boolean
    verified: boolean
}

const PROVIDERS: Record<PaymentNumber['provider'], { label: string; color: string; bg: string }> = {
    orange: { label: 'Orange Money', color: '#EA7600', bg: '#FFF3E0' },
    mtn:    { label: 'MTN MoMo',    color: '#FFCC00', bg: '#FFFDE7' },
    other:  { label: 'Autre',       color: '#8352A5', bg: '#F5EEF9' },
}

const MOCK_NUMBERS: PaymentNumber[] = [
    { id: '1', number: '+237 6 55 44 33 22', provider: 'orange', isPrimary: true,  verified: true  },
    { id: '2', number: '+237 6 74 12 99 11', provider: 'mtn',    isPrimary: false, verified: false },
]

export function PaymentTab() {
    const [numbers, setNumbers] = useState<PaymentNumber[]>(MOCK_NUMBERS)
    const [showAdd, setShowAdd] = useState(false)
    const [newNumber, setNewNumber] = useState({ number: '', provider: 'orange' as PaymentNumber['provider'] })
    const [adding, setAdding] = useState(false)

    const setPrimary = (id: string) => {
        setNumbers(p => p.map(n => ({ ...n, isPrimary: n.id === id })))
        toast.success('Numéro principal mis à jour')
    }

    const remove = (id: string) => {
        setNumbers(p => p.filter(n => n.id !== id))
        toast.success('Numéro supprimé')
    }

    const handleAdd = async () => {
        if (!newNumber.number.trim()) { toast.error('Entrez un numéro'); return }
        setAdding(true)
        await new Promise(r => setTimeout(r, 1000))
        setNumbers(p => [...p, {
            id: Date.now().toString(),
            number: newNumber.number,
            provider: newNumber.provider,
            isPrimary: false,
            verified: false,
        }])
        toast.success('Numéro ajouté — vérification requise')
        setShowAdd(false)
        setNewNumber({ number: '', provider: 'orange' })
        setAdding(false)
    }

    return (
        <div className="p-6 space-y-6 animate-fade-in">
            <div>
                <h2 className="text-2xl font-bold font-serif" style={{ color: '#1A1225' }}>
                    Numéros de paiement
                </h2>
                <p className="text-sm mt-1" style={{ color: '#7A6E85' }}>
                    Gérez vos numéros Mobile Money pour les retraits et transferts
                </p>
            </div>

            {/* Info banner */}
            <div className="flex items-start gap-3 p-4 rounded-xl border"
                 style={{ background: '#F5EEF9', borderColor: '#D9B8F0' }}>
                <span className="text-2xl">🔒</span>
                <div>
                    <p className="text-sm font-semibold" style={{ color: '#8352A5' }}>
                        Numéros vérifiés uniquement
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: '#6B5A78' }}>
                        Seuls les numéros vérifiés peuvent être utilisés pour les transactions. Un code OTP vous sera envoyé pour chaque ajout.
                    </p>
                </div>
            </div>

            {/* List */}
            <Card padding="md">
                <CardHeader
                    title="Mes numéros enregistrés"
                    action={
                        <Button size="sm" icon={<Plus size={14} />} onClick={() => setShowAdd(!showAdd)}>
                            Ajouter
                        </Button>
                    }
                />

                <div className="space-y-3">
                    {numbers.map(n => {
                        const prov = PROVIDERS[n.provider]
                        return (
                            <div key={n.id}
                                 className="flex items-center justify-between p-4 rounded-xl border transition-all duration-200"
                                 style={{
                                     borderColor: n.isPrimary ? '#8352A5' : '#E8E0EF',
                                     background: n.isPrimary ? '#F5EEF9' : '#FAFAFA',
                                 }}>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                         style={{ background: prov.bg }}>
                                        <Phone size={18} style={{ color: prov.color }} />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-semibold">{n.number}</p>
                                            {n.isPrimary && <Badge variant="primary" size="sm">Principal</Badge>}
                                            {n.verified
                                                ? <Badge variant="success" size="sm" dot>Vérifié</Badge>
                                                : <Badge variant="warning" size="sm" dot>Non vérifié</Badge>}
                                        </div>
                                        <p className="text-xs mt-0.5" style={{ color: '#7A6E85' }}>{prov.label}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    {!n.isPrimary && (
                                        <Button variant="ghost" size="xs" onClick={() => setPrimary(n.id)}>
                                            Définir principal
                                        </Button>
                                    )}
                                    {!n.isPrimary && (
                                        <button onClick={() => remove(n.id)}
                                                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-red-50"
                                                aria-label="Supprimer">
                                            <Trash2 size={14} className="text-red-500" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Add form */}
                {showAdd && (
                    <div className="mt-4 pt-4 border-t space-y-4 animate-fade-in" style={{ borderColor: '#E8E0EF' }}>
                        <h4 className="font-semibold text-sm">Nouveau numéro Mobile Money</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input
                                label="Numéro de téléphone"
                                type="tel"
                                icon={<Phone size={16} />}
                                value={newNumber.number}
                                onChange={e => setNewNumber(p => ({ ...p, number: e.target.value }))}
                                placeholder="+237 6 XX XX XX XX"
                            />
                            <div className="flex flex-col gap-1.5">
                                <label className="text-sm font-medium" style={{ color: '#1A1225' }}>Opérateur</label>
                                <select
                                    value={newNumber.provider}
                                    onChange={e => setNewNumber(p => ({ ...p, provider: e.target.value as PaymentNumber['provider'] }))}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border bg-white outline-none"
                                    style={{ borderColor: '#E8E0EF' }}
                                >
                                    <option value="orange">Orange Money</option>
                                    <option value="mtn">MTN MoMo</option>
                                    <option value="other">Autre</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button onClick={handleAdd} loading={adding} icon={<CreditCard size={15} />}>
                                Ajouter & Vérifier
                            </Button>
                            <Button variant="ghost" onClick={() => setShowAdd(false)}>Annuler</Button>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    )
}