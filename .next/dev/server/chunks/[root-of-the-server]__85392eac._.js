module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/database.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// Простая база данных в памяти для хранения продуктов
// В реальном приложении здесь должна быть настоящая база данных (MongoDB, PostgreSQL, etc.)
class InMemoryDatabase {
    constructor(){
        this.products = [];
        this.loadInitialData();
    }
    loadInitialData() {
        // Загружаем начальные данные если база пуста
        if (this.products.length === 0) {
            this.products = [
                {
                    id: '1',
                    name: 'iPhone 15 Pro Max Clone',
                    category: 'Սմարթֆոններ',
                    price: 349900,
                    mrp: 419880,
                    images: [
                        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'
                    ],
                    description: 'Բարձրորակ կրկնօրինակ iPhone 15 Pro Max նույն դիզայնով և ֆունկցիոնալությամբ',
                    stock: 25,
                    inStock: true,
                    featured: true,
                    storeId: 'default-store',
                    store: {
                        id: 'default-store',
                        name: 'IClone EVN Store',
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
                    name: 'Samsung Galaxy S24 Ultra Clone',
                    category: 'Սմարթֆոններ',
                    price: 319900,
                    mrp: 383880,
                    images: [
                        'https://images.unsplash.com/photo-1598300030182-194d5f842463?w=400'
                    ],
                    description: 'Պրեմիում կրկնօրինակ Samsung Galaxy S24 Ultra',
                    stock: 20,
                    inStock: true,
                    featured: true,
                    storeId: 'default-store',
                    store: {
                        id: 'default-store',
                        name: 'IClone EVN Store',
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
                    category: 'Աուդիո սարքեր',
                    price: 49900,
                    mrp: 59880,
                    images: [
                        'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400'
                    ],
                    description: 'Անլար ականջակալներ ակտիվ աղմուկի ճնշմամբ',
                    stock: 100,
                    inStock: true,
                    featured: false,
                    storeId: 'default-store',
                    store: {
                        id: 'default-store',
                        name: 'IClone EVN Store',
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
            console.log('🌱 Loaded initial products:', this.products.length);
        }
    }
    // Получить все продукты
    getProducts() {
        console.log('📦 Getting products from database:', this.products.length);
        return [
            ...this.products
        ];
    }
    // Добавить продукт
    addProduct(productData) {
        const newProduct = {
            ...productData,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        this.products.push(newProduct);
        console.log('✅ Product added to database. Total:', this.products.length);
        return newProduct;
    }
    // Обновить продукт
    updateProduct(id, updates) {
        const index = this.products.findIndex((p)=>p.id === id);
        if (index !== -1) {
            this.products[index] = {
                ...this.products[index],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            console.log('✅ Product updated in database:', id);
            return this.products[index];
        }
        return null;
    }
    // Удалить продукт
    deleteProduct(id) {
        const index = this.products.findIndex((p)=>p.id === id);
        if (index !== -1) {
            const deleted = this.products.splice(index, 1);
            console.log('🗑️ Product deleted from database:', id, 'Remaining:', this.products.length);
            return deleted[0];
        }
        return null;
    }
    // Найти продукт по ID
    findProduct(id) {
        const product = this.products.find((p)=>p.id === id);
        console.log('🔍 Finding product in database:', id, product ? 'Found' : 'Not found');
        return product;
    }
    // Очистить все продукты
    clearProducts() {
        this.products = [];
        console.log('🧹 Database cleared');
    }
    // Получить статистику
    getStats() {
        return {
            totalProducts: this.products.length,
            featuredProducts: this.products.filter((p)=>p.featured).length,
            inStockProducts: this.products.filter((p)=>p.inStock).length,
            categories: [
                ...new Set(this.products.map((p)=>p.category))
            ]
        };
    }
}
// Создаем единственный экземпляр базы данных
const database = new InMemoryDatabase();
const __TURBOPACK__default__export__ = database;
}),
"[project]/app/api/products/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$database$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/database.js [app-route] (ecmascript)");
;
;
async function GET() {
    try {
        const products = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$database$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].getProducts();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch products'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        console.log('🚀 API POST received:', body);
        // Validate required fields
        if (!body.name || !body.price || !body.category) {
            console.log('❌ API Validation failed:', {
                name: !!body.name,
                price: !!body.price,
                category: !!body.category
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Name, price, and category are required'
            }, {
                status: 400
            });
        }
        // Ensure images is an array
        let images = body.images || [];
        if (typeof images === 'string') {
            images = [
                images
            ];
        }
        if (images.length === 0) {
            images = [
                '/placeholder-product.jpg'
            ];
        }
        // Create new product with database
        const newProduct = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$database$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].addProduct({
            name: body.name,
            description: body.description || '',
            price: parseFloat(body.price),
            mrp: parseFloat(body.price) * 1.2,
            category: body.category,
            images: images,
            inStock: body.inStock !== false,
            stock: body.stock || 0,
            featured: body.featured || false,
            storeId: 'default-store',
            store: {
                id: 'default-store',
                name: 'IClone EVN Store',
                username: 'iclone',
                logo: '/placeholder-store-logo.png',
                email: 'store@iclone.com',
                contact: '+37410223344'
            },
            rating: []
        });
        console.log('📦 New product created in database:', newProduct);
        console.log('✅ Product saved to database');
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(newProduct, {
            status: 201
        });
    } catch (error) {
        console.error('💥 API POST Error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Invalid request data'
        }, {
            status: 400
        });
    }
}
async function PUT(request) {
    try {
        const { id, ...updateData } = await request.json();
        const updatedProduct = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$database$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].updateProduct(id, updateData);
        if (!updatedProduct) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Product not found'
            }, {
                status: 404
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(updatedProduct);
    } catch (error) {
        console.error('Error updating product:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to update product'
        }, {
            status: 500
        });
    }
}
async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        if (!id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Product ID is required'
            }, {
                status: 400
            });
        }
        const deletedProduct = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$database$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].deleteProduct(id);
        if (!deletedProduct) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Product not found'
            }, {
                status: 404
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting product:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to delete product'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__85392eac._.js.map