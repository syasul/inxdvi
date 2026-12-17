import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Minus,
    Trash2,
    Receipt,
    Send,
    Bot,
    User,
    ShoppingCart,
    BarChart3,
    MessageSquare,
    RotateCcw,
    CheckCircle2,
} from 'lucide-react';

const SAMPLE_PRODUCTS = [
    { id: 1, name: 'Kopi Susu Aren', category: 'Minuman', price: 22000 },
    { id: 2, name: 'Matcha Latte', category: 'Minuman', price: 28000 },
    { id: 3, name: 'Americano Dingin', category: 'Minuman', price: 18000 },
    { id: 4, name: 'Roti Bakar Keju', category: 'Makanan', price: 25000 },
    { id: 5, name: 'Croissant Cokelat', category: 'Makanan', price: 24000 },
    { id: 6, name: 'Paket Hemat Pagi', category: 'Bundling', price: 39000 },
];

const SAMPLE_ORDERS_DASHBOARD = [
    { id: 'ORD-101', channel: 'Kasir Toko', items: '2x Kopi Susu Aren, 1x Roti Bakar', total: 69000, status: 'Selesai' },
    { id: 'ORD-102', channel: 'Order WhatsApp', items: '3x Paket Hemat Pagi', total: 117000, status: 'Diproses' },
    { id: 'ORD-103', channel: 'Kasir Toko', items: '1x Matcha Latte, 1x Croissant', total: 52000, status: 'Selesai' },
];

