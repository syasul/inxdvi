import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, ArrowRight } from 'lucide-react';
import { trackPixelEvent, trackGaEvent } from '../utils/pixel';
import { MOTION_TOKENS } from '../data/motionTokens';
import FloatingWhatsApp from './FloatingWhatsApp';

export default function Footer({ settings }) {
    const whatsappNumber = settings?.whatsapp_number || '6281330012100';
    const email = settings?.email || 'support@inxdvi.com';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Halo INXDVI, saya tertarik konsultasi pembuatan website atau aplikasi bisnis.'
    )}`;

    return (
        <>
            <footer className="bg-slate-900 text-white rounded-t-[32px] border-t-2 border-slate-900 pt-16 pb-6 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
                    {/* Big Closing CTA Banner */}
                    <div className="bg-blue-600 border-2 border-white/20 rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                        <div className="space-y-2 max-w-2xl">
                            <h2 className="text-2xl sm:text-4xl font-display font-bold text-white leading-tight">
                                Waktunya Bikin Bisnismu Lebih Mudah Dapat Order
                            </h2>
                            <p className="text-base text-white/90 leading-relaxed">
                                Konsultasi gratis atau coba demo sistem kami lebih dulu sebelum memulai proyek.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                    trackPixelEvent('Contact', { position: 'footer_cta' });
                                    trackGaEvent('whatsapp_click', { position: 'footer_cta' });
                                }}
                                className="px-6 py-3.5 bg-white text-slate-900 hover:bg-slate-100 rounded-full text-base font-bold border-2 border-slate-900 flex items-center justify-center gap-2 transition-colors"
                            >
                                <MessageSquare size={18} className="text-blue-600" />
                                <span>Chat WhatsApp</span>
                            </a>
                            <a
                                href="/demo"
                                onClick={() => trackGaEvent('open_demo', { source: 'footer_cta' })}
                                className="px-6 py-3.5 bg-slate-900 text-white hover:bg-slate-800 rounded-full text-base font-bold border-2 border-white/30 flex items-center justify-center gap-2 transition-colors"
                            >
                                <span>Coba Demo</span>
                                <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Links & Contact Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/15 pb-12">
                        <div className="md:col-span-5 space-y-4">
                            <span className="text-2xl font-display font-bold text-white block">
                                INXDVI<span className="text-blue-500">.</span>
                            </span>
                            <p className="text-slate-300 text-base leading-relaxed max-w-md">
                                Jasa pembuatan website, aplikasi kasir, dan sistem custom untuk membantu operasional bisnis Anda lebih rapi dan mudah menerima order.
                            </p>
                        </div>

                        <div className="md:col-span-3 space-y-4">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-400">
                                Navigasi
                            </h3>
                            <ul className="space-y-2.5 text-base text-slate-300 font-medium">
                                <li><a href="/#masalah" className="hover:text-white transition-colors">Masalah</a></li>
                                <li><a href="/#solusi" className="hover:text-white transition-colors">Solusi</a></li>
                                <li><a href="/#penawaran" className="hover:text-white transition-colors">Paket</a></li>
                                <li><a href="/demo" className="hover:text-white transition-colors">Demo Aplikasi</a></li>
                                <li><a href="/blog" className="hover:text-white transition-colors">Blog</a></li>
                            </ul>
                        </div>

                        <div className="md:col-span-4 space-y-4">
                            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-400">
                                Hubungi Kami
                            </h3>
                            <ul className="space-y-3 text-base text-slate-300 font-medium">
                                <li className="flex items-center gap-2.5">
                                    <Phone className="text-blue-400 shrink-0" size={16} />
                                    <a
                                        href={`https://wa.me/${whatsappNumber}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => {
                                            trackPixelEvent('Contact', { position: 'footer' });
                                            trackGaEvent('whatsapp_click', { position: 'footer' });
                                        }}
                                        className="hover:text-white hover:underline"
                                    >
                                        +{whatsappNumber}
                                    </a>
                                </li>
                                <li className="flex items-center gap-2.5">
                                    <Mail className="text-blue-400 shrink-0" size={16} />
                                    <a href={`mailto:${email}`} className="hover:text-white hover:underline">
                                        {email}
                                    </a>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <MapPin className="text-blue-400 shrink-0 mt-1" size={16} />
                                    <span>Indonesia</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
                        <span>&copy; {new Date().getFullYear()} INXDVI.COM</span>
                        <span>Website &amp; Aplikasi Bisnis</span>
                    </div>
                </div>

                {/* Full-width INXDVI display typography rising when in view */}
                <div className="mt-8 px-2 select-none pointer-events-none overflow-hidden" aria-hidden="true">
                    <motion.p
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: MOTION_TOKENS.enterDuration, ease: MOTION_TOKENS.ease }}
                        className="text-[20vw] leading-[0.82] font-display font-bold tracking-tighter text-center text-white/10"
                    >
                        INXDVI
                    </motion.p>
                </div>
            </footer>
            <FloatingWhatsApp settings={settings} />
        </>
    );
}
