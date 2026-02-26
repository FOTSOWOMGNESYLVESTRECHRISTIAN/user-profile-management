"use client"

import { useState } from 'react'
import { Save } from 'lucide-react'
import { Card, CardHeader, SectionDivider } from '@/components/ui/card'
import { Toggle } from '@/components/ui/toggle'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from '@/components/ui/toast'

interface NotifState {
    emailOnContribution:  boolean
    smsToContributor:     boolean
    smsOnContribution:    boolean
    notifyNewContributor: boolean
    notifyWithdrawal:     boolean
    notifyComments:       boolean
    notifyUpdates:        boolean
}

const NOTIF_CONFIG: Array<{
    key: keyof NotifState
    title: string
    desc: string
    cost?: string
    group: string
}> = [
    {
        group: 'Email',
        key:   'emailOnContribution',
        title: 'Email lors d\'une contribution',
        desc:  'Recevez un e-mail de confirmation à chaque contribution reçue',
    },
    {
        group: 'SMS (payant)',
        key:   'smsToContributor',
        title: 'SMS de remerciement au contributeur',
        desc:  'Envoyez automatiquement un SMS de remerciement à chaque contributeur',
        cost:  '20 FCFA/SMS',
    },
    {
        group: 'SMS (payant)',
        key:   'smsOnContribution',
        title: 'SMS de confirmation de contribution',
        desc:  'Recevez un SMS dès qu\'une nouvelle contribution est enregistrée',
        cost:  '20 FCFA/SMS',
    },
    {
        group: 'Activité',
        key:   'notifyNewContributor',
        title: 'Nouveau contributeur',
        desc:  'Soyez notifié dès qu\'un nouveau contributeur rejoint votre campagne',
    },
    {
        group: 'Activité',
        key:   'notifyWithdrawal',
        title: 'Retrait de fonds',
        desc:  'Recevez une alerte à chaque retrait effectué sur votre compte',
    },
    {
        group: 'Activité',
        key:   'notifyComments',
        title: 'Commentaires',
        desc:  'Soyez notifié quand quelqu\'un commente votre campagne',
    },
    {
        group: 'Système',
        key:   'notifyUpdates',
        title: 'Mises à jour de la plateforme',
        desc:  'Actualités, nouvelles fonctionnalités et informations importantes de Faroty',
    },
]

const GROUPS = ['Email', 'SMS (payant)', 'Activité', 'Système']

export function NotificationsTab() {
    const [notifs, setNotifs] = useState<NotifState>({
        emailOnContribution:  true,
        smsToContributor:     false,
        smsOnContribution:    false,
        notifyNewContributor: true,
        notifyWithdrawal:     true,
        notifyComments:       true,
        notifyUpdates:        true,
    })
    const [saving, setSaving] = useState(false)
    const [isDirty, setIsDirty] = useState(false)

    const toggle = (key: keyof NotifState) => {
        setNotifs(p => ({ ...p, [key]: !p[key] }))
        setIsDirty(true)
    }

    const handleSave = async () => {
        setSaving(true)
        await new Promise(r => setTimeout(r, 1000))
        toast.success('Préférences de notifications sauvegardées !')
        setIsDirty(false)
        setSaving(false)
    }

    // Count active SMS to show potential cost
    const smsCount = [notifs.smsToContributor, notifs.smsOnContribution].filter(Boolean).length

    return (
        <div className="p-6 space-y-6 animate-fade-in">

            <div>
                <h2 className="text-2xl font-bold font-serif" style={{ color: '#1A1225' }}>
                    Notifications
                </h2>
                <p className="text-sm mt-1" style={{ color: '#7A6E85' }}>
                    Personnalisez comment et quand vous souhaitez être contacté
                </p>
            </div>

            {smsCount > 0 && (
                <div className="flex items-start gap-3 p-4 rounded-xl border"
                     style={{ background: '#FFF7ED', borderColor: '#FED7AA' }}>
                    <span className="text-orange-500 text-lg">💸</span>
                    <div>
                        <p className="text-sm font-semibold text-orange-800">
                            {smsCount} notification{smsCount > 1 ? 's' : ''} SMS activée{smsCount > 1 ? 's' : ''}
                        </p>
                        <p className="text-xs text-orange-700 mt-0.5">
                            Chaque SMS envoyé sera facturé 20 FCFA sur votre solde. Assurez-vous d'avoir un solde suffisant.
                        </p>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                {GROUPS.map(group => {
                    const items = NOTIF_CONFIG.filter(n => n.group === group)
                    const isSms = group === 'SMS (payant)'
                    return (
                        <Card key={group} padding="md">
                            <div className="flex items-center gap-2 mb-4">
                                <h3 className="font-semibold" style={{ color: '#1A1225' }}>{group}</h3>
                                {isSms && <Badge variant="orange">Payant</Badge>}
                            </div>
                            <div className="space-y-1">
                                {items.map((item, idx) => (
                                    <div key={item.key}>
                                        {idx > 0 && <div className="border-t my-3" style={{ borderColor: '#F0EAF5' }} />}
                                        <div className="flex items-start justify-between gap-4 py-1">
                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                                                    <p className="text-sm font-medium" style={{ color: '#1A1225' }}>
                                                        {item.title}
                                                    </p>
                                                    {item.cost && (
                                                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                                              style={{ background: '#FFF7ED', color: '#C2410C' }}>
                              {item.cost}
                            </span>
                                                    )}
                                                </div>
                                                <p className="text-xs pr-4" style={{ color: '#7A6E85' }}>{item.desc}</p>
                                            </div>
                                            <Toggle
                                                checked={notifs[item.key]}
                                                onChange={() => toggle(item.key)}
                                                aria-label={item.title}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    )
                })}
            </div>

            <div className="flex items-center justify-between pt-2">
                {isDirty
                    ? <Badge variant="warning" dot>Modifications non sauvegardées</Badge>
                    : <Badge variant="success" dot>Préférences à jour</Badge>
                }
                <Button
                    onClick={handleSave}
                    loading={saving}
                    disabled={!isDirty}
                    icon={<Save size={15} />}
                >
                    Sauvegarder les préférences
                </Button>
            </div>
        </div>
    )
}