"use client"

import { useState, useEffect } from 'react'
import { Shield, CheckCircle, Lock, KeyRound, FileText, Trash2, Eye, EyeOff } from 'lucide-react'
import { farotyApi } from '@/lib/faroty-api'
import { Card, CardHeader, SectionDivider } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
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

interface SecurityTabProps { user: User }

export function SecurityTab({ user }: SecurityTabProps) {
    const [showPinSetup, setShowPinSetup] = useState(false)
    const [showPinVerification, setShowPinVerification] = useState(false)
    const [pin, setPin] = useState(['', '', '', '', ''])
    const [confirmPin, setConfirmPin] = useState(['', '', '', '', ''])
    const [verifyPin, setVerifyPin] = useState(['', '', '', '', ''])
    const [savingPin, setSavingPin] = useState(false)
    const [verifyingPin, setVerifyingPin] = useState(false)
    const [kycData, setKycData] = useState<any>(null)
    const [loadingKyc, setLoadingKyc] = useState(false)

    // Charger les données KYC au montage du composant
    useEffect(() => {
        const loadKycData = async () => {
            setLoadingKyc(true)
            try {
                const response = await farotyApi.security.getKyc(
                    localStorage.getItem('faroty_access_token') || ''
                )
                
                if (response.success) {
                    setKycData(response.data)
                }
            } catch (error) {
                console.error('Erreur lors du chargement des données KYC:', error)
            } finally {
                setLoadingKyc(false)
            }
        }
        
        loadKycData()
    }, [])

    const handlePinChange = (i: number, v: string, isConfirm: boolean = false) => {
        if (v.length > 1) return
        const pinArray = isConfirm ? confirmPin : pin
        const setPinArray = isConfirm ? setConfirmPin : setPin
        const next = [...pinArray]; next[i] = v; setPinArray(next)
        
        if (v && i < 4) {
            const nextId = isConfirm ? `confirm-pin-${i + 1}` : `pin-${i + 1}`
            document.getElementById(nextId)?.focus()
        }
    }

    const handleVerifyPin = async () => {
        const pinCode = verifyPin.join('')
        
        if (pinCode.length !== 5) {
            toast.error('Veuillez entrer un code PIN à 5 chiffres')
            return
        }
        
        setVerifyingPin(true)
        try {
            const response = await farotyApi.security.verifyPinCode(
                user.id,
                pinCode
            )
            
            if (response.success) {
                toast.success('Code PIN vérifié avec succès !')
                setShowPinVerification(false)
                setVerifyPin(['', '', '', '', ''])
            } else {
                toast.error('Code PIN invalide')
            }
        } catch (error) {
            toast.error('Erreur réseau. Veuillez réessayer.')
        } finally {
            setVerifyingPin(false)
        }
    }

    const handleVerifyPinChange = (i: number, v: string) => {
        if (v.length > 1) return
        const next = [...verifyPin]; next[i] = v; setVerifyPin(next)
        
        if (v && i < 4) {
            document.getElementById(`verify-pin-${i + 1}`)?.focus()
        }
    }

    const handleSetupPin = async () => {
        const pinCode = pin.join('')
        const confirmPinCode = confirmPin.join('')
        
        if (pinCode.length !== 5) {
            toast.error('Veuillez entrer un code PIN à 5 chiffres')
            return
        }
        
        if (pinCode !== confirmPinCode) {
            toast.error('Les codes PIN ne correspondent pas')
            return
        }
        
        setSavingPin(true)
        try {
            const response = await farotyApi.security.createPinCode(
                user.id,
                pinCode,
                localStorage.getItem('faroty_access_token') || ''
            )
            
            if (response.success) {
                toast.success('Code PIN configuré avec succès !')
                setShowPinSetup(false)
                setPin(['', '', '', '', ''])
                setConfirmPin(['', '', '', '', ''])
            } else {
                toast.error((response.error as any)?.message || 'Erreur lors de la configuration du PIN')
            }
        } catch (error) {
            toast.error('Erreur réseau. Veuillez réessayer.')
        } finally {
            setSavingPin(false)
        }
    }

    return (
        <div className="p-6 space-y-6 animate-fade-in">

            <div>
                <h2 className="text-2xl font-bold" style={{ color: '#1A1225' }}>Sécurité</h2>
                <p className="text-sm mt-1" style={{ color: '#7A6E85' }}>
                    Protégez votre compte avec des vérifications et un PIN sécurisé
                </p>
            </div>

            {/* ── Verification status ── */}
            <Card padding="md">
                <CardHeader title="Statut des vérifications" />
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 rounded-xl"
                         style={{ background: user.emailVerified ? '#F0FDF4' : '#FFFBEB', border: `1px solid ${user.emailVerified ? '#BBF7D0' : '#FDE68A'}` }}>
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full flex items-center justify-center"
                                 style={{ background: user.emailVerified ? '#22C55E' : '#F59E0B' }}>
                                <span className="text-white text-sm font-bold">@</span>
                            </div>
                            <div>
                                <p className="text-sm font-semibold">Vérification e-mail</p>
                                <p className="text-xs" style={{ color: '#7A6E85' }}>{user.email}</p>
                            </div>
                        </div>
                        {user.emailVerified
                            ? <Badge variant="success" dot>Vérifié</Badge>
                            : <Button size="sm">Vérifier maintenant</Button>}
                    </div>

                    <div className="flex items-center justify-between p-4 rounded-xl"
                         style={{ background: user.phoneVerified ? '#F0FDF4' : '#FFFBEB', border: `1px solid ${user.phoneVerified ? '#BBF7D0' : '#FDE68A'}` }}>
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full flex items-center justify-center"
                                 style={{ background: user.phoneVerified ? '#22C55E' : '#F59E0B' }}>
                                <span className="text-white text-sm font-bold">#</span>
                            </div>
                            <div>
                                <p className="text-sm font-semibold">Vérification téléphone</p>
                                <p className="text-xs" style={{ color: '#7A6E85' }}>{user.phoneNumber}</p>
                            </div>
                        </div>
                        {user.phoneVerified
                            ? <Badge variant="success" dot>Vérifié</Badge>
                            : <Button size="sm">Vérifier maintenant</Button>}
                    </div>
                </div>
            </Card>

            {/* ── PIN ── */}
            <Card padding="md">
                {!showPinSetup ? (
                    <>
                        <CardHeader
                            title="Code PIN de transaction"
                            subtitle="Code à 5 chiffres requis pour valider chaque paiement ou retrait"
                        />
                        <div className="flex gap-3">
                            <Button
                                size="md"
                                icon={<KeyRound size={16} />}
                                onClick={() => setShowPinSetup(true)}
                            >
                                Configurer le PIN
                            </Button>
                            <Button
                                variant="outline"
                                size="md"
                                icon={<Shield size={16} />}
                                onClick={() => setShowPinVerification(true)}
                            >
                                Vérifier le PIN
                            </Button>
                        </div>
                    </>
                ) : showPinVerification ? (
                    <>
                        <CardHeader
                            title="Vérification du Code PIN"
                            subtitle="Entrez votre code PIN actuel pour le vérifier"
                        />
                        
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-3" style={{ color: '#1A1225' }}>
                                    Entrez le code PIN
                                </label>
                                <div className="flex gap-3 justify-center">
                                    {verifyPin.map((v, i) => (
                                        <input
                                            key={i}
                                            id={`verify-pin-${i}`}
                                            type="password"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={v}
                                            onChange={(e: any) => handleVerifyPinChange(i, e.target.value)}
                                            className="w-12 h-12 text-center text-xl font-bold rounded-xl border outline-none transition-colors"
                                            style={{ borderColor: v ? '#8352A5' : '#E8E0EF' }}
                                            onFocus={(e: any) => e.currentTarget.style.borderColor = '#8352A5'}
                                            onBlur={(e: any) => e.currentTarget.style.borderColor = v ? '#8352A5' : '#E8E0EF'}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-3 justify-center">
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setShowPinVerification(false)
                                        setVerifyPin(['', '', '', '', ''])
                                    }}
                                >
                                    Annuler
                                </Button>
                                <Button
                                    onClick={handleVerifyPin}
                                    loading={verifyingPin}
                                    disabled={verifyPin.some(d => !d)}
                                    icon={<Shield size={16} />}
                                >
                                    {verifyingPin ? 'Vérification...' : 'Vérifier le PIN'}
                                </Button>
                                <Button
                                    variant="outline"
                                    icon={<KeyRound size={16} />}
                                    onClick={() => {
                                        setShowPinVerification(false)
                                        setShowPinSetup(true)
                                        setVerifyPin(['', '', '', '', ''])
                                    }}
                                >
                                    Modifier
                                </Button>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        <CardHeader
                            title="Configuration du Code PIN"
                            subtitle="Choisissez un code PIN à 5 chiffres pour sécuriser vos transactions"
                        />
                        
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium mb-3" style={{ color: '#1A1225' }}>
                                    Entrez le code PIN
                                </label>
                                <div className="flex gap-3 justify-center">
                                    {pin.map((v, i) => (
                                        <input
                                            key={i}
                                            id={`pin-${i}`}
                                            type="password"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={v}
                                            onChange={(e: any) => handlePinChange(i, e.target.value, false)}
                                            className="w-12 h-12 text-center text-xl font-bold rounded-xl border outline-none transition-colors"
                                            style={{ borderColor: v ? '#8352A5' : '#E8E0EF' }}
                                            onFocus={(e: any) => e.currentTarget.style.borderColor = '#8352A5'}
                                            onBlur={(e: any) => e.currentTarget.style.borderColor = v ? '#8352A5' : '#E8E0EF'}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-3" style={{ color: '#1A1225' }}>
                                    Confirmez le code PIN
                                </label>
                                <div className="flex gap-3 justify-center">
                                    {confirmPin.map((v, i) => (
                                        <input
                                            key={i}
                                            id={`confirm-pin-${i}`}
                                            type="password"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={v}
                                            onChange={(e: any) => handlePinChange(i, e.target.value, true)}
                                            className="w-12 h-12 text-center text-xl font-bold rounded-xl border outline-none transition-colors"
                                            style={{ borderColor: v ? '#8352A5' : '#E8E0EF' }}
                                            onFocus={(e: any) => e.currentTarget.style.borderColor = '#8352A5'}
                                            onBlur={(e: any) => e.currentTarget.style.borderColor = v ? '#8352A5' : '#E8E0EF'}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-3 justify-center">
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setShowPinSetup(false)
                                        setPin(['', '', '', '', '', ''])
                                        setConfirmPin(['', '', '', '', '', ''])
                                    }}
                                >
                                    Annuler
                                </Button>
                                <Button
                                    onClick={handleSetupPin}
                                    loading={savingPin}
                                    disabled={pin.some(d => !d) || confirmPin.some(d => !d)}
                                    icon={<KeyRound size={16} />}
                                >
                                    {savingPin ? 'Configuration...' : 'Configurer le PIN'}
                                </Button>
                            </div>
                        </div>
                    </>
                )}
            </Card>

            {/* ── KYC ── */}
            <Card padding="md">
                {loadingKyc ? (
                    <div className="flex items-center justify-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                    </div>
                ) : kycData ? (
                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                 style={{ background: '#F5EEF9' }}>
                                <FileText size={22} style={{ color: '#8352A5' }} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg mb-1">Vérification KYC</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Statut:</span>
                                        <Badge 
                                            variant={kycData.status === 'VERIFIED' ? 'success' : kycData.status === 'PENDING' ? 'warning' : 'danger'} 
                                            dot
                                        >
                                            {kycData.status === 'VERIFIED' ? 'Vérifié' : 
                                             kycData.status === 'PENDING' ? 'En cours' : 
                                             kycData.status === 'REJECTED' ? 'Rejeté' : kycData.status}
                                        </Badge>
                                    </div>
                                    
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Nom complet:</span>
                                        <span className="text-sm" style={{ color: '#7A6E85' }}>{kycData.fullName}</span>
                                    </div>
                                    
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Type d'identité:</span>
                                        <span className="text-sm" style={{ color: '#7A6E85' }}>{kycData.identificationType}</span>
                                    </div>
                                    
                                    {kycData.submittedAt && (
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium">Soumis le:</span>
                                            <span className="text-sm" style={{ color: '#7A6E85' }}>
                                                {new Date(kycData.submittedAt * 1000).toLocaleDateString('fr-FR')}
                                            </span>
                                        </div>
                                    )}
                                    
                                    {kycData.verifiedAt && (
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium">Vérifié le:</span>
                                            <span className="text-sm" style={{ color: '#7A6E85' }}>
                                                {new Date(kycData.verifiedAt * 1000).toLocaleDateString('fr-FR')}
                                            </span>
                                        </div>
                                    )}
                                    
                                    {kycData.verifiedBy && (
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium">Vérifié par:</span>
                                            <span className="text-sm" style={{ color: '#7A6E85' }}>{kycData.verifiedBy}</span>
                                        </div>
                                    )}
                                    
                                    {kycData.rejectionReason && (
                                        <div className="p-3 rounded-lg" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA' }}>
                                            <span className="text-sm font-medium text-red-800">Raison du rejet:</span>
                                            <p className="text-sm text-red-700 mt-1">{kycData.rejectionReason}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        
                        {kycData.profilePictureUrl && (
                            <div className="mt-4">
                                <h4 className="text-sm font-medium mb-2">Photo de profil:</h4>
                                <img 
                                    src={kycData.profilePictureUrl} 
                                    alt="Photo de profil KYC" 
                                    className="w-24 h-24 rounded-lg object-cover border"
                                    style={{ borderColor: '#E8E0EF' }}
                                />
                            </div>
                        )}
                        
                        {kycData.frontImageUrl && (
                            <div className="mt-4">
                                <h4 className="text-sm font-medium mb-2">Recto de l'identité:</h4>
                                <img 
                                    src={kycData.frontImageUrl} 
                                    alt="Recto de l'identité" 
                                    className="w-48 h-32 rounded-lg object-cover border"
                                    style={{ borderColor: '#E8E0EF' }}
                                />
                            </div>
                        )}
                        
                        {kycData.backImageUrl && (
                            <div className="mt-4">
                                <h4 className="text-sm font-medium mb-2">Verso de l'identité:</h4>
                                <img 
                                    src={kycData.backImageUrl} 
                                    alt="Verso de l'identité" 
                                    className="w-48 h-32 rounded-lg object-cover border"
                                    style={{ borderColor: '#E8E0EF' }}
                                />
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                             style={{ background: '#F5EEF9' }}>
                            <FileText size={22} style={{ color: '#8352A5' }} />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-1">Vérification KYC</h3>
                            <p className="text-sm mb-4" style={{ color: '#7A6E85' }}>
                                Soumettez votre pièce d'identité pour débloquer les fonctionnalités avancées et augmenter vos limites de transaction.
                            </p>
                            <div className="flex items-center gap-3">
                                <Badge variant="warning" dot>Non vérifié</Badge>
                                <Button size="sm" icon={<Shield size={15} />}>
                                    Démarrer la vérification KYC
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </Card>

            {/* ── Danger zone ── */}
            <div className="rounded-xl p-6 border-2" style={{ borderColor: '#FECACA', background: '#FEF2F2' }}>
                <h3 className="font-semibold text-lg mb-2 text-red-800">Zone de danger</h3>
                <p className="text-sm text-red-700 mb-4">
                    La suppression de votre compte est irréversible. Toutes vos données seront définitivement effacées.
                </p>
                <Button variant="destructive" size="sm" icon={<Trash2 size={15} />}>
                    Supprimer mon compte
                </Button>
            </div>
        </div>
    )
}