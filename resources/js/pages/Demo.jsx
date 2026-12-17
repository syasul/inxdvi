import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { trackPixelEvent, trackGaEvent } from '../utils/pixel';
import { ExternalLink, Shield, Lock, Users, MessageSquare, CheckCircle2 } from 'lucide-react';

function inferIndustry(demo) {
    const text = `${demo.title || ''} ${demo.description || ''}`.toLowerCase();
    if (text.includes('kasir') || text.includes('pos') || text.includes('retail') || text.includes('toko')) {
        return 'Retail & Toko';
    }
    if (text.includes('cafe') || text.includes('kopi') || text.includes('kuliner') || text.includes('resto')) {
        return 'F&B & Cafe';
    }
    return 'Jasa & Multi-Cabang';
}

function inferSuitableFor(industry) {
    switch (industry) {
        case 'Retail & Toko':
            return 'Cocok untuk toko retail, minimarket, apotek, dan usaha yang butuh pencatatan stok & kasir cepat.';
        case 'F&B & Cafe':
            return 'Cocok untuk kedai kopi, restoran, dan bakery yang ingin order meja & rekap penjualan lebih rapi.';
        default:
            return 'Cocok untuk bisnis jasa, franchise, atau usaha dengan beberapa cabang yang butuh pantauan terpusat.';
    }
}

