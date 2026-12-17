import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, PhoneCall } from 'lucide-react';
import { trackPixelEvent, trackGaEvent } from '../utils/pixel';

import { MOTION_TOKENS } from '../data/motionTokens';

export default function Navbar({ settings }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const whatsappNumber = settings?.whatsapp_number || '6281330012100';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Halo INXDVI, saya tertarik konsultasi pembuatan website atau aplikasi bisnis.'
    )}`;

    return (
        <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
            <motion.nav
                aria-label="Navigasi Utama"
                animate={{
                    scale: isScrolled ? 0.96 : 1,
                    y: isScrolled ? -2 : 0,
                }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className={`pointer-events-auto mx-auto transition-colors duration-200 rounded-full border-2 border-slate-900 flex items-center justify-between ${
                    isScrolled
                        ? 'max-w-4xl bg-white/95 backdrop-blur-md px-4 py-2 shadow-[0_6px_0_0_rgba(15,23,42,1)]'
                        : 'max-w-6xl bg-[#FAF6EE]/95 backdrop-blur-sm px-5 py-2.5 shadow-[4px_4px_0_0_rgba(15,23,42,1)]'
                }`}
            >
                {/* Brand Logo */}
                <a href="/" className="flex items-center gap-2.5 shrink-0">
                    <img
                        src="/images/logo_transparent1.webp"
                        className="h-8 sm:h-9 w-auto object-contain"
                        alt="INXDVI Logo"
                        width="108"
                        height="36"
                    />
                </a>

                {/* Navigation Links - Desktop */}
                <div className="hidden md:flex items-center gap-1">
                    <a
                        href="/#masalah"
                        className="px-4 py-1.5 rounded-full text-sm font-bold text-slate-800 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                    >
                        Masalah
                    </a>
                    <a
                        href="/#solusi"
                        className="px-4 py-1.5 rounded-full text-sm font-bold text-slate-800 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                    >
                        Solusi
                    </a>
                    <a
                        href="/#penawaran"
                        className="px-4 py-1.5 rounded-full text-sm font-bold text-slate-800 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                    >
                        Paket
                    </a>
                    <a
                        href="/demo"
                        className="px-4 py-1.5 rounded-full text-sm font-bold text-slate-800 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                    >
                        Demo
                    </a>
                    <a
                        href="/blog"
                        className="px-4 py-1.5 rounded-full text-sm font-bold text-slate-800 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                    >
                        Blog
                    </a>
                </div>

                {/* Controls & Accent CTA */}
                <div className="flex items-center gap-2">
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                            trackPixelEvent('Contact', { position: 'navbar_desktop' });
                            trackGaEvent('whatsapp_click', { position: 'navbar_desktop' });
                        }}
                        className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold border-2 border-slate-900 shadow-[2px_2px_0_0_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                    >
                        <PhoneCall size={14} />
                        <span>Konsultasi Gratis</span>
                    </a>

                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
                        aria-expanded={isOpen}
                        className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-slate-900 bg-white border-2 border-slate-900 shadow-[2px_2px_0_0_rgba(15,23,42,1)] cursor-pointer"
                    >
                        {isOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </motion.nav>

            {/* Full-screen Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                        className="md:hidden pointer-events-auto fixed inset-0 z-[70] bg-slate-900 text-white p-6 flex flex-col justify-between"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-2xl font-display font-bold">
                                INXDVI<span className="text-blue-500">.</span>
                            </span>
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                aria-label="Tutup menu"
                                className="w-10 h-10 rounded-full bg-white text-slate-900 border-2 border-slate-900 flex items-center justify-center cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-3">
                            {[
                                { href: '/#masalah', label: 'Masalah' },
                                { href: '/#solusi', label: 'Solusi' },
                                { href: '/#penawaran', label: 'Paket' },
                                { href: '/demo', label: 'Demo Aplikasi' },
                                { href: '/blog', label: 'Blog' },
                            ].map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="px-5 py-4 rounded-2xl border-2 border-white/15 bg-white/5 hover:bg-blue-600 text-white font-display font-bold text-2xl transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>

                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                                setIsOpen(false);
                                trackPixelEvent('Contact', { position: 'navbar_mobile' });
                                trackGaEvent('whatsapp_click', { position: 'navbar_mobile' });
                            }}
                            className="px-6 py-4 rounded-full border-2 border-slate-900 bg-blue-600 text-white font-bold text-base text-center flex items-center justify-center gap-2"
                        >
                            <PhoneCall size={18} />
                            <span>Konsultasi Gratis</span>
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
