'use client'
import { useState, createContext, useContext, useEffect } from 'react'
import { useRouter } from 'next/navigation'

// Default credentials for production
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
      const authData = localStorage.getItem('iclone_admin_auth')
      if (authData) {
        const { authenticated, expires } = JSON.parse(authData)
        if (authenticated && new Date(expires) > new Date()) {
          setIsAuthenticated(true)
        } else {
          // Session expired
          localStorage.removeItem('iclone_admin_auth')
        }
      }
    } catch (error) {
      console.error('Auth check error:', error)
      localStorage.removeItem('iclone_admin_auth')
    }
    setLoading(false)
  }

  useEffect(() => {
    checkAuth()
  }, [])

  // Redirect to login if not authenticated (moved to useEffect)
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/admin/login')
    }
  }, [isAuthenticated, loading, router])

  const login = async (username, password) => {
    if (String(username) === String(DEFAULT_CREDENTIALS.username) && String(password) === String(DEFAULT_CREDENTIALS.password)) {
      const authData = {
        authenticated: true,
        loginTime: new Date().toISOString(),
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
      }
      
      localStorage.setItem('iclone_admin_auth', JSON.stringify(authData))
      setIsAuthenticated(true)
      return { success: true }
    } else {
      return { success: false, error: 'Սխալ մուտքանուն կամ գաղտնաբառ:' }
    }
  }

  const logout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('iclone_admin_auth')
    router.push('/admin/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-white text-xl">Բեռնում...</div>
      </div>
    )
  }

  // Prevent flickering - return null if not authenticated
  if (!isAuthenticated) {
    return null
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
