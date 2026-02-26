"use client"

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/use-auth'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function HomePage() {
  const router = useRouter()
  const { isAuthenticated, initializing } = useAuth()

  useEffect(() => {
    if (!initializing) {
      if (isAuthenticated) {
        router.push('/settings')
      } else {
        router.push('/login')
      }
    }
  }, [initializing, isAuthenticated, router])

  if (initializing) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #8352A5 0%, #9F6DC0 100%)' }}>
        <div className="flex flex-col items-center gap-4">
          <LoadingSpinner size="lg" />
          <p className="text-white text-sm">Chargement...</p>
        </div>
      </div>
    )
  }

  return null
}