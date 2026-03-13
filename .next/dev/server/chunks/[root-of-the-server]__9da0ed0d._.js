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
"[project]/lib/sharedProducts.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addProduct",
    ()=>addProduct,
    "deleteProduct",
    ()=>deleteProduct,
    "findProduct",
    ()=>findProduct,
    "getProducts",
    ()=>getProducts,
    "setProducts",
    ()=>setProducts,
    "updateProduct",
    ()=>updateProduct
]);
// Shared localStorage storage for products
// This ensures both /api/products and /api/products/[id] use the same data
// Helper functions for localStorage
const loadProducts = ()=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return [];
};
const saveProducts = (products)=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
};
// Initialize products from localStorage (only on client side)
let products = [];
// Initialize on client side
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
// Helper function to migrate single image to images array and add store info
const migrateImageToImages = (product)=>{
    if (product.image && !product.images) {
        return {
            ...product,
            images: [
                product.image
            ],
            image: undefined // Remove old single image field
        };
    }
    if (!product.images) {
        return {
            ...product,
            images: [
                '/placeholder-product.jpg'
            ] // Default placeholder
        };
    }
    // Add store object if missing
    if (!product.store) {
        return {
            ...product,
            store: {
                id: product.storeId || 'default-store',
                name: 'Default Store',
                username: 'default',
                logo: '/placeholder-store-logo.png',
                email: 'store@example.com',
                contact: '+1234567890'
            }
        };
    }
    return product;
};
const getProducts = ()=>{
    // Always reload from localStorage to get latest data
    const currentProducts = loadProducts();
    console.log('📦 Getting products from localStorage:', currentProducts.length);
    return currentProducts.map(migrateImageToImages);
};
const setProducts = (newProducts)=>{
    const migratedProducts = newProducts.map(migrateImageToImages);
    saveProducts(migratedProducts);
    // Also update the in-memory variable if on client side
    if (("TURBOPACK compile-time value", "undefined") !== 'undefined') {
        products = migratedProducts;
    }
};
const addProduct = (product)=>{
    console.log('📥 Adding product to localStorage:', product);
    // Ensure images array exists
    if (product.image && !product.images) {
        product.images = [
            product.image
        ];
        delete product.image;
    }
    if (!product.images || product.images.length === 0) {
        product.images = [
            '/placeholder-product.jpg'
        ];
    }
    // Get current products and add new one
    const currentProducts = loadProducts();
    currentProducts.push(product);
    saveProducts(currentProducts);
    // Update in-memory variable if on client side
    if (("TURBOPACK compile-time value", "undefined") !== 'undefined') {
        products = currentProducts;
    }
    console.log('✅ Product added. Total products:', currentProducts.length);
    return product;
};
const updateProduct = (id, updates)=>{
    const currentProducts = loadProducts();
    const index = currentProducts.findIndex((p)=>p.id === id);
    if (index !== -1) {
        // Handle image migration in updates
        if (updates.image && !updates.images) {
            updates.images = [
                updates.image
            ];
            delete updates.image;
        }
        currentProducts[index] = {
            ...currentProducts[index],
            ...updates
        };
        saveProducts(currentProducts);
        // Update in-memory variable if on client side
        if (("TURBOPACK compile-time value", "undefined") !== 'undefined') {
            products = currentProducts;
        }
        return currentProducts[index];
    }
    return null;
};
const deleteProduct = (id)=>{
    const currentProducts = loadProducts();
    const index = currentProducts.findIndex((p)=>p.id === id);
    if (index !== -1) {
        const deleted = currentProducts.splice(index, 1);
        saveProducts(currentProducts);
        // Update in-memory variable if on client side
        if (("TURBOPACK compile-time value", "undefined") !== 'undefined') {
            products = currentProducts;
        }
        console.log('🗑️ Product deleted:', id, 'Remaining:', currentProducts.length);
        return deleted[0];
    }
    return null;
};
const findProduct = (id)=>{
    const allProducts = loadProducts();
    const product = allProducts.find((p)=>p.id === id);
    console.log('🔍 Finding product:', id, product ? 'Found' : 'Not found');
    return product ? migrateImageToImages(product) : null;
};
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sharedProducts$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/sharedProducts.js [app-route] (ecmascript)");
;
;
async function GET() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sharedProducts$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getProducts"])());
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
        // Create new product with ID and timestamp
        const newProduct = {
            id: Date.now().toString(),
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
                name: 'Default Store',
                username: 'default',
                logo: '/placeholder-store-logo.png',
                email: 'store@example.com',
                contact: '+1234567890'
            },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            rating: []
        };
        console.log('📦 New product created:', newProduct);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sharedProducts$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addProduct"])(newProduct);
        console.log('✅ Product added to storage');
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
        const updatedProduct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sharedProducts$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["updateProduct"])(id, updateData);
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
        const deletedProduct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sharedProducts$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["deleteProduct"])(id);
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

//# sourceMappingURL=%5Broot-of-the-server%5D__9da0ed0d._.js.map