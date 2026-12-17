import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Minus,
    Trash2,
    Receipt,
    Bot,
    User,
    ShoppingCart,
    BarChart3,
    MessageSquare,
    RotateCcw,
    CheckCircle2,
} from 'lucide-react';
import { MOTION_TOKENS } from '../../data/motionTokens';
import { SAMPLE_POS_PRODUCTS, SAMPLE_CHAT_PROMPTS } from '../../data/homeData';
import { trackPixelEvent, trackGaEvent } from '../../utils/pixel';

const TABS = [
    { id: 'kasir', label: 'Kasir', icon: ShoppingCart },
    { id: 'balas', label: 'Balas Order', icon: MessageSquare },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
];

export default function DemoSimulator({ whatsappNumber = '6281330012100' }) {
    const [activeTab, setActiveTab] = useState('kasir');

    // Kasir state
    const [cart, setCart] = useState([{ id: 1, name: 'Kopi Susu Aren', category: 'Minuman', price: 22000, qty: 1 }]);
    const [receipt, setReceipt] = useState(null);

    // Dashboard live bar chart state (updates from Kasir transactions)
    const [categoryTotals, setCategoryTotals] = useState({
        Minuman: 88000,
        Makanan: 73000,
        Bundling: 39000,
    });
    const [completedCount, setCompletedCount] = useState(3);

    // Balas Order state
    const [chatMessages, setChatMessages] = useState([
        {
            sender: 'ai',
            text: 'Halo! Pilih salah satu pesan contoh di bawah untuk melihat simulasi balasan otomatis.',
        },
    ]);
    const [isTyping, setIsTyping] = useState(false);

    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

    const addToCart = (product) => {
        setReceipt(null);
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

        // Update Dashboard bar chart from completed Kasir transaction
        setCategoryTotals((prev) => {
            const next = { ...prev };
            cart.forEach((item) => {
                const cat = item.category || 'Minuman';
                next[cat] = (next[cat] || 0) + item.price * item.qty;
            });
            return next;
        });
        setCompletedCount((c) => c + 1);

        setReceipt({
            number: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
            time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            items: [...cart],
            total: totalAmount,
        });
        setCart([]);
    };

    const handleReset = () => {
        setReceipt(null);
        setCart([{ id: 1, name: 'Kopi Susu Aren', category: 'Minuman', price: 22000, qty: 1 }]);
    };

    const handleSelectPrompt = (item) => {
        if (isTyping) return;
        setChatMessages((prev) => [...prev, { sender: 'user', text: item.prompt }]);
        setIsTyping(true);
        window.setTimeout(() => {
            setChatMessages((prev) => [...prev, { sender: 'ai', text: item.reply }]);
            setIsTyping(false);
        }, 650);
    };

    const maxCategoryVal = Math.max(...Object.values(categoryTotals), 100000);
    const waSimUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Halo INXDVI, saya baru mencoba Simulator Demo dan saya mau sistem seperti ini untuk bisnis saya.'
    )}`;

    return (
        <div className="bg-white text-slate-900 border-2 border-slate-900 rounded-2xl shadow-[8px_8px_0px_0px_rgba(37,99,235,1)] overflow-hidden">
            {/* Header Bar */}
            <div className="px-4 sm:px-6 py-4 bg-[#FAF6EE] border-b-2 border-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
                        Data contoh
                    </span>
                    <span className="text-base font-bold text-slate-900">
                        Simulator Interaktif INXDVI
                    </span>
                </div>

                {/* Tab List with layoutId Indicator */}
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tab Simulator Demo">
                    {TABS.map((tab) => {
                        const IconComp = tab.icon;
                        const active = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setActiveTab(tab.id)}
                                className={`relative px-4 py-2 rounded-full text-sm font-bold border-2 border-slate-900 flex items-center gap-2 cursor-pointer transition-colors ${
                                    active ? 'text-white' : 'bg-white text-slate-900 hover:bg-slate-50'
                                }`}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="sim-tab-indicator"
                                        transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                                        className="absolute inset-0 rounded-full bg-blue-600 -z-0"
                                    />
                                )}
                                <IconComp size={15} className="relative z-10" />
                                <span className="relative z-10">{tab.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8">
                <AnimatePresence mode="wait">
                    {activeTab === 'kasir' && (
                        <motion.div
                            key="kasir"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                        >
                            {/* Products */}
                            <div className="lg:col-span-7 space-y-4">
                                <p className="text-base font-bold text-slate-900">
                                    Klik produk untuk menambah ke keranjang:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                                    {SAMPLE_POS_PRODUCTS.map((product) => (
                                        <motion.button
                                            key={product.id}
                                            type="button"
                                            whileTap={{ scale: 0.96 }}
                                            whileHover={{ y: -2 }}
                                            transition={{ duration: MOTION_TOKENS.hoverDuration }}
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

                            {/* Cart & Receipt */}
                            <div className="lg:col-span-5 bg-[#FAF6EE] border-2 border-slate-900 rounded-xl p-5 space-y-4">
                                <div className="flex items-center justify-between border-b-2 border-slate-900/15 pb-3">
                                    <span className="text-base font-bold text-slate-900">Keranjang</span>
                                    <motion.span
                                        key={totalQty}
                                        initial={{ scale: 1.2 }}
                                        animate={{ scale: 1 }}
                                        transition={{ duration: MOTION_TOKENS.hoverDuration }}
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
                                                    initial={{ opacity: 0, x: 14 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -14 }}
                                                    transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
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

                                {!receipt && (
                                    <div className="pt-3 border-t-2 border-slate-900/15 space-y-3">
                                        <div className="flex items-center justify-between text-lg font-bold text-slate-900">
                                            <span>Total</span>
                                            <motion.span
                                                key={totalAmount}
                                                initial={{ opacity: 0.5, y: -4 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: MOTION_TOKENS.hoverDuration }}
                                            >
                                                Rp {totalAmount.toLocaleString('id-ID')}
                                            </motion.span>
                                        </div>
                                        <button
                                            type="button"
                                            disabled={cart.length === 0}
                                            onClick={handlePay}
                                            className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-45 disabled:cursor-not-allowed text-white text-base font-bold rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center gap-2 cursor-pointer transition-colors"
                                        >
                                            <Receipt size={18} />
                                            <span>Bayar</span>
                                        </button>
                                    </div>
                                )}

                                <AnimatePresence>
                                    {receipt && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: MOTION_TOKENS.enterDuration, ease: MOTION_TOKENS.ease }}
                                            className="bg-white border-2 border-dashed border-slate-900 rounded-xl p-4 space-y-3"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                                                    <CheckCircle2 size={16} />
                                                    Struk Pembayaran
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
                                                onClick={handleReset}
                                                className="w-full py-2.5 px-4 rounded-lg bg-[#FAF6EE] hover:bg-slate-100 border border-slate-900 text-sm font-bold text-slate-900 flex items-center justify-center gap-1.5 cursor-pointer"
                                            >
                                                <RotateCcw size={14} />
                                                <span>Ulangi</span>
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'balas' && (
                        <motion.div
                            key="balas"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                            className="max-w-3xl mx-auto space-y-4"
                        >
                            <p className="text-base font-bold text-slate-900">
                                Pilih pesan contoh untuk melihat balasan otomatis:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {SAMPLE_CHAT_PROMPTS.map((item, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        disabled={isTyping}
                                        onClick={() => handleSelectPrompt(item)}
                                        className="px-4 py-2 rounded-full bg-[#FAF6EE] hover:bg-blue-50 disabled:opacity-50 border border-slate-900 text-sm font-bold text-slate-900 cursor-pointer"
                                    >
                                        {item.prompt}
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-3 max-h-72 overflow-y-auto p-4 bg-[#FAF6EE] border-2 border-slate-900 rounded-xl">
                                {chatMessages.map((msg, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: MOTION_TOKENS.hoverDuration }}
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

                                {isTyping && (
                                    <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
                                        <Bot size={16} className="text-blue-600" />
                                        <span>Sedang mengetik...</span>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'dashboard' && (
                        <motion.div
                            key="dashboard"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                            className="space-y-6"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h3 className="text-xl font-display font-bold text-slate-900">
                                        Ringkasan Penjualan per Kategori (Data Contoh)
                                    </h3>
                                    <p className="text-sm text-slate-600">
                                        Grafik otomatis ikut berubah setiap kali Anda menyelesaikan transaksi di tab Kasir.
                                    </p>
                                </div>
                                <span className="px-3.5 py-1.5 rounded-full bg-[#FAF6EE] border border-slate-900 text-sm font-bold">
                                    Total Transaksi Simulasi: {completedCount}
                                </span>
                            </div>

                            {/* Live Bar Chart */}
                            <div className="bg-[#FAF6EE] border-2 border-slate-900 rounded-xl p-6 space-y-5">
                                {Object.entries(categoryTotals).map(([category, amount]) => {
                                    const ratio = Math.max(0.12, Math.min(1, amount / maxCategoryVal));
                                    return (
                                        <div key={category} className="space-y-1.5">
                                            <div className="flex justify-between text-base font-bold text-slate-900">
                                                <span>{category}</span>
                                                <span>Rp {amount.toLocaleString('id-ID')}</span>
                                            </div>
                                            <div className="h-6 bg-white border-2 border-slate-900 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ scaleX: 0 }}
                                                    animate={{ scaleX: ratio }}
                                                    transition={{ duration: MOTION_TOKENS.enterDuration, ease: MOTION_TOKENS.ease }}
                                                    className="h-full bg-blue-600 origin-left"
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Bottom CTA */}
                <div className="mt-6 pt-5 border-t-2 border-slate-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-sm font-medium text-slate-600">
                        Seluruh angka dan item di atas adalah data contoh untuk simulasi.
                    </p>
                    <a
                        href={waSimUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                            trackPixelEvent('Contact', { position: 'simulator_cta' });
                            trackGaEvent('whatsapp_click', { position: 'simulator_cta' });
                        }}
                        className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center gap-2 shrink-0"
                    >
                        <MessageSquare size={18} />
                        <span>Saya mau seperti ini</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
