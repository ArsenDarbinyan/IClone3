'use client'
import { usePathname } from 'next/navigation'

export default function AdminLayout({ children }) {
    const pathname = usePathname()

    // Для страницы входа не используем дополнительную обертку
    if (pathname === '/admin/login') {
        return children
    }

    return (
        <div className="min-h-screen bg-slate-50">
            {children}
        </div>
    )
}
