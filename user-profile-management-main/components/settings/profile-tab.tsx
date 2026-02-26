"use client"

import { useState, useEffect } from 'react'
import { User, Mail, Phone, Globe, MapPin, Camera } from 'lucide-react'
import { farotyApi } from '@/lib/faroty-api'
import { useAuth } from '@/hooks/use-auth'
import { Card, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from '@/components/ui/toast'

interface User {
    id: string
    fullName: string
    email: string
    phoneNumber?: string
    countryCode?: string
    city?: string
    bio?: string
    avatar?: string
    emailVerified?: boolean
    phoneVerified?: boolean
}

interface ProfileTabProps {
    user: User
    updateProfile: (data: Partial<User>) => Promise<void>
}

const COUNTRIES = [
    { code: 'CM', label: 'Cameroun 🇨🇲' },
    { code: 'NG', label: 'Nigeria 🇳🇬' },
    { code: 'GH', label: 'Ghana 🇬🇭' },
    { code: 'KE', label: 'Kenya 🇰🇪' },
    { code: 'SN', label: 'Sénégal 🇸🇳' },
    { code: 'CI', label: "Côte d'Ivoire 🇨🇮" },
    { code: 'ZA', label: 'Afrique du Sud 🇿🇦' },
    { code: 'FR', label: 'France 🇫🇷' },
]

export function ProfileTab({ user, updateProfile }: ProfileTabProps) {
    const { refreshUserData } = useAuth()
    const [form, setForm] = useState({
        fullName:    user.fullName,
        email:       user.email,
        phoneNumber: user.phoneNumber || '',
        countryCode: user.countryCode || '',
        bio:         user.bio || '',
    })

    // Rafraîchir les données utilisateur au montage du composant
    useEffect(() => {
        refreshUserData()
    }, [refreshUserData])

    // Mettre à jour le formulaire quand les données utilisateur changent
    useEffect(() => {
        setForm({
            fullName:    user.fullName,
            email:       user.email,
            phoneNumber: user.phoneNumber || '',
            countryCode: user.countryCode || '',
            bio:         user.bio || '',
        })
    }, [user])
    const [saving, setSaving] = useState(false)
    const [isDirty, setIsDirty] = useState(false)
    const [verifyingEmail, setVerifyingEmail] = useState(false)
    const [verifyingPhone, setVerifyingPhone] = useState(false)
    const [showOtpModal, setShowOtpModal] = useState(false)
    const [otpCode, setOtpCode] = useState('')
    const [verificationTarget, setVerificationTarget] = useState<'email' | 'phone' | null>(null)
    const [tempToken, setTempToken] = useState('')
    const [addingContact, setAddingContact] = useState(false)
    const [newContact, setNewContact] = useState('')
    const [showAddContactModal, setShowAddContactModal] = useState(false)

    const set = (key: string, value: string) => {
        setForm((p: any) => ({ ...p, [key]: value }))
        setIsDirty(true)
    }

    const handleSave = async () => {
        setSaving(true)
        try {
            await updateProfile(form)
            toast.success('Profil mis à jour avec succès !')
            setIsDirty(false)
            // Rafraîchir les données utilisateur depuis l'API
            await refreshUserData()
        } catch {
            toast.error('Erreur lors de la sauvegarde.')
        } finally {
            setSaving(false)
        }
    }

    const handleVerifyEmail = async () => {
        setVerifyingEmail(true)
        try {
            const response = await farotyApi.profileApi.initiateContactUpdate(
                form.email,
                undefined,
                user.email,
                'EMAIL',
                localStorage.getItem('faroty_access_token') || ''
            )
            
            if (response.success) {
                setVerificationTarget('email')
                setTempToken((response.data as any).tempToken || '')
                setShowOtpModal(true)
                toast.success('Code de vérification envoyé par email')
            } else {
                toast.error((response.error as any)?.message || 'Erreur lors de l\'envoi du code')
            }
        } catch (error) {
            toast.error('Erreur réseau. Veuillez réessayer.')
        } finally {
            setVerifyingEmail(false)
        }
    }

    const handleVerifyPhone = async () => {
        setVerifyingPhone(true)
        try {
            const response = await farotyApi.profileApi.initiateContactUpdate(
                undefined,
                form.phoneNumber,
                user.phoneNumber || '',
                'PHONE',
                localStorage.getItem('faroty_access_token') || ''
            )
            
            if (response.success) {
                setVerificationTarget('phone')
                setTempToken((response.data as any).tempToken || '')
                setShowOtpModal(true)
                toast.success('Code de vérification envoyé par SMS')
            } else {
                toast.error((response.error as any)?.message || 'Erreur lors de l\'envoi du code')
            }
        } catch (error) {
            toast.error('Erreur réseau. Veuillez réessayer.')
        } finally {
            setVerifyingPhone(false)
        }
    }

    const handleAddContact = async () => {
        if (!newContact) {
            toast.error('Veuillez entrer un numéro de téléphone')
            return
        }

        setAddingContact(true)
        try {
            const response = await farotyApi.profileApi.addContact(
                newContact,
                localStorage.getItem('faroty_access_token') || ''
            )
            
            if (response.success) {
                setVerificationTarget('phone')
                setShowAddContactModal(false)
                setShowOtpModal(true)
                toast.success('Code de vérification envoyé par SMS')
            } else {
                toast.error((response.error as any)?.message || 'Erreur lors de l\'ajout du contact')
            }
        } catch (error) {
            toast.error('Erreur réseau. Veuillez réessayer.')
        } finally {
            setAddingContact(false)
        }
    }

    const handleVerifyOtp = async () => {
        if (!verificationTarget) return

        try {
            const response = await farotyApi.profileApi.verifyContactOtp(
                verificationTarget === 'email' ? form.email : (verificationTarget === 'phone' && newContact ? newContact : form.phoneNumber),
                otpCode,
                'profile_update',
                localStorage.getItem('faroty_access_token') || ''
            )
            
            if (response.success) {
                toast.success('Contact vérifié avec succès !')
                setShowOtpModal(false)
                setOtpCode('')
                setVerificationTarget(null)
                setTempToken('')
                setNewContact('')
                // Rafraîchir les données utilisateur depuis l'API
                await refreshUserData()
            } else {
                toast.error((response.error as any)?.message || 'Code OTP invalide')
            }
        } catch (error) {
            toast.error('Erreur réseau. Veuillez réessayer.')
        }
    }

    const initials = form.fullName
        .split(' ')
        .map((w: string) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()

    return (
        <div className="p-6 space-y-6 animate-fade-in">

            {/* ── Header ── */}
            <div>
                <h2 className="text-2xl font-bold" style={{ color: '#1A1225' }}>
                    Informations du profil
                </h2>
                <p className="text-sm mt-1" style={{ color: '#7A6E85' }}>
                    Gérez vos informations personnelles et la visibilité de votre profil
                </p>
            </div>

            {/* ── Avatar ── */}
            <Card padding="md">
                <CardHeader title="Photo de profil" subtitle="Recommandé : image carrée, 400×400 px minimum" />
                <div className="flex items-center gap-6">
                    <div className="relative group">
                        <div
                            className="w-24 h-24 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-md overflow-hidden"
                            style={{ background: 'linear-gradient(135deg, #8352A5 0%, #9F6DC0 100%)' }}
                        >
                            {user.avatar
                                ? <img src={user.avatar} alt={form.fullName} className="w-full h-full object-cover" />
                                : initials}
                        </div>
                        <button
                            className="absolute inset-0 rounded-2xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                            aria-label="Changer la photo"
                        >
                            <Camera className="w-6 h-6 text-white" />
                        </button>
                    </div>
                    <div>
                        <p className="text-sm mb-3" style={{ color: '#7A6E85' }}>
                            JPG, PNG ou WEBP · Max 5 Mo
                        </p>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm">Télécharger une photo</Button>
                            {user.avatar && (
                                <Button variant="ghost" size="sm">Supprimer</Button>
                            )}
                        </div>
                    </div>
                </div>
            </Card>

            {/* ── Form ── */}
            <Card padding="md">
                <CardHeader title="Informations personnelles" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <Input
                        label="Nom complet"
                        icon={<User size={16} />}
                        value={form.fullName}
                        onChange={(e: any) => set('fullName', e.target.value)}
                        placeholder="Jean Dupont"
                    />

                    <div>
                        <Input
                            label="Adresse e-mail"
                            type="email"
                            icon={<Mail size={16} />}
                            value={form.email}
                            onChange={(e: any) => set('email', e.target.value)}
                            placeholder="vous@exemple.cm"
                            iconRight={
                                user.emailVerified
                                    ? <span className="text-green-500" title="Vérifié">✓</span>
                                    : <span className="text-yellow-500" title="Non vérifié">!</span>
                            }
                        />
                        {user.emailVerified
                            ? <p className="text-xs text-green-600 mt-1">✓ Email vérifié</p>
                            : <p className="text-xs text-yellow-600 mt-1">⚠ Email non vérifié — <button className="underline font-medium" style={{ color: '#8352A5' }} onClick={handleVerifyEmail} disabled={verifyingEmail}>{verifyingEmail ? 'Envoi...' : 'Vérifier'}</button></p>
                        }
                    </div>

                    <div>
                        <div className="flex items-center gap-2">
                            {!form.phoneNumber && (
                                <Button 
                                    variant="outline" 
                                    size="sm"
                                    onClick={() => setShowAddContactModal(true)}
                                >
                                    Ajouter contact
                                </Button>
                            )}
                            {form.phoneNumber && (
                                <>
                                    <div className="flex-1">
                                        <Input
                                            label="Numéro de téléphone"
                                            type="tel"
                                            icon={<Phone size={16} />}
                                            value={form.phoneNumber}
                                            onChange={(e: any) => set('phoneNumber', e.target.value)}
                                            placeholder="+237 6 XX XX XX XX"
                                            className="text-center"
                                            iconRight={
                                                user.phoneVerified
                                                    ? <span className="text-green-500">✓</span>
                                                    : <span className="text-yellow-500">!</span>
                                            }
                                        />
                                    </div>
                                    <Button 
                                        variant="outline" 
                                        size="sm"
                                        className="mt-6"
                                        onClick={async () => {
                                            try {
                                                const response = await farotyApi.profileApi.initiateContactUpdate(
                                                    undefined,
                                                    form.phoneNumber,
                                                    user.phoneNumber || '',
                                                    'PHONE',
                                                    localStorage.getItem('faroty_access_token') || ''
                                                )
                                                
                                                if (response.success) {
                                                    toast.success('Modification initiée avec succès')
                                                    // Focus sur l'input du téléphone
                                                    const phoneInput = document.querySelector('input[placeholder*="+237"]') as HTMLInputElement
                                                    if (phoneInput) {
                                                        phoneInput.focus()
                                                        phoneInput.select()
                                                    }
                                                } else {
                                                    toast.error((response.error as any)?.message || 'Erreur lors de l\'initialisation')
                                                }
                                            } catch (error) {
                                                toast.error('Erreur réseau. Veuillez réessayer.')
                                            }
                                        }}
                                    >
                                        Modifier
                                    </Button>
                                </>
                            )}
                        </div>
                        {form.phoneNumber && !user.phoneVerified && (
                            <p className="text-xs text-yellow-600 mt-1">⚠ Téléphone non vérifié — <button className="underline font-medium" style={{ color: '#8352A5' }} onClick={handleVerifyPhone} disabled={verifyingPhone}>{verifyingPhone ? 'Envoi...' : 'Vérifier'}</button></p>
                        )}
                    </div>

                    {/* Country select */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium" style={{ color: '#1A1225' }}>Pays</label>
                        <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#7A6E85' }}>
                <Globe size={16} />
              </span>
                            <select
                                value={form.countryCode}
                                onChange={(e: any) => set('countryCode', e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border bg-white outline-none transition-colors appearance-none cursor-pointer"
                                style={{ borderColor: '#E8E0EF', color: '#1A1225' }}
                                onFocus={(e: any) => e.currentTarget.style.borderColor = '#8352A5'}
                                onBlur={(e: any) => e.currentTarget.style.borderColor = '#E8E0EF'}
                            >
                                <option value="">Sélectionner un pays</option>
                                {COUNTRIES.map(c => (
                                    <option key={c.code} value={c.code}>{c.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Bio – full width */}
                    <div className="md:col-span-2 flex flex-col gap-1.5">
                        <label className="text-sm font-medium" style={{ color: '#1A1225' }}>Biographie</label>
                        <textarea
                            value={form.bio}
                            onChange={(e: any) => set('bio', e.target.value)}
                            rows={4}
                            maxLength={500}
                            placeholder="Parlez-nous un peu de vous…"
                            className="w-full px-4 py-2.5 text-sm rounded-xl border resize-none outline-none transition-colors bg-white"
                            style={{ borderColor: '#E8E0EF', color: '#1A1225' }}
                            onFocus={(e: any) => e.currentTarget.style.borderColor = '#8352A5'}
                            onBlur={(e: any) => e.currentTarget.style.borderColor = '#E8E0EF'}
                        />
                        <div className="flex justify-between">
                            <span />
                            <span className="text-xs" style={{ color: '#B0A8BC' }}>{(form.bio || '').length}/500 caractères</span>
                        </div>
                    </div>
                </div>

                {/* Save bar */}
                <div className="flex items-center justify-between pt-5 mt-2 border-t" style={{ borderColor: '#E8E0EF' }}>
                    {isDirty
                        ? <Badge variant="warning" dot>Modifications non sauvegardées</Badge>
                        : <Badge variant="success" dot>Profil à jour</Badge>
                    }
                    <Button onClick={handleSave} loading={saving} disabled={!isDirty}>
                        Sauvegarder les modifications
                    </Button>
                </div>
            </Card>

            {/* OTP Verification Modal */}
            {showOtpModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
                        <h3 className="text-xl font-bold mb-4" style={{ color: '#1A1225' }}>
                            Vérification {verificationTarget === 'email' ? 'de l\'email' : 'du téléphone'}
                        </h3>
                        <p className="text-sm mb-6" style={{ color: '#7A6E85' }}>
                            Entrez le code à 5 chiffres envoyé à {verificationTarget === 'email' ? form.email : (newContact || form.phoneNumber)}
                        </p>
                        <input
                            type="text"
                            value={otpCode}
                            onChange={(e: any) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                            placeholder="00000"
                            className="w-full px-4 py-3 text-center text-lg font-mono rounded-xl border mb-6 outline-none"
                            style={{ borderColor: '#E8E0EF' }}
                            onFocus={(e: any) => e.currentTarget.style.borderColor = '#8352A5'}
                            onBlur={(e: any) => e.currentTarget.style.borderColor = '#E8E0EF'}
                        />
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setShowOtpModal(false)
                                    setOtpCode('')
                                    setVerificationTarget(null)
                                    setTempToken('')
                                    setNewContact('')
                                }}
                                className="flex-1"
                            >
                                Annuler
                            </Button>
                            <Button
                                onClick={handleVerifyOtp}
                                disabled={otpCode.length !== 5}
                                className="flex-1"
                            >
                                Vérifier
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add Contact Modal */}
            {showAddContactModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
                        <h3 className="text-xl font-bold mb-4" style={{ color: '#1A1225' }}>
                            Ajouter un numéro de téléphone
                        </h3>
                        <p className="text-sm mb-6" style={{ color: '#7A6E85' }}>
                            Entrez le numéro de téléphone que vous souhaitez ajouter et vérifier
                        </p>
                        <Input
                            type="tel"
                            value={newContact}
                            onChange={(e: any) => setNewContact(e.target.value)}
                            placeholder="+237 6 XX XX XX XX"
                            className="mb-6"
                        />
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setShowAddContactModal(false)
                                    setNewContact('')
                                }}
                                className="flex-1"
                            >
                                Annuler
                            </Button>
                            <Button
                                onClick={handleAddContact}
                                disabled={!newContact || addingContact}
                                loading={addingContact}
                                className="flex-1"
                            >
                                {addingContact ? 'Envoi...' : 'Ajouter et vérifier'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}