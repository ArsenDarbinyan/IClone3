'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminReset() {
  const router = useRouter()

  useEffect(() => {
    // Clear all admin authentication data
    localStorage.removeItem('iclone_admin_auth')
    
    // Also clear any products data if needed
    // localStorage.removeItem('iclone_products')
    
    console.log('✅ Admin authentication data cleared')
    
    // Redirect to login page after 2 seconds
    setTimeout(() => {
      router.push('/admin/login')
    }, 2000)
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-6">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <h1 className="text-2xl font-bold text-white mb-2">Очистка данных...</h1>
        <p className="text-slate-400">Автоматический переход на страницу входа через 2 секунды</p>
      </div>
    </div>
  )
}
