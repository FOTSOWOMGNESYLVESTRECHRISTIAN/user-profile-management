"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { farotyApi, User } from '@/lib/faroty-api'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  initializing: boolean
  login: (contact: string) => Promise<{ success: boolean; message: string; tempToken?: string }>
  verifyOtp: (otpCode: string, tempToken: string) => Promise<{ success: boolean; message: string }>
  logout: () => void
  updateProfile: (userData: Partial<User>) => Promise<{ success: boolean; message: string }>
  refreshAccessToken: () => Promise<void>
  refreshUserData: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [refreshToken, setRefreshToken] = useState<string | null>(null)
  const [initializing, setInitializing] = useState(true)
  const router = useRouter()

  // Initialize auth state from localStorage
  useEffect(() => {
    const initAuth = () => {
      try {
        const storedAccessToken = localStorage.getItem('faroty_access_token')
        const storedRefreshToken = localStorage.getItem('faroty_refresh_token')
        const storedUser = localStorage.getItem('faroty_user')

        if (storedAccessToken && storedRefreshToken && storedUser) {
          setAccessToken(storedAccessToken)
          setRefreshToken(storedRefreshToken)
          setUser(JSON.parse(storedUser))
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
        // Clear corrupted data
        localStorage.removeItem('faroty_access_token')
        localStorage.removeItem('faroty_refresh_token')
        localStorage.removeItem('faroty_user')
      } finally {
        setInitializing(false)
      }
    }

    initAuth()
  }, [])

  // Auto-refresh token before expiry
  useEffect(() => {
    if (!accessToken || !refreshToken) return

    const refreshInterval = setInterval(async () => {
      try {
        await refreshAccessToken()
      } catch (error) {
        console.error('Auto refresh failed:', error)
        logout()
      }
    }, 50 * 60 * 1000) // Refresh every 50 minutes (token expires in 60 minutes)

    return () => clearInterval(refreshInterval)
  }, [accessToken, refreshToken])

  const login = async (contact: string) => {
    try {
      const response = await farotyApi.auth.login(contact)
      
      if (response.success) {
        return {
          success: true,
          message: response.message,
          tempToken: response.data.tempToken
        }
      } else {
        return {
          success: false,
          message: response.error?.message || 'Échec de l\'envoi du code OTP'
        }
      }
    } catch (error) {
      return {
        success: false,
        message: 'Erreur réseau. Veuillez réessayer.'
      }
    }
  }

  const verifyOtp = async (otpCode: string, tempToken: string) => {
    try {
      const response = await farotyApi.auth.verifyOtp(otpCode, tempToken)
      
      if (response.success) {
        const { accessToken: newAccessToken, refreshToken: newRefreshToken, user: userData } = response.data
        
        // Store tokens and user data
        setAccessToken(newAccessToken)
        setRefreshToken(newRefreshToken)
        setUser(userData)
        
        localStorage.setItem('faroty_access_token', newAccessToken)
        localStorage.setItem('faroty_refresh_token', newRefreshToken)
        localStorage.setItem('faroty_user', JSON.stringify(userData))
        
        return {
          success: true,
          message: response.message
        }
      } else {
        return {
          success: false,
          message: response.error?.message || 'Code OTP invalide'
        }
      }
    } catch (error) {
      return {
        success: false,
        message: 'Erreur réseau. Veuillez réessayer.'
      }
    }
  }

  const refreshAccessToken = async () => {
    if (!refreshToken) {
      throw new Error('No refresh token available')
    }

    try {
      const response = await farotyApi.auth.refreshToken(refreshToken)
      
      if (response.success) {
        const newAccessToken = response.data.accessToken
        setAccessToken(newAccessToken)
        localStorage.setItem('faroty_access_token', newAccessToken)
      } else {
        throw new Error('Token refresh failed')
      }
    } catch (error) {
      throw new Error('Failed to refresh access token')
    }
  }

  const updateProfile = async (userData: Partial<User>) => {
    if (!accessToken || !user) {
      return {
        success: false,
        message: 'Utilisateur non authentifié'
      }
    }

    try {
      const response = await farotyApi.profile.updateUser(user.id, userData, accessToken)
      
      if (response.success) {
        const updatedUser = { ...user, ...response.data }
        setUser(updatedUser)
        localStorage.setItem('faroty_user', JSON.stringify(updatedUser))
        
        return {
          success: true,
          message: response.message
        }
      } else {
        return {
          success: false,
          message: response.error?.message || 'Échec de la mise à jour du profil'
        }
      }
    } catch (error) {
      return {
        success: false,
        message: 'Erreur réseau. Veuillez réessayer.'
      }
    }
  }

  const logout = () => {
    setUser(null)
    setAccessToken(null)
    setRefreshToken(null)
    
    localStorage.removeItem('faroty_access_token')
    localStorage.removeItem('faroty_refresh_token')
    localStorage.removeItem('faroty_user')
    
    router.push('/login')
  }

  const refreshUserData = async () => {
    if (!accessToken) {
      console.warn('No access token available for refreshing user data')
      return
    }

    try {
      const response = await farotyApi.profile.getProfile(accessToken)
      
      if (response.success) {
        const userData = response.data
        setUser(userData)
        localStorage.setItem('faroty_user', JSON.stringify(userData))
        console.log('User data refreshed successfully')
      } else {
        console.error('Failed to refresh user data:', response.error?.message)
      }
    } catch (error) {
      console.error('Error refreshing user data:', error)
    }
  }

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user && !!accessToken,
    initializing,
    login,
    verifyOtp,
    logout,
    updateProfile,
    refreshAccessToken,
    refreshUserData,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}