export default function Demo({ appDemos, settings }) {
    const [selectedIndustry, setSelectedIndustry] = useState('Semua');
    const whatsappNumber = settings?.whatsapp_number || '6281330012100';

    const enrichedDemos = useMemo(() => {
        return (appDemos || []).map((demo) => {
            const industry = demo.industry || inferIndustry(demo);
            return {
                ...demo,
                industry,
                suitableFor: demo.suitable_for || inferSuitableFor(industry),
            };
        });
    }, [appDemos]);

    const industries = ['Semua', 'Retail & Toko', 'F&B & Cafe', 'Jasa & Multi-Cabang'];

    const filteredDemos =
        selectedIndustry === 'Semua'
            ? enrichedDemos
            : enrichedDemos.filter((d) => d.industry === selectedIndustry);

    const getImageUrl = (demo) => {
        if (demo.image_path) {
            if (demo.image_path.startsWith('http')) {
                return demo.image_path;
            }
            return `/storage/${demo.image_path}`;
        }
        return '/images/hero_workspace.webp';
    };

    const pageTitle = 'Demo Aplikasi Live — INXDVI';
    const pageDesc =
        'Coba langsung contoh sistem kasir, dashboard operasional, dan website bisnis rancangan tim INXDVI menggunakan data contoh.';

    return (
        <div className="bg-[#FDFBF7] min-h-screen text-slate-900 font-sans text-base overflow-x-hidden">
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <link rel="canonical" href="https://inxdvi.com/demo" />
            </Helmet>
            <Navbar settings={settings} />

            {/* Header Area */}
            <header className="relative pt-28 pb-14 px-4 sm:px-6 text-center border-b-2 border-slate-900 retro-grid">
                <div className="max-w-3xl mx-auto space-y-4">
                    <span className="text-sm uppercase tracking-wider text-blue-600 font-bold block">
                        Demo Aplikasi (Data Contoh)
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 tracking-tight">
                        Demo Aplikasi Live
                    </h1>
                    <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
                        Coba langsung contoh sistem kasir, dashboard operasional, dan website bisnis sebelum memulai proyek. Seluruh demo menggunakan data contoh, bukan data klien.
                    </p>
                </div>
            </header>

            {/* 3-Step Guide + Filter */}
            <section className="py-10 px-4 sm:px-6 bg-[#FAF6EE] border-b-2 border-slate-900">
                <div className="max-w-6xl mx-auto space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white border-2 border-slate-900 p-5 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-start gap-3.5">
                            <span className="w-8 h-8 bg-blue-600 text-white border-2 border-slate-900 flex items-center justify-center font-bold shrink-0">1</span>
                            <div>
                                <span className="text-sm font-bold text-blue-600 block">Langkah 1</span>
                                <p className="text-base font-bold text-slate-900">Pilih industri &amp; buka aplikasi demo</p>
                            </div>
                        </div>
                        <div className="bg-white border-2 border-slate-900 p-5 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-start gap-3.5">
                            <span className="w-8 h-8 bg-blue-600 text-white border-2 border-slate-900 flex items-center justify-center font-bold shrink-0">2</span>
                            <div>
                                <span className="text-sm font-bold text-blue-600 block">Langkah 2</span>
                                <p className="text-base font-bold text-slate-900">Masuk dengan akun contoh yang tersedia</p>
                            </div>
                        </div>
                        <div className="bg-white border-2 border-slate-900 p-5 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-start gap-3.5">
                            <span className="w-8 h-8 bg-blue-600 text-white border-2 border-slate-900 flex items-center justify-center font-bold shrink-0">3</span>
                            <div>
                                <span className="text-sm font-bold text-blue-600 block">Langkah 3</span>
                                <p className="text-base font-bold text-slate-900">Klik &ldquo;Saya mau seperti ini&rdquo; bila cocok</p>
                            </div>
                        </div>
                    </div>

                    {/* Industry Filter */}
                    <div className="flex flex-wrap gap-3 items-center justify-center" role="group" aria-label="Filter industri demo">
                        {industries.map((ind) => (
                            <button
                                key={ind}
                                type="button"
                                onClick={() => setSelectedIndustry(ind)}
                                className={`px-4 py-2.5 text-base font-bold border-2 border-slate-900 transition-all cursor-pointer ${
                                    selectedIndustry === ind
                                        ? 'bg-blue-600 text-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                                        : 'bg-white text-slate-900 hover:bg-slate-50 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                                }`}
                            >
                                {ind}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Content Area */}
            <main className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
                {filteredDemos.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {filteredDemos.map((demo) => {
                            const waCustomUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                                `Halo INXDVI, saya baru melihat demo "${demo.title}" dan saya mau sistem seperti ini untuk bisnis saya.`
                            )}`;

                            return (
                                <article
                                    key={demo.id}
                                    className="bg-white border-2 border-slate-900 overflow-hidden shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-0.5 transition-transform flex flex-col justify-between"
                                >
                                    <div className="h-52 bg-slate-100 border-b-2 border-slate-900 relative overflow-hidden">
                                        <img
                                            src={getImageUrl(demo)}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                            alt={demo.title}
                                        />
                                        <span className="absolute top-3 left-3 px-3 py-1 bg-white border-2 border-slate-900 text-sm font-bold text-blue-600 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                                            {demo.industry}
                                        </span>
                                    </div>

                                    <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                                        <div className="space-y-3">
                                            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                                                {demo.title}
                                            </h2>
                                            <p className="text-slate-700 text-base leading-relaxed">
                                                {demo.description}
                                            </p>

                                            <div className="p-4 bg-blue-50 border-2 border-slate-900 flex items-start gap-2.5">
                                                <Users size={18} className="text-blue-600 shrink-0 mt-1" />
                                                <p className="text-base text-slate-800 font-medium">
                                                    {demo.suitableFor}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Credentials Box */}
                                        <div className="bg-[#FAF6EE] border-2 border-slate-900 p-4 space-y-2">
                                            <div className="flex items-center gap-2 text-slate-900 text-sm font-bold">
                                                <Shield size={16} className="text-blue-600" />
                                                <span>Akun Login Contoh:</span>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-bold text-slate-700">
                                                <div className="flex items-center gap-1.5">
                                                    <Lock size={14} />
                                                    <span>User: admin@demo.com</span>
                                                </div>
                                                <div className="flex items-center gap-1.5">
                                                    <Lock size={14} />
                                                    <span>Pass: password123</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Action buttons */}
                                        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <a
                                                href={demo.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() =>
                                                    trackGaEvent('open_demo', {
                                                        demo_title: demo.title,
                                                        industry: demo.industry,
                                                    })
                                                }
                                                className="py-3 px-4 bg-blue-600 hover:bg-blue-700 border-2 border-slate-900 text-white text-base font-bold shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all flex items-center justify-center gap-2"
                                            >
                                                <span>Buka Demo</span>
                                                <ExternalLink size={16} />
                                            </a>

                                            <a
                                                href={waCustomUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() => {
                                                    trackPixelEvent('Contact', {
                                                        position: 'demo_card_cta',
                                                        demo_title: demo.title,
                                                    });
                                                    trackGaEvent('whatsapp_click', {
                                                        position: 'demo_card_cta',
                                                        demo_title: demo.title,
                                                    });
                                                }}
                                                className="py-3 px-4 bg-white hover:bg-slate-50 border-2 border-slate-900 text-slate-900 text-base font-bold shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all flex items-center justify-center gap-2"
                                            >
                                                <CheckCircle2 size={16} className="text-emerald-600" />
                                                <span>Saya mau seperti ini</span>
                                            </a>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-16 px-6 bg-white border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
                        <p className="text-slate-700 text-base font-bold">
                            Belum ada demo pada kategori industri ini. Anda bisa konsultasikan kebutuhan spesifik usaha Anda lewat WhatsApp.
                        </p>
                        <a
                            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Halo INXDVI, saya ingin melihat contoh sistem untuk industri ${selectedIndustry}.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackGaEvent('whatsapp_click', { position: 'demo_empty_state' })}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                        >
                            <MessageSquare size={18} />
                            <span>Tanya Contoh Sistem</span>
                        </a>
                    </div>
                )}
            </main>

            <Footer settings={settings} />
        </div>
    );
}
