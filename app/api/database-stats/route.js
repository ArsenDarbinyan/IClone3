import { NextResponse } from 'next/server'
import database from '@/lib/database'

export async function GET() {
  try {
    const stats = database.getStats()
    const products = database.getProducts()
    
    return NextResponse.json({
      ...stats,
      products: products.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category,
        price: p.price,
        featured: p.featured,
        inStock: p.inStock,
        stock: p.stock,
        createdAt: p.createdAt
      }))
    })
  } catch (error) {
    console.error('Error getting database stats:', error)
    return NextResponse.json(
      { error: 'Failed to get database stats' },
      { status: 500 }
    )
  }
}
