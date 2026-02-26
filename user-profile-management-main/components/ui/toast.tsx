"use client"

import { useEffect, useState } from 'react'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

interface Toast {
    id: string
    message: string
    type: ToastType
}

// ── Simple event bus ──────────────────────────────────────────────────────────
type Listener = (toast: Omit<Toast, 'id'>) => void
const listeners: Listener[] = []

export const toast = {
    success: (message: string) => emit({ type: 'success', message }),
    error:   (message: string) => emit({ type: 'error',   message }),
    warning: (message: string) => emit({ type: 'warning', message }),
    info:    (message: string) => emit({ type: 'info',    message }),
}

function emit(t: Omit<Toast, 'id'>) {
    listeners.forEach(l => l(t))
}

// ── Provider component ────────────────────────────────────────────────────────
const icons: Record<ToastType, string> = {
    success: '✓', error: '✕', warning: '⚠', info: 'ℹ',
}
const colors: Record<ToastType, { bg: string; border: string; icon: string }> = {
    success: { bg: '#F0FDF4', border: '#22C55E', icon: '#16A34A' },
    error:   { bg: '#FEF2F2', border: '#EF4444', icon: '#DC2626' },
    warning: { bg: '#FFFBEB', border: '#F59E0B', icon: '#D97706' },
    info:    { bg: '#EFF6FF', border: '#3B82F6', icon: '#2563EB' },
}

export function ToastProvider() {
    const [toasts, setToasts] = useState<Toast[]>([])

    useEffect(() => {
        const listener: Listener = (t) => {
            const id = Math.random().toString(36).slice(2)
            setToasts(p => [...p, { ...t, id }])
            setTimeout(() => setToasts(p => p.filter(x => x.id !== id)), 3500)
        }
        listeners.push(listener)
        return () => { const i = listeners.indexOf(listener); if (i > -1) listeners.splice(i, 1) }
    }, [])

    if (!toasts.length) return null

    return (
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
            {toasts.map(t => {
                const c = colors[t.type]
                return (
                    <div
                        key={t.id}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg pointer-events-auto animate-slide-up"
                        style={{ background: c.bg, border: `1.5px solid ${c.border}`, minWidth: 280, maxWidth: 380 }}
                    >
            <span className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: c.border, color: '#fff' }}>
              {icons[t.type]}
            </span>
                        <p className="text-sm font-medium text-gray-800 flex-1">{t.message}</p>
                    </div>
                )
            })}
        </div>
    )
}