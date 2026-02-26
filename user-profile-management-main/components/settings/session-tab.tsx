"use client"

import { useState, useEffect } from 'react'
import { Monitor, Smartphone, Tablet, Clock, MapPin, Shield, LogOut, Trash2 } from 'lucide-react'
import { farotyApi } from '@/lib/faroty-api'
import { Card, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from '@/components/ui/toast'

interface Session {
    id: string
    sessionToken: string
    status: 'ACTIVE' | 'INACTIVE'
    loginTime: number
    logoutTime: number | null
    lastActivityTime: number
    ipAddress: string
    location: string | null
    userAgent: string | null
    current: boolean
    active: boolean
    lastUsedAt: number[]
    userId: string
    userEmail: string
    userFullName: string
    deviceId: string
    deviceType: 'DESKTOP' | 'MOBILE' | 'TABLET'
    deviceModel: string
    osName: string
}

export function SessionTab() {
    const [sessions, setSessions] = useState<Session[]>([])
    const [loading, setLoading] = useState(false)
    const [deletingSession, setDeletingSession] = useState<string | null>(null)

    // Charger les sessions au montage du composant
    useEffect(() => {
        loadSessions()
    }, [])

    const loadSessions = async () => {
        setLoading(true)
        try {
            const response = await farotyApi.sessions.getMySessions(
                localStorage.getItem('faroty_access_token') || ''
            )
            
            if (response.success) {
                setSessions(response.data as Session[])
            } else {
                toast.error((response.error as any)?.message || 'Erreur lors du chargement des sessions')
            }
        } catch (error) {
            console.error('Erreur lors du chargement des sessions:', error)
            toast.error('Erreur réseau. Veuillez réessayer.')
        } finally {
            setLoading(false)
        }
    }

    const handleDeleteSession = async (sessionId: string) => {
        setDeletingSession(sessionId)
        try {
            const response = await farotyApi.sessions.deleteSession(
                sessionId,
                localStorage.getItem('faroty_access_token') || ''
            )
            
            if (response.success) {
                toast.success('Session supprimée avec succès')
                // Recharger les sessions
                await loadSessions()
            } else {
                toast.error((response.error as any)?.message || 'Erreur lors de la suppression de la session')
            }
        } catch (error) {
            toast.error('Erreur réseau. Veuillez réessayer.')
        } finally {
            setDeletingSession(null)
        }
    }

    const formatDate = (timestamp: number) => {
        return new Date(timestamp * 1000).toLocaleDateString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const getDeviceIcon = (deviceType: string) => {
        switch (deviceType) {
            case 'DESKTOP':
                return <Monitor size={20} />
            case 'MOBILE':
                return <Smartphone size={20} />
            case 'TABLET':
                return <Tablet size={20} />
            default:
                return <Monitor size={20} />
        }
    }

    const getStatusColor = (status: string, active: boolean, current: boolean) => {
        if (current) return 'success'
        if (!active) return 'danger'
        return status === 'ACTIVE' ? 'success' : 'warning'
    }

    const getStatusText = (status: string, active: boolean, current: boolean) => {
        if (current) return 'Session actuelle'
        if (!active) return 'Inactif'
        return status === 'ACTIVE' ? 'Actif' : 'Inactif'
    }

    return (
        <div className="p-6 space-y-6 animate-fade-in">
            <div>
                <h2 className="text-2xl font-bold" style={{ color: '#1A1225' }}>
                    Sessions actives
                </h2>
                <p className="text-sm mt-1" style={{ color: '#7A6E85' }}>
                    Gérez vos sessions connectées et surveillez l'activité de votre compte
                </p>
            </div>

            {loading ? (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                </div>
            ) : sessions.length === 0 ? (
                <Card padding="md">
                    <div className="text-center py-8">
                        <Shield size={48} className="mx-auto mb-4" style={{ color: '#8352A5' }} />
                        <h3 className="text-lg font-semibold mb-2">Aucune session active</h3>
                        <p className="text-sm" style={{ color: '#7A6E85' }}>
                            Vous n'avez actuellement aucune session active sur vos appareils.
                        </p>
                    </div>
                </Card>
            ) : (
                <div className="space-y-4">
                    {sessions.map((session) => (
                        <Card key={session.id} padding="md">
                            <div className="flex items-start justify-between">
                                <div className="flex items-start gap-4 flex-1">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                         style={{ background: '#F5EEF9' }}>
                                        {getDeviceIcon(session.deviceType)}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="font-semibold text-lg">
                                                {session.deviceModel}
                                            </h3>
                                            <Badge 
                                                variant={getStatusColor(session.status, session.active, session.current)} 
                                                dot
                                            >
                                                {getStatusText(session.status, session.active, session.current)}
                                            </Badge>
                                        </div>
                                        
                                        <div className="space-y-2 text-sm">
                                            <div className="flex items-center gap-2">
                                                <span className="font-medium">Appareil:</span>
                                                <span style={{ color: '#7A6E85' }}>
                                                    {session.deviceType === 'DESKTOP' ? 'Ordinateur' : 
                                                     session.deviceType === 'MOBILE' ? 'Mobile' : 'Tablette'} - {session.osName}
                                                </span>
                                            </div>
                                            
                                            <div className="flex items-center gap-2">
                                                <Clock size={14} />
                                                <span className="font-medium">Connexion:</span>
                                                <span style={{ color: '#7A6E85' }}>
                                                    {formatDate(session.loginTime)}
                                                </span>
                                            </div>
                                            
                                            <div className="flex items-center gap-2">
                                                <Clock size={14} />
                                                <span className="font-medium">Dernière activité:</span>
                                                <span style={{ color: '#7A6E85' }}>
                                                    {formatDate(session.lastActivityTime)}
                                                </span>
                                            </div>
                                            
                                            <div className="flex items-center gap-2">
                                                <MapPin size={14} />
                                                <span className="font-medium">Adresse IP:</span>
                                                <span style={{ color: '#7A6E85' }}>
                                                    {session.ipAddress}
                                                </span>
                                            </div>
                                            
                                            {session.location && (
                                                <div className="flex items-center gap-2">
                                                    <MapPin size={14} />
                                                    <span className="font-medium">Localisation:</span>
                                                    <span style={{ color: '#7A6E85' }}>
                                                        {session.location}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                
                                {!session.current && (
                                    <div className="flex gap-2 ml-4">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            icon={<LogOut size={14} />}
                                            onClick={() => handleDeleteSession(session.id)}
                                            loading={deletingSession === session.id}
                                            disabled={deletingSession !== null}
                                        >
                                            Déconnecter
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </Card>
                    ))}
                    
                    <div className="mt-6 p-4 rounded-lg border" style={{ borderColor: '#E8E0EF', background: '#F9F7FC' }}>
                        <div className="flex items-center gap-3">
                            <Shield size={20} style={{ color: '#8352A5' }} />
                            <div>
                                <h4 className="font-semibold text-sm mb-1">Conseil de sécurité</h4>
                                <p className="text-xs" style={{ color: '#7A6E85' }}>
                                    Si vous ne reconnaissez pas une session, déconnectez-la immédiatement et changez votre mot de passe.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
