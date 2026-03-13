(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/features/cart/cartSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addToCart",
    ()=>addToCart,
    "clearCart",
    ()=>clearCart,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteItemFromCart",
    ()=>deleteItemFromCart,
    "removeFromCart",
    ()=>removeFromCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
// Helper functions for localStorage
const loadFromLocalStorage = ()=>{
    if ("TURBOPACK compile-time truthy", 1) {
        const stored = localStorage.getItem('iclone_cart');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (error) {
                console.error('Error parsing cart localStorage:', error);
                return {
                    total: 0,
                    cartItems: {}
                };
            }
        }
    }
    return {
        total: 0,
        cartItems: {}
    };
};
const saveToLocalStorage = (cart)=>{
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            localStorage.setItem('iclone_cart', JSON.stringify(cart));
            console.log('💾 Saved cart to localStorage:', cart.total, 'items');
        } catch (error) {
            console.error('Error saving cart to localStorage:', error);
        }
    }
};
const cartSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'cart',
    initialState: loadFromLocalStorage(),
    reducers: {
        addToCart: (state, action)=>{
            const { productId } = action.payload;
            if (!productId) return; // Safety check - prevent undefined crashes
            // Ensure cartItems exists
            if (!state.cartItems) state.cartItems = {};
            if (state.cartItems[productId]) {
                state.cartItems[productId]++;
            } else {
                state.cartItems[productId] = 1;
            }
            state.total += 1;
            saveToLocalStorage(state);
        },
        removeFromCart: (state, action)=>{
            const { productId } = action.payload;
            if (!productId || !state.cartItems) return; // Safety check
            if (state.cartItems[productId]) {
                state.cartItems[productId]--;
                if (state.cartItems[productId] === 0) {
                    delete state.cartItems[productId];
                }
            }
            state.total -= 1;
            saveToLocalStorage(state);
        },
        deleteItemFromCart: (state, action)=>{
            const { productId } = action.payload;
            if (!productId || !state.cartItems) return; // Safety check
            state.total -= state.cartItems[productId] ? state.cartItems[productId] : 0;
            delete state.cartItems[productId];
            saveToLocalStorage(state);
        },
        clearCart: (state)=>{
            state.cartItems = {};
            state.total = 0;
            saveToLocalStorage(state);
        }
    }
});
const { addToCart, removeFromCart, clearCart, deleteItemFromCart } = cartSlice.actions;
const __TURBOPACK__default__export__ = cartSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/features/product/productSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addProduct",
    ()=>addProduct,
    "addProductViaAPI",
    ()=>addProductViaAPI,
    "clearProduct",
    ()=>clearProduct,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteProduct",
    ()=>deleteProduct,
    "fetchProducts",
    ()=>fetchProducts,
    "setProduct",
    ()=>setProduct,
    "updateProduct",
    ()=>updateProduct
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
// Helper functions for localStorage
const loadFromLocalStorage = ()=>{
    if ("TURBOPACK compile-time truthy", 1) {
        const stored = localStorage.getItem('iclone_products');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (error) {
                console.error('Error parsing localStorage data:', error);
                return [];
            }
        }
    }
    return [];
};
const saveToLocalStorage = (products)=>{
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            localStorage.setItem('iclone_products', JSON.stringify(products));
            console.log('💾 Saved to localStorage:', products.length, 'products');
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }
};
const addProductViaAPI = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('product/addProductViaAPI', async (productData)=>{
    const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
    });
    if (!response.ok) {
        throw new Error('Failed to add product');
    }
    const data = await response.json();
    return data;
});
const fetchProducts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createAsyncThunk"])('product/fetchProducts', async ()=>{
    const response = await fetch('/api/products');
    const data = await response.json();
    return data;
});
const productSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'product',
    initialState: {
        list: loadFromLocalStorage(),
        loading: false,
        error: null
    },
    reducers: {
        setProduct: (state, action)=>{
            state.list = action.payload;
            saveToLocalStorage(state.list);
        },
        clearProduct: (state)=>{
            state.list = [];
            saveToLocalStorage(state.list);
        },
        addProduct: (state, action)=>{
            state.list.push(action.payload);
            saveToLocalStorage(state.list);
        },
        updateProduct: (state, action)=>{
            const index = state.list.findIndex((p)=>p.id === action.payload.id);
            if (index !== -1) {
                state.list[index] = action.payload;
                saveToLocalStorage(state.list);
            }
        },
        deleteProduct: (state, action)=>{
            state.list = state.list.filter((p)=>p.id !== action.payload);
            saveToLocalStorage(state.list);
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(fetchProducts.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(fetchProducts.fulfilled, (state, action)=>{
            state.loading = false;
            state.list = action.payload;
            saveToLocalStorage(state.list); // Also save when fetched from API
        }).addCase(fetchProducts.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message;
        }).addCase(addProductViaAPI.pending, (state)=>{
            state.loading = true;
            state.error = null;
        }).addCase(addProductViaAPI.fulfilled, (state, action)=>{
            state.loading = false;
            // Add the new product to the list
            state.list.push(action.payload);
            saveToLocalStorage(state.list);
        }).addCase(addProductViaAPI.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.error.message;
        });
    }
});
const { setProduct, clearProduct, addProduct, updateProduct, deleteProduct } = productSlice.actions;
;
const __TURBOPACK__default__export__ = productSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/storage.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Shared localStorage utilities for all data types
// This ensures consistent data management across the app
// Generic localStorage helpers
__turbopack_context__.s([
    "getAddresses",
    ()=>getAddresses,
    "getMessages",
    ()=>getMessages,
    "getOrders",
    ()=>getOrders,
    "loadFromStorage",
    ()=>loadFromStorage,
    "saveAddress",
    ()=>saveAddress,
    "saveMessage",
    ()=>saveMessage,
    "saveOrder",
    ()=>saveOrder,
    "saveToStorage",
    ()=>saveToStorage
]);
const loadFromStorage = (key, defaultValue = null)=>{
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            const stored = localStorage.getItem(key);
            return stored ? JSON.parse(stored) : defaultValue;
        } catch (error) {
            console.error(`Error parsing ${key} from localStorage:`, error);
            return defaultValue;
        }
    }
    return defaultValue;
};
const saveToStorage = (key, data)=>{
    if ("TURBOPACK compile-time truthy", 1) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            console.log(`💾 Saved ${key} to localStorage:`, data);
        } catch (error) {
            console.error(`Error saving ${key} to localStorage:`, error);
        }
    }
};
const getOrders = ()=>loadFromStorage('iclone_orders', []);
const saveOrder = (order)=>{
    const orders = getOrders();
    orders.push({
        ...order,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
    });
    saveToStorage('iclone_orders', orders);
    return orders;
};
const getMessages = ()=>loadFromStorage('iclone_messages', []);
const saveMessage = (message)=>{
    const messages = getMessages();
    messages.push({
        ...message,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
    });
    saveToStorage('iclone_messages', messages);
    return messages;
};
const getAddresses = ()=>loadFromStorage('iclone_addresses', []);
const saveAddress = (address)=>{
    const addresses = getAddresses();
    addresses.push({
        ...address,
        id: Date.now().toString()
    });
    saveToStorage('iclone_addresses', addresses);
    return addresses;
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/features/address/addressSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addAddress",
    ()=>addAddress,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.js [app-client] (ecmascript)");
;
;
const addressSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'address',
    initialState: {
        list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAddresses"])()
    },
    reducers: {
        addAddress: (state, action)=>{
            const newAddress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveAddress"])(action.payload);
            state.list = newAddress;
        }
    }
});
const { addAddress } = addressSlice.actions;
const __TURBOPACK__default__export__ = addressSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/features/rating/ratingSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addRating",
    ()=>addRating,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const ratingSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'rating',
    initialState: {
        ratings: []
    },
    reducers: {
        addRating: (state, action)=>{
            state.ratings.push(action.payload);
        }
    }
});
const { addRating } = ratingSlice.actions;
const __TURBOPACK__default__export__ = ratingSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/features/orders/ordersSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addOrder",
    ()=>addOrder,
    "clearOrders",
    ()=>clearOrders,
    "default",
    ()=>__TURBOPACK__default__export__,
    "setOrders",
    ()=>setOrders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.js [app-client] (ecmascript)");
