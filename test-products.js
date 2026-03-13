// Тестовый скрипт для добавления продуктов
const testProducts = [
    {
        id: '1',
        name: 'iPhone 15 Pro Clone',
        description: 'Высококачественный клон iPhone 15 Pro с оригинальным дизайном',
        price: 299900,
        mrp: 359880,
        category: 'Смартфоны',
        images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'],
        inStock: true,
        stock: 50,
        featured: true,
        storeId: 'default-store',
        store: {
            id: 'default-store',
            name: 'IClone Store',
            username: 'iclone',
            logo: '/placeholder-store-logo.png',
            email: 'store@iclone.com',
            contact: '+37410223344'
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        rating: []
    },
    {
        id: '2',
        name: 'Samsung Galaxy S24 Clone',
        description: 'Премиальный клон Samsung Galaxy S24',
        price: 259900,
        mrp: 311880,
        category: 'Смартфоны',
        images: ['https://images.unsplash.com/photo-1598300030182-194d5f842463?w=400'],
        inStock: true,
        stock: 30,
        featured: true,
        storeId: 'default-store',
        store: {
            id: 'default-store',
            name: 'IClone Store',
            username: 'iclone',
            logo: '/placeholder-store-logo.png',
            email: 'store@iclone.com',
            contact: '+37410223344'
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        rating: []
    },
    {
        id: '3',
        name: 'AirPods Pro Clone',
        description: 'Беспроводные наушники с активным шумоподавлением',
        price: 49900,
        mrp: 59880,
        category: 'Аксессуары',
        images: ['https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400'],
        inStock: true,
        stock: 100,
        featured: false,
        storeId: 'default-store',
        store: {
            id: 'default-store',
            name: 'IClone Store',
            username: 'iclone',
            logo: '/placeholder-store-logo.png',
            email: 'store@iclone.com',
            contact: '+37410223344'
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        rating: []
    }
];

console.log('Тестовые продукты для добавления:', testProducts.length);
console.log('Первый продукт:', JSON.stringify(testProducts[0], null, 2));
