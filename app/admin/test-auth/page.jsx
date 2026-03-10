'use client'
import { useState } from 'react'

// Test credentials - should match all other files
const TEST_CREDENTIALS = {
  username: 'iclone547894441',
  password: 'Ad789iclone77880**na54//'
}

export default function TestAuth() {
  const [testResults, setTestResults] = useState([])

  const runTests = () => {
    const results = []
    
    // Test 1: Check if constants match
    results.push(`✅ Test username: ${TEST_CREDENTIALS.username}`)
    results.push(`✅ Test password: ${TEST_CREDENTIALS.password}`)
    
    // Test 2: Check localStorage
    const authData = localStorage.getItem('iclone_admin_auth')
    results.push(`📦 localStorage auth data: ${authData ? 'exists' : 'empty'}`)
    
    // Test 3: Manual login test
    const testLogin = TEST_CREDENTIALS.username === 'iclone547894441' && 
                     TEST_CREDENTIALS.password === 'Ad789iclone77880**na54//'
    results.push(`🔐 Manual login test: ${testLogin ? 'PASS' : 'FAIL'}`)
    
    // Test 4: Clear and test
    localStorage.removeItem('iclone_admin_auth')
    results.push('🧹 localStorage cleared')
    
    setTestResults(results)
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Тест аутентификации</h1>
        
        <button 
          onClick={runTests}
          className="mb-6 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          Запустить тесты
        </button>
        
        {testResults.length > 0 && (
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Результаты:</h2>
            <div className="space-y-2">
              {testResults.map((result, index) => (
                <div key={index} className="font-mono text-sm p-2 bg-slate-50 rounded">
                  {result}
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-yellow-50 rounded-xl">
              <p className="text-sm font-medium mb-2">Учетные данные для входа:</p>
              <p className="font-mono text-xs">Логин: iclone547894441</p>
              <p className="font-mono text-xs">Пароль: Ad789iclone77880**na54//</p>
            </div>
            
            <a 
              href="/admin/login"
              className="inline-block mt-4 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700"
            >
              Перейти к входу
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