export default function InteractiveSimulator() {
    const [activeTab, setActiveTab] = useState('pos');

    // POS State
    const [cart, setCart] = useState([
        { id: 1, name: 'Kopi Susu Aren', price: 22000, qty: 1 },
    ]);
    const [receipt, setReceipt] = useState(null);
    const [cartBounceKey, setCartBounceKey] = useState(0);

    // WhatsApp Chat State
    const [chatInput, setChatInput] = useState('');
    const [chatMessages, setChatMessages] = useState([
        {
            sender: 'ai',
            text: 'Halo! Ini simulasi balas order otomatis (data contoh). Coba ketik "pesan kopi" atau klik tombol cepat di bawah.',
        },
    ]);

    // Dashboard filter state
    const [channelFilter, setChannelFilter] = useState('Semua');

    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

    const addToCart = (product) => {
        setReceipt(null);
        setCartBounceKey((k) => k + 1);
        setCart((prev) => {
            const existing = prev.find((i) => i.id === product.id);
            if (existing) {
                return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
            }
            return [...prev, { ...product, qty: 1 }];
        });
    };

    const updateQty = (id, delta) => {
        setCart((prev) =>
            prev
                .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
                .filter((i) => i.qty > 0)
        );
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((i) => i.id !== id));
    };

    const handlePay = () => {
        if (cart.length === 0) return;
        setReceipt({
            number: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
            time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            items: [...cart],
            total: totalAmount,
        });
        setCart([]);
    };

    const sendChat = (textToSend) => {
        const text = (textToSend ?? chatInput).trim();
        if (!text) return;
        if (textToSend === undefined) setChatInput('');

        const lower = text.toLowerCase();
        let reply =
            'Pesanan contoh Anda sudah dicatat sistem. Di versi asli, order langsung masuk ke rekap kasir & notifikasi admin.';
        if (lower.includes('kopi') || lower.includes('pesan') || lower.includes('menu')) {
            reply =
                'Siap! Menu contoh tersedia: Kopi Susu Aren (Rp 22.000) & Paket Hemat Pagi (Rp 39.000). Mau dikirimkan link order?';
        } else if (lower.includes('kasir') || lower.includes('stok')) {
            reply =
                'Setiap order yang dikonfirmasi otomatis memotong stok dan masuk ke laporan harian owner.';
        }

        setChatMessages((prev) => [
            ...prev,
            { sender: 'user', text },
            { sender: 'ai', text: reply },
        ]);
    };

    const filteredDashboardOrders =
        channelFilter === 'Semua'
            ? SAMPLE_ORDERS_DASHBOARD
            : SAMPLE_ORDERS_DASHBOARD.filter((o) => o.channel === channelFilter);

    return (
        <div className="bg-white text-slate-900 border-2 border-slate-900 rounded-2xl shadow-[8px_8px_0px_0px_rgba(37,99,235,1)] overflow-hidden">
            {/* Simulator Header Tabs */}
            <div className="px-4 sm:px-6 py-4 bg-[#FAF6EE] border-b-2 border-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full bg-blue-600 border border-slate-900"></span>
                    <span className="text-base font-bold text-slate-900">
                        Simulator Demo (Data Contoh)
                    </span>
                </div>

                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tab Simulator Demo">
                    {[
                        { id: 'pos', label: 'Kasir POS', icon: ShoppingCart },
                        { id: 'whatsapp', label: 'Balas Order WA', icon: MessageSquare },
                        { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                    ].map((tab) => {
                        const IconComp = tab.icon;
                        const active = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-4 py-2 rounded-full text-sm font-bold border-2 border-slate-900 flex items-center gap-2 cursor-pointer transition-all ${
                                    active
                                        ? 'bg-blue-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                                        : 'bg-white text-slate-900 hover:bg-slate-50'
                                }`}
                            >
                                <IconComp size={15} />
                                <span>{tab.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Simulator Body */}
            <div className="p-5 sm:p-8">
                <AnimatePresence mode="wait">
                    {activeTab === 'pos' && (
                        <motion.div
                            key="pos"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.22 }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                        >
                            {/* Left: Product Grid */}
                            <div className="lg:col-span-7 space-y-4">
                                <p className="text-base font-bold text-slate-900">
                                    1. Klik produk contoh untuk masuk ke keranjang:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                                    {SAMPLE_PRODUCTS.map((product) => (
                                        <motion.button
                                            key={product.id}
                                            type="button"
                                            whileTap={{ scale: 0.96 }}
                                            whileHover={{ y: -2 }}
                                            onClick={() => addToCart(product)}
                                            className="p-4 bg-[#FDFBF7] hover:bg-blue-50 border-2 border-slate-900 rounded-xl text-left shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] cursor-pointer flex flex-col justify-between space-y-3"
                                        >
                                            <div>
                                                <span className="text-xs font-bold uppercase text-blue-600 block">
                                                    {product.category}
                                                </span>
                                                <span className="text-base font-bold text-slate-900 block mt-0.5">
                                                    {product.name}
                                                </span>
                                            </div>
                                            <div className="flex items-center justify-between pt-2 border-t border-slate-900/10">
                                                <span className="text-sm font-bold text-slate-800">
                                                    Rp {product.price.toLocaleString('id-ID')}
                                                </span>
                                                <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center">
                                                    <Plus size={15} />
                                                </span>
                                            </div>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            {/* Right: Animated Cart & Receipt */}
                            <div className="lg:col-span-5 bg-[#FAF6EE] border-2 border-slate-900 rounded-xl p-5 space-y-4">
                                <div className="flex items-center justify-between border-b-2 border-slate-900/15 pb-3">
                                    <span className="text-base font-bold text-slate-900">
                                        2. Keranjang Transaksi
                                    </span>
                                    <motion.span
                                        key={cartBounceKey}
                                        initial={{ scale: 1.25 }}
                                        animate={{ scale: 1 }}
                                        transition={{ duration: 0.2 }}
                                        className="px-3 py-0.5 rounded-full bg-blue-600 text-white text-sm font-bold"
                                    >
                                        {totalQty} item
                                    </motion.span>
                                </div>

                                <AnimatePresence initial={false}>
                                    {cart.length > 0 && (
                                        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                                            {cart.map((item) => (
                                                <motion.div
                                                    key={item.id}
                                                    initial={{ opacity: 0, x: 16 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -16 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="bg-white border border-slate-900 rounded-lg p-3 flex items-center justify-between gap-2"
                                                >
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-bold text-slate-900 truncate">
                                                            {item.name}
                                                        </p>
                                                        <p className="text-sm text-slate-600">
                                                            Rp {(item.price * item.qty).toLocaleString('id-ID')}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-1.5 shrink-0">
                                                        <button
                                                            type="button"
                                                            onClick={() => updateQty(item.id, -1)}
                                                            aria-label={`Kurangi ${item.name}`}
                                                            className="w-7 h-7 border border-slate-900 rounded flex items-center justify-center bg-[#FDFBF7] cursor-pointer"
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="w-6 text-center text-sm font-bold">
                                                            {item.qty}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => updateQty(item.id, 1)}
                                                            aria-label={`Tambah ${item.name}`}
                                                            className="w-7 h-7 border border-slate-900 rounded flex items-center justify-center bg-[#FDFBF7] cursor-pointer"
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeFromCart(item.id)}
                                                            aria-label={`Hapus ${item.name}`}
                                                            className="w-7 h-7 text-rose-600 flex items-center justify-center cursor-pointer"
                                                        >
                                                            <Trash2 size={15} />
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    )}
                                </AnimatePresence>

                                {cart.length > 0 && (
                                    <div className="pt-3 border-t-2 border-slate-900/15 space-y-3">
                                        <div className="flex items-center justify-between text-lg font-bold text-slate-900">
                                            <span>Total</span>
                                            <span>Rp {totalAmount.toLocaleString('id-ID')}</span>
                                        </div>
                                        <motion.button
                                            type="button"
                                            whileTap={{ scale: 0.98 }}
                                            onClick={handlePay}
                                            className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center gap-2 cursor-pointer"
                                        >
                                            <Receipt size={18} />
                                            <span>Bayar &amp; Cetak Struk</span>
                                        </motion.button>
                                    </div>
                                )}

                                {cart.length === 0 && !receipt && (
                                    <p className="text-base text-slate-600 py-6 text-center">
                                        Keranjang kosong. Klik produk di sebelah kiri untuk mencoba.
                                    </p>
                                )}

                                {/* Animated Receipt */}
                                <AnimatePresence>
                                    {receipt && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 14, scale: 0.97 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="bg-white border-2 border-dashed border-slate-900 rounded-xl p-4 space-y-3"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                                                    <CheckCircle2 size={16} />
                                                    Struk Contoh Tercetak
                                                </span>
                                                <span className="text-xs font-bold text-slate-500">
                                                    {receipt.number} · {receipt.time}
                                                </span>
                                            </div>
                                            <div className="space-y-1 text-sm border-y border-slate-200 py-2">
                                                {receipt.items.map((it) => (
                                                    <div key={it.id} className="flex justify-between">
                                                        <span>{it.name} × {it.qty}</span>
                                                        <span className="font-bold">Rp {(it.price * it.qty).toLocaleString('id-ID')}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="flex justify-between items-center font-bold text-base">
                                                <span>Total Dibayar</span>
                                                <span>Rp {receipt.total.toLocaleString('id-ID')}</span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setReceipt(null)}
                                                className="text-sm font-bold text-blue-600 flex items-center gap-1 cursor-pointer"
                                            >
                                                <RotateCcw size={14} />
                                                <span>Transaksi Baru</span>
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'whatsapp' && (
                        <motion.div
                            key="whatsapp"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.22 }}
                            className="max-w-3xl mx-auto space-y-4"
                        >
                            <div className="flex flex-wrap gap-2">
                                {['Pesan Kopi Susu Aren', 'Cek stok & kasir', 'Tanya cara order'].map((q) => (
                                    <button
                                        key={q}
                                        type="button"
                                        onClick={() => sendChat(q)}
                                        className="px-3.5 py-1.5 rounded-full bg-[#FAF6EE] hover:bg-blue-50 border border-slate-900 text-sm font-bold text-slate-900 cursor-pointer"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-3 max-h-72 overflow-y-auto p-4 bg-[#FAF6EE] border-2 border-slate-900 rounded-xl">
                                {chatMessages.map((msg, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className={`flex items-start gap-2.5 ${
                                            msg.sender === 'user' ? 'justify-end' : 'justify-start'
                                        }`}
                                    >
                                        {msg.sender === 'ai' && (
                                            <div className="w-8 h-8 rounded-full bg-blue-600 text-white border border-slate-900 flex items-center justify-center shrink-0">
                                                <Bot size={16} />
                                            </div>
                                        )}
                                        <div
                                            className={`px-4 py-2.5 rounded-xl border-2 border-slate-900 text-base max-w-md ${
                                                msg.sender === 'user'
                                                    ? 'bg-blue-600 text-white'
                                                    : 'bg-white text-slate-900'
                                            }`}
                                        >
                                            {msg.text}
                                        </div>
                                        {msg.sender === 'user' && (
                                            <div className="w-8 h-8 rounded-full bg-white text-slate-900 border border-slate-900 flex items-center justify-center shrink-0">
                                                <User size={16} />
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>

                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    sendChat();
                                }}
                                className="flex gap-2"
                            >
                                <input
                                    type="text"
                                    value={chatInput}
                                    onChange={(e) => setChatInput(e.target.value)}
                                    placeholder='Ketik pesan contoh, mis. "pesan kopi"...'
                                    className="flex-1 px-4 py-3 bg-white border-2 border-slate-900 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-600"
                                />
                                <button
                                    type="submit"
                                    className="px-5 py-3 bg-blue-600 text-white font-bold rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center gap-2 cursor-pointer"
                                >
                                    <Send size={18} />
                                    <span className="hidden sm:inline">Kirim</span>
                                </button>
                            </form>
                        </motion.div>
                    )}

                    {activeTab === 'dashboard' && (
                        <motion.div
                            key="dashboard"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.22 }}
                            className="space-y-5"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="text-base font-bold text-slate-900">
                                    Contoh Pantauan Order Masuk (Data Simulasi)
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {['Semua', 'Kasir Toko', 'Order WhatsApp'].map((ch) => (
                                        <button
                                            key={ch}
                                            type="button"
                                            onClick={() => setChannelFilter(ch)}
                                            className={`px-3.5 py-1.5 rounded-full text-sm font-bold border border-slate-900 cursor-pointer ${
                                                channelFilter === ch
                                                    ? 'bg-blue-600 text-white'
                                                    : 'bg-[#FAF6EE] text-slate-900'
                                            }`}
                                        >
                                            {ch}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                {filteredDashboardOrders.map((ord) => (
                                    <div
                                        key={ord.id}
                                        className="p-4 bg-[#FDFBF7] border-2 border-slate-900 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                                    >
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-bold text-blue-600">{ord.id}</span>
                                                <span className="px-2.5 py-0.5 bg-white border border-slate-900 rounded-full text-xs font-bold">
                                                    {ord.channel}
                                                </span>
                                            </div>
                                            <p className="text-base font-bold text-slate-900 mt-1">{ord.items}</p>
                                        </div>
                                        <div className="flex items-center justify-between sm:justify-end gap-4">
                                            <span className="text-base font-bold text-slate-900">
                                                Rp {ord.total.toLocaleString('id-ID')}
                                            </span>
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-bold border border-slate-900 ${
                                                    ord.status === 'Selesai'
                                                        ? 'bg-emerald-100 text-emerald-800'
                                                        : 'bg-amber-100 text-amber-800'
                                                }`}
                                            >
                                                {ord.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
