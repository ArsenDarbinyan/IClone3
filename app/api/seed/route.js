import { NextResponse } from 'next/server'
import database from '@/lib/database'

// Seed initial products
export async function POST() {
  try {
    const existingProducts = database.getProducts()
    
    // Only seed if no products exist
    if (existingProducts.length === 0) {
      const seedProducts = [
        {
          name: 'iPhone 15 Pro Max Clone',
          category: 'Սմարթֆոններ',
          price: 349900,
          description: 'Բարձրորակ կրկնօրինակ iPhone 15 Pro Max նույն դիզայնով և ֆունկցիոնալությամբ',
          stock: 25,
          inStock: true,
          featured: true,
          images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400']
        },
        {
          name: 'Samsung Galaxy S24 Ultra Clone',
          category: 'Սմարթֆոններ',
          price: 319900,
          description: 'Պրեմիում կրկնօրինակ Samsung Galaxy S24 Ultra',
          stock: 20,
          inStock: true,
          featured: true,
          images: ['https://images.unsplash.com/photo-1598300030182-194d5f842463?w=400']
        },
        {
          name: 'AirPods Pro Clone',
          category: 'Աուդիո սարքեր',
          price: 49900,
          description: 'Անլար ականջակալներ ակտիվ աղմուկի ճնշմամբ',
          stock: 100,
          inStock: true,
          featured: false,
          images: ['https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400']
        },
        {
          name: 'Apple Watch Series 9 Clone',
          category: 'Ժամացույցներ',
          price: 89900,
          description: 'Խելացի ժամացույց առողջության հետևման համակարգով',
          stock: 40,
          inStock: true,
          featured: false,
          images: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400']
        },
        {
          name: 'iPad Pro 12.9" Clone',
          category: 'Պլանշետներ',
          price: 199900,
          description: 'Պրոֆեսիոնալ պլանշետ M2 պրոցեսորով',
          stock: 15,
          inStock: true,
          featured: true,
          images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400']
        },
        {
          name: 'MacBook Air M2 Clone',
          category: 'Նոթբուքեր',
          price: 299900,
          description: 'Հանգիստ նոթբուք M2 չիպով',
          stock: 10,
          inStock: true,
          featured: true,
          images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400']
        }
      ]
      
      // Add all seed products to database
      const addedProducts = []
      for (const productData of seedProducts) {
        const product = database.addProduct(productData)
        addedProducts.push(product)
      }
      
      console.log('🌱 Seeded', addedProducts.length, 'products to database')
      
      return NextResponse.json({ 
        message: 'Products seeded successfully', 
        count: addedProducts.length 
      })
    } else {
      return NextResponse.json({ 
        message: 'Products already exist', 
        count: existingProducts.length 
      })
    }
  } catch (error) {
    console.error('Error seeding products:', error)
    return NextResponse.json(
      { error: 'Failed to seed products' },
      { status: 500 }
    )
  }
}
