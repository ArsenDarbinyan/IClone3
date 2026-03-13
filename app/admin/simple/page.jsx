'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SimpleAdmin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check authentication
    const authData = localStorage.getItem('iclone_admin_auth')
    if (authData) {
      try {
        const { authenticated, expires } = JSON.parse(authData)
        if (authenticated && new Date(expires) > new Date()) {
          setIsAuthenticated(true)
        } else {
          router.push('/admin/login-simple')
        }
      } catch (error) {
        router.push('/admin/login-simple')
      }
    } else {
      router.push('/admin/login-simple')
    }
    setLoading(false)
  }, [router])

  const logout = () => {
    localStorage.removeItem('iclone_admin_auth')
    router.push('/admin/login-simple')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-xl">Загрузка...</div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4">Требуется авторизация</p>
          <button 
            onClick={() => router.push('/admin/login-simple')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Войти
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Простая Админ Панель</h1>
          <button 
            onClick={logout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg"
          >
            Выйти
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Добро пожаловать!</h2>
          <p className="text-gray-600 mb-4">
            Вы успешно вошли в админ панель. Здесь вы можете управлять продуктами.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a 
              href="/admin/products"
              className="block p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <h3 className="font-semibold text-blue-600">Управление продуктами</h3>
              <p className="text-sm text-gray-600">Добавлять, редактировать и удалять продукты</p>
            </a>
            
            <a 
              href="/admin/orders"
              className="block p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
            >
              <h3 className="font-semibold text-green-600">Заказы</h3>
              <p className="text-sm text-gray-600">Просмотр и управление заказами</p>
            </a>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Быстрые действия</h2>
          <div className="space-y-2">
            <button 
              onClick={() => window.location.href = '/admin/products'}
              className="block w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
            >
              📦 Перейти к продуктам
            </button>
            <button 
              onClick={() => window.location.href = '/'}
              className="block w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
            >
              🏠 Перейти на сайт
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
