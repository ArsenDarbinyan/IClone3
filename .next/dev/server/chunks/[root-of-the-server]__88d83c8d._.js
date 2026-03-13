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
"[project]/lib/storage.js [app-route] (ecmascript)", ((__turbopack_context__) => {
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
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return defaultValue;
};
const saveToStorage = (key, data)=>{
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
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
}),
"[project]/lib/telegramService.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatContactNotification",
    ()=>formatContactNotification,
    "formatOrderNotification",
    ()=>formatOrderNotification,
    "notifyContactMessage",
    ()=>notifyContactMessage,
    "notifyOrderPlaced",
    ()=>notifyOrderPlaced,
    "sendTelegramNotification",
    ()=>sendTelegramNotification
]);
// Telegram Bot Service for IClone EVN Notifications
// This service handles sending order and contact notifications to Telegram
const TELEGRAM_BOT_TOKEN = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN || '';
const TELEGRAM_CHAT_ID = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID || '';
const sendTelegramNotification = async (message)=>{
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
        console.log('📱 Telegram credentials not configured');
        return {
            success: false,
            error: 'Telegram credentials not configured'
        };
    }
    try {
        const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: TELEGRAM_CHAT_ID,
                text: message,
                parse_mode: 'HTML'
            })
        });
        const data = await response.json();
        if (response.ok) {
            console.log('✅ Telegram notification sent successfully');
            return {
                success: true,
                data
            };
        } else {
            console.error('❌ Telegram notification failed:', data);
            return {
                success: false,
                error: data.description || 'Failed to send message'
            };
        }
    } catch (error) {
        console.error('💥 Telegram notification error:', error);
        return {
            success: false,
            error: error.message
        };
    }
};
const formatOrderNotification = (order)=>{
    const itemsList = order.items?.map((item)=>`• ${item.name} - ${item.price.toLocaleString()} ֏ × ${item.quantity}`).join('\n') || '';
    return `
📦 <b>NEW ORDER!</b>

👤 <b>Customer:</b>
${order.address?.name || 'N/A'}
📞 ${order.address?.phone || 'N/A'}

🛒 <b>Items:</b>
${itemsList}

💰 <b>Total:</b> ${order.total.toLocaleString()} ֏

📍 <b>Delivery Address:</b>
${order.address?.street || 'N/A'}
${order.address?.city || 'N/A'}

📅 <b>Order Time:</b>
${new Date(order.createdAt).toLocaleString('hy-AM')}

🔗 <b>Order ID:</b> #${order.id}
  `.trim();
};
const formatContactNotification = (message)=>{
    return `
💬 <b>NEW CONTACT INQUIRY!</b>

👤 <b>From:</b> ${message.name || 'N/A'}
📧 <b>Email:</b> ${message.email || 'N/A'}
📞 <b>Phone:</b> ${message.phone || 'N/A'}

📝 <b>Subject:</b> ${message.subject || 'No Subject'}

💭 <b>Message:</b>
${message.message || 'No message'}

📅 <b>Time:</b> ${new Date(message.createdAt).toLocaleString('hy-AM')}
  `.trim();
};
const notifyOrderPlaced = async (order)=>{
    const message = formatOrderNotification(order);
    return await sendTelegramNotification(message);
};
const notifyContactMessage = async (contactMessage)=>{
    const formattedMessage = formatContactNotification(contactMessage);
    return await sendTelegramNotification(formattedMessage);
};
}),
"[project]/app/api/contact/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/storage.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$telegramService$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/telegramService.js [app-route] (ecmascript)");
;
;
;
async function GET() {
    // Get messages from localStorage
    const messages = [];
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(messages);
}
async function POST(request) {
    try {
        const body = await request.json();
        const { name, email, phone, subject, message } = body;
        // Validation
        if (!name || !email || !message) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Name, email, and message are required'
            }, {
                status: 400
            });
        }
        // Create new message with timestamp
        const newMessage = {
            id: Date.now().toString(),
            name,
            email,
            phone: phone || '',
            subject: subject || 'Ընդհանուր հարցում',
            message,
            createdAt: new Date().toISOString(),
            status: 'unread',
            priority: 'medium'
        };
        // Save to localStorage
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$storage$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["saveMessage"])(newMessage);
        // Send Telegram notification
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$telegramService$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["notifyContactMessage"])(newMessage);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: 'Message sent successfully'
        }, {
            status: 201
        });
    } catch (error) {
        console.error('Contact form error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to send message'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__88d83c8d._.js.map