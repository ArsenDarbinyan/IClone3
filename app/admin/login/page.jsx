'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

// Default credentials for production
const DEFAULT_CREDENTIALS = {
  username: 'iclone547894441',
  password: 'Ad789iclone77880**na54//'
}

export default function AdminLogin() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  // Check if already authenticated
  useEffect(() => {
    const authData = localStorage.getItem('iclone_admin_auth')
    if (authData) {
      try {
        const { expires } = JSON.parse(authData)
        if (new Date(expires) > new Date()) {
          router.push('/admin')
        }
      } catch (error) {
        console.error('Auth check error:', error)
      }
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // Validate credentials
    if (String(username) === String(DEFAULT_CREDENTIALS.username) && String(password) === String(DEFAULT_CREDENTIALS.password)) {
      // Set authentication cookie/session
      const authData = {
        authenticated: true,
        loginTime: new Date().toISOString(),
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
      }
      
      localStorage.setItem('iclone_admin_auth', JSON.stringify(authData))
      
      // Redirect to admin dashboard
      setTimeout(() => {
        router.push('/admin')
      }, 500)
    } else {
      setError('Սխալ մուտքանուն կամ գաղտնաբառ:')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Ադմինիստրատիվ Մուտք</h1>
          <p className="text-slate-600">Մուտքեք ձեր հաշվի մեջ</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Մածանուն</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="Մուտքեք մածանուն"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Գաղտնաբառ</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="Գաղտնաբառ"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Մուտքեք...' : 'Մուտքել'}
          </button>
        </form>
      </div>
    </div>
  )
}
