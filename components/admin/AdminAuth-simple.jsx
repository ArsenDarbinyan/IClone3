'use client'
import { useState, createContext, useContext, useEffect } from 'react'
import { useRouter } from 'next/navigation'

// Simple credentials
const DEFAULT_CREDENTIALS = {
  username: 'iclone547894441',
  password: 'Ad789iclone77880**na54//'
}

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const checkAuth = () => {
    try {
      console.log('🔍 Checking authentication...')
      const authData = localStorage.getItem('iclone_admin_auth')
      console.log('📦 Auth data in localStorage:', authData)
      
      if (authData) {
        const { authenticated, expires } = JSON.parse(authData)
        const expiryDate = new Date(expires)
        const now = new Date()
        
        console.log('⏰ Expiry date:', expiryDate)
        console.log('⏰ Current time:', now)
        console.log('✅ Authenticated:', authenticated && expiryDate > now)
        
        if (authenticated && expiryDate > now) {
          setIsAuthenticated(true)
          console.log('✅ User is authenticated')
        } else {
          console.log('❌ Session expired or invalid')
          localStorage.removeItem('iclone_admin_auth')
        }
      } else {
        console.log('❌ No auth data found')
      }
    } catch (error) {
      console.error('💥 Auth check error:', error)
      localStorage.removeItem('iclone_admin_auth')
    }
    setLoading(false)
  }

  useEffect(() => {
    checkAuth()
  }, [])

  const login = async (username, password) => {
    console.log('🔑 Login attempt:', { username, password: '***' })
    
    if (username === DEFAULT_CREDENTIALS.username && password === DEFAULT_CREDENTIALS.password) {
      console.log('✅ Credentials match!')
      
      const authData = {
        authenticated: true,
        loginTime: new Date().toISOString(),
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
      }
      
      localStorage.setItem('iclone_admin_auth', JSON.stringify(authData))
      setIsAuthenticated(true)
      
      console.log('✅ Login successful, auth data saved')
      return { success: true }
    } else {
      console.log('❌ Credentials do not match')
      console.log('Expected:', DEFAULT_CREDENTIALS)
      console.log('Got:', { username, password: '***' })
      return { success: false, error: 'Անվաճավոր տվյալք կամ անվաճավոր գաղտնաբառ' }
    }
  }

  const logout = () => {
    console.log('🚪 Logging out...')
    setIsAuthenticated(false)
    localStorage.removeItem('iclone_admin_auth')
    router.push('/admin/login')
  }

  if (loading) {
    console.log('⏳ Auth loading...')
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-white text-xl">Բեռնում...</div>
      </div>
    )
  }

  console.log('📊 Auth state:', { isAuthenticated, loading })

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