;
;
const ordersSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'orders',
    initialState: {
        list: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getOrders"])(),
        loading: false,
        error: null
    },
    reducers: {
        addOrder: (state, action)=>{
            const newOrders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveOrder"])(action.payload);
            state.list = newOrders;
        },
        clearOrders: (state)=>{
            state.list = [];
            localStorage.removeItem('iclone_orders');
        },
        setOrders: (state, action)=>{
            state.list = action.payload;
        }
    }
});
const { addOrder, clearOrders, setOrders } = ordersSlice.actions;
const __TURBOPACK__default__export__ = ordersSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/features/messages/messagesSlice.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addMessage",
    ()=>addMessage,
    "clearMessages",
    ()=>clearMessages,
    "default",
    ()=>__TURBOPACK__default__export__,
    "setMessages",
    ()=>setMessages
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
;
const messagesSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: 'messages',
    initialState: {
        list: [],
        loading: false,
        error: null
    },
    reducers: {
        addMessage: (state, action)=>{
            state.list.push(action.payload);
        },
        clearMessages: (state)=>{
            state.list = [];
        },
        setMessages: (state, action)=>{
            state.list = action.payload;
        }
    }
});
const { addMessage, clearMessages, setMessages } = messagesSlice.actions;
const __TURBOPACK__default__export__ = messagesSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/store.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "makeStore",
    ()=>makeStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/features/cart/cartSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$product$2f$productSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/features/product/productSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$address$2f$addressSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/features/address/addressSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$rating$2f$ratingSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/features/rating/ratingSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$orders$2f$ordersSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/features/orders/ordersSlice.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$messages$2f$messagesSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/features/messages/messagesSlice.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
const makeStore = ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
        reducer: {
            cart: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$cart$2f$cartSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
            product: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$product$2f$productSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
            address: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$address$2f$addressSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
            rating: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$rating$2f$ratingSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
            orders: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$orders$2f$ordersSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
            messages: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$features$2f$messages$2f$messagesSlice$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
        }
    });
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/StoreProvider.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StoreProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function StoreProvider({ children }) {
    _s();
    const storeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(undefined);
    if (!storeRef.current) {
        // Create the store instance the first time this renders
        storeRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStore"])();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"], {
        store: storeRef.current,
        children: children
    }, void 0, false, {
        fileName: "[project]/app/StoreProvider.js",
        lineNumber: 13,
        columnNumber: 10
    }, this);
}
_s(StoreProvider, "EtiU7pDwGhTDZwMnrKEqZbxjqXE=");
_c = StoreProvider;
var _c;
__turbopack_context__.k.register(_c, "StoreProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_85e3ab4b._.js.map