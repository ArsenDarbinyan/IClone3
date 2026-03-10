'use client'

export default function DirectAdmin() {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Прямой доступ в админку</h1>
        
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Добро пожаловать!</h2>
          <p className="text-gray-600 mb-4">
            Это страница прямого доступа без аутентификации для тестирования.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a 
              href="/admin/products"
              className="block p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <h3 className="font-semibold text-blue-600">📦 Управление продуктами</h3>
              <p className="text-sm text-gray-600">Добавлять, редактировать и удалять продукты</p>
            </a>
            
            <a 
              href="/admin/orders"
              className="block p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
            >
              <h3 className="font-semibold text-green-600">📋 Заказы</h3>
              <p className="text-sm text-gray-600">Просмотр и управление заказами</p>
            </a>
            
            <a 
              href="/admin/messages"
              className="block p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
            >
              <h3 className="font-semibold text-purple-600">💬 Сообщения</h3>
              <p className="text-sm text-gray-600">Просмотр сообщений клиентов</p>
            </a>
            
            <a 
              href="/"
              className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <h3 className="font-semibold text-gray-600">🏠 На сайт</h3>
              <p className="text-sm text-gray-600">Вернуться на главную страницу</p>
            </a>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Тестирование функций</h2>
          <p className="text-gray-600 mb-4">
            Если эта страница работает, значит проблема именно в аутентификации.
          </p>
          
          <div className="space-y-2">
            <button 
              onClick={() => {
                alert('Тест: JavaScript работает!')
              }}
              className="block w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
            >
              🧪 Проверить JavaScript
            </button>
            
            <button 
              onClick={() => {
                console.log('localStorage:', localStorage.getItem('iclone_admin_auth'))
                alert('Проверьте консоль (F12)')
              }}
              className="block w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100"
            >
              📦 Проверить localStorage
            </button>
            
            <button 
              onClick={() => {
                localStorage.clear()
                alert('localStorage очищен!')
              }}
              className="block w-full text-left p-3 bg-red-50 rounded-lg hover:bg-red-100"
            >
              🧹 Очистить localStorage
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
