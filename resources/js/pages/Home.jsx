import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ConsultationForm from '../components/ConsultationForm';
import { trackPixelEvent, trackGaEvent } from '../utils/pixel';
import {
    Check,
    X,
    MessageSquare,
    ChevronDown,
    ArrowRight,
    ExternalLink,
    AlertCircle,
    Compass,
    PenTool,
    Code2,
    Rocket,
    Cpu,
    ShoppingBag,
    BarChart3,
    Pause,
    Play,
} from 'lucide-react';

const InteractiveSimulator = lazy(() => import('../components/InteractiveSimulator'));

const HERO_MOCKUPS = [
    {
        id: 'mockup-web',
        label: 'Website & Order WhatsApp',
        caption: 'Halaman resmi bisnis yang langsung mengarahkan order ke WhatsApp & form.',
        image: '/images/hero_workspace.webp',
    },
    {
        id: 'mockup-pos',
        label: 'Aplikasi Kasir & Stok',
        caption: 'Catat transaksi lebih cepat, stok barang berkurang otomatis.',
        image: '/images/og-inxdvi.png',
    },
    {
        id: 'mockup-dash',
        label: 'Dashboard Owner',
        caption: 'Pantau ringkasan order harian & performa usaha dari satu layar.',
        image: '/images/hero_workspace.webp',
    },
    {
        id: 'mockup-seo',
        label: 'Struktur Ramah Google',
        caption: 'Judul, meta, sitemap, dan schema siap membantu usaha ditemukan online.',
        image: '/images/og-inxdvi.png',
    },
];

const DEFAULT_PROBLEMS = [
    {
        title: 'Order Tercecer di Chat',
        desc: 'Pesan masuk dari WhatsApp dan media sosial menumpuk, membuat calon pembeli lama menunggu balasan atau terlewat.',
        impact: 'Dampak: Calon pembeli keburu pindah ke kompetitor yang lebih cepat merespons.',
    },
    {
        title: 'Rekap Manual Rawan Selisih',
        desc: 'Catatan penjualan, stok barang, dan laporan harian masih disalin manual sehingga memakan waktu dan sering tidak cocok.',
        impact: 'Dampak: Sulit melihat stok riil dan margin harian tanpa lembur mencocokkan nota.',
    },
    {
        title: 'Bisnis Sulit Ditemukan Online',
        desc: 'Saat calon pelanggan mencari produk atau jasa di Google, usaha Anda belum muncul dengan halaman resmi yang meyakinkan.',
        impact: 'Dampak: Ketergantungan penuh pada iklan berbayar atau promosi dari mulut ke mulut.',
    },
];

const DEFAULT_SOLUTIONS = [
    {
        title: 'Website & Alur Order Terstruktur',
        desc: 'Halaman resmi bisnis yang menampilkan layanan, katalog, dan tombol order langsung ke WhatsApp atau form terdata rapi.',
        tag: 'Menjawab Order Tercecer',
        preview: '/images/hero_workspace.webp',
    },
    {
        title: 'Aplikasi Kasir & Rekap Otomatis',
        desc: 'Pencatatan transaksi, stok, dan laporan harian tersimpan otomatis dalam satu dashboard yang bisa dipantau kapan saja.',
        tag: 'Menjawab Rekap Manual',
        preview: '/images/og-inxdvi.png',
    },
    {
        title: 'Fondasi SEO & Performa Cepat',
        desc: 'Struktur halaman ramah mesin pencari, mobile-friendly, dan cepat dibuka agar usaha Anda lebih mudah ditemukan di Google.',
        tag: 'Menjawab Sulit Ditemukan',
        preview: '/images/hero_workspace.webp',
    },
];

const PROCESS_STEPS = [
    {
        step: '01',
        title: 'Konsultasi',
        desc: 'Diskusi kebutuhan bisnis, alur operasional, dan target yang ingin dicapai sebelum mulai membangun.',
        outputs: ['Pemetaan masalah & alur user', 'Daftar fitur prioritas', 'Estimasi biaya & jadwal'],
        icon: Compass,
    },
    {
        step: '02',
        title: 'Desain',
        desc: 'Penyusunan struktur halaman, alur pengguna, dan tampilan antarmuka agar mudah dipakai tim Anda.',
        outputs: ['Struktur navigasi & tata letak', 'Pratinjau tampilan mobile & desktop', 'Revisi desain sebelum coding'],
        icon: PenTool,
    },
    {
        step: '03',
        title: 'Pembangunan',
        desc: 'Pengembangan website atau aplikasi beserta pengujian menyeluruh di perangkat mobile dan desktop.',
        outputs: ['Pengembangan modul sesuai paket', 'Uji form, link, & performa', 'Simulasi alur dengan data contoh'],
        icon: Code2,
    },
    {
        step: '04',
        title: 'Serah Terima',
        desc: 'Peluncuran sistem, panduan penggunaan untuk tim Anda, serta penyerahan akses penuh.',
        outputs: ['Deploy ke domain resmi Anda', 'Panduan penggunaan untuk tim', 'Penyerahan akses & source code'],
        icon: Rocket,
    },
];

const DEFAULT_FAQS = [
    {
        id: 'faq-harga',
        question: 'Bagaimana penentuan harga pembuatan website atau aplikasi?',
        answer: 'Biaya menyesuaikan ruang lingkup fitur, jumlah halaman atau modul, serta integrasi yang dibutuhkan. Setelah konsultasi awal, kami berikan rincian estimasi yang transparan sebelum pengerjaan dimulai.',
    },
    {
        id: 'faq-waktu',
        question: 'Berapa lama waktu pengerjaannya?',
        answer: 'Durasi pengerjaan bergantung pada kompleksitas sistem. Website profil bisnis umumnya lebih cepat dibandingkan aplikasi operasional atau kasir custom dengan banyak modul.',
    },
    {
        id: 'faq-revisi',
        question: 'Apakah tersedia revisi selama proses pengerjaan?',
        answer: 'Ya, revisi dilakukan bertahap mulai dari tahap desain hingga uji coba sebelum peluncuran sesuai ruang lingkup yang disepakati bersama.',
    },
    {
        id: 'faq-garansi',
        question: 'Bagaimana dengan garansi setelah sistem selesai?',
        answer: 'Setelah serah terima, kami menyediakan masa pemeliharaan untuk perbaikan bug teknis sesuai kesepakatan proyek agar sistem berjalan stabil.',
    },
    {
        id: 'faq-kode',
        question: 'Siapa pemilik kode sumber (source code) dan datanya?',
        answer: 'Setelah proyek selesai dan dilunasi, kepemilikan penuh atas kode sumber, domain, dan seluruh data bisnis sepenuhnya menjadi milik Anda.',
    },
    {
        id: 'faq-panduan',
        question: 'Apakah tim kami dibantu cara pakainya setelah sistem jadi?',
        answer: 'Ya, saat serah terima kami sertakan sesi panduan penggunaan dan dokumentasi singkat agar admin atau kasir Anda langsung terbiasa.',
    },
];

const FALLBACK_DEMOS = [
    {
        id: 'demo-pos',
        title: 'Kasir & Stok Retail (Data Contoh)',
        industry: 'Retail & F&B',
        description: 'Simulasi pencatatan transaksi kasir, pemantauan stok barang, dan rekap laporan harian otomatis.',
        url: '/demo',
        icon: ShoppingBag,
    },
    {
        id: 'demo-dashboard',
        title: 'Dashboard Operasional Usaha (Data Contoh)',
        industry: 'Multi-Cabang & Jasa',
        description: 'Contoh panel owner untuk memantau ringkasan order, status pekerjaan, dan performa cabang.',
        url: '/demo',
        icon: BarChart3,
    },
    {
        id: 'demo-wa',
        title: 'Sistem Order & Katalog Web (Data Contoh)',
        industry: 'UMKM & Layanan',
        description: 'Contoh website bisnis dengan katalog produk, form konsultasi, dan integrasi order ke WhatsApp.',
        url: '/demo',
        icon: Cpu,
    },
];

export default function Home({ services, packages, faqs, appDemos, settings, homeContents }) {
    const [activeFaq, setActiveFaq] = useState(0);

    // Hero auto-sliding, draggable, pausable mockup strip
    const [isCarouselPaused, setIsCarouselPaused] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [trackX, setTrackX] = useState(0);
    const trackRef = useRef(null);

    // Large service list hover/tap preview
    const [hoveredServiceIdx, setHoveredServiceIdx] = useState(null);
    const [tappedServiceIdx, setTappedServiceIdx] = useState(null);
    const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

    // Auto-scroll loop for Hero mockup cards (transform only, respects reduced motion & pause/drag)
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced || isCarouselPaused || isDragging) return;

        let rafId = null;
        let lastTime = performance.now();

        const tick = (now) => {
            const dt = now - lastTime;
            lastTime = now;
            const el = trackRef.current;
            if (el) {
                const halfWidth = el.scrollWidth / 2;
                if (halfWidth > 0) {
                    setTrackX((prev) => {
                        const next = prev - dt * 0.045;
                        return next <= -halfWidth ? next + halfWidth : next;
                    });
                }
            }
            rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
        return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
        };
    }, [isCarouselPaused, isDragging]);

    const whatsappNumber = settings?.whatsapp_number || '6281330012100';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Halo INXDVI, saya ingin konsultasi gratis pembuatan website atau aplikasi bisnis.'
    )}`;

    const pageTitle = 'INXDVI — Web & Aplikasi untuk Bisnismu';
    const pageDesc =
        'Web dan aplikasi yang bikin bisnismu lebih gampang dapat order. Jasa pembuatan website, aplikasi kasir, dan sistem custom dari INXDVI.';

    const verifiedClientLogos = Array.isArray(homeContents?.verified_client_logos)
        ? homeContents.verified_client_logos
        : [];
    const verifiedProjectsCount = homeContents?.verified_projects_count || null;
    const verifiedCaseStudy = homeContents?.verified_case_study || null;
    const verifiedTestimonials = Array.isArray(homeContents?.verified_testimonials)
        ? homeContents.verified_testimonials
        : [];
    const showPackagePrices = homeContents?.show_package_prices === '1';

    const solutionCards =
        services && services.length >= 3
            ? services.slice(0, 3).map((s, idx) => ({
                  ...s,
                  tag: DEFAULT_SOLUTIONS[idx]?.tag || 'Solusi Terintegrasi',
                  preview: DEFAULT_SOLUTIONS[idx]?.preview || '/images/hero_workspace.webp',
              }))
            : DEFAULT_SOLUTIONS;

    const demoCards =
        appDemos && appDemos.length >= 3
            ? appDemos.slice(0, 3)
            : [
                  ...(appDemos || []),
                  ...FALLBACK_DEMOS.slice(0, Math.max(0, 3 - (appDemos?.length || 0))),
              ];

    const faqItems = faqs && faqs.length > 0 ? faqs : DEFAULT_FAQS;
    const heroLines = ['Web & aplikasi yang', 'bikin bisnismu lebih', 'gampang dapat order'];

    return (
        <div className="bg-[#FDFBF7] min-h-screen text-slate-900 font-sans text-base overflow-x-clip">
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <link rel="canonical" href="https://inxdvi.com/" />
            </Helmet>

            {/* Top Scroll Progress Bar */}
            <motion.div
                style={{ scaleX }}
                className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[60] pointer-events-none"
            />

            <Navbar settings={settings} />

            {/* 1. HERO SECTION (Light + Line-by-line headline + Auto-scrolling/Draggable Mockup Strip) */}
            <header className="relative pt-28 pb-16 md:pt-36 md:pb-24 retro-grid">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
                    <div className="max-w-4xl space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] text-sm font-bold text-slate-900"
                        >
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 border border-slate-900 shrink-0"></span>
                            <span>Jasa Pembuatan Website &amp; Aplikasi Bisnis</span>
                        </motion.div>

                        {/* Line-by-line animated H1 */}
                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.12]">
                            {heroLines.map((line, i) => (
                                <span key={line} className="block overflow-hidden">
                                    <motion.span
                                        initial={{ opacity: 0, y: 28 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.35, delay: i * 0.09, ease: 'easeOut' }}
                                        className={`inline-block ${
                                            i === 2 ? 'bg-blue-100 px-2 border-b-4 border-blue-600' : ''
                                        }`}
                                    >
                                        {line}
                                    </motion.span>
                                </span>
                            ))}
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: 0.28 }}
                            className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-2xl"
                        >
                            Kami merancang website, aplikasi kasir, dan sistem operasional custom agar calon pembeli mudah menemukan usaha Anda dan order masuk lebih rapi.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: 0.36 }}
                            className="flex flex-col sm:flex-row gap-4 pt-1"
                        >
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                    trackPixelEvent('Contact', { position: 'hero_cta' });
                                    trackGaEvent('whatsapp_click', { position: 'hero_cta' });
                                }}
                                className="px-7 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center justify-center gap-2.5"
                            >
                                <MessageSquare size={20} />
                                <span>Konsultasi Gratis</span>
                            </a>

                            <a
                                href="/demo"
                                onClick={() => trackGaEvent('open_demo', { source: 'hero_cta' })}
                                className="px-7 py-4 rounded-full bg-white hover:bg-slate-50 text-slate-900 text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center justify-center gap-2"
                            >
                                <span>Coba Demo</span>
                                <ArrowRight size={18} />
                            </a>
                        </motion.div>
                    </div>

                    {/* Auto-scrolling, draggable, pausable product mockup strip */}
                    <div className="space-y-3 pt-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-600">
                                Geser atau drag kartu mockup untuk melihat pratinjau
                            </span>
                            <button
                                type="button"
                                onClick={() => setIsCarouselPaused((p) => !p)}
                                aria-label={isCarouselPaused ? 'Lanjutkan geser otomatis' : 'Jeda geser otomatis'}
                                className="px-3.5 py-1.5 rounded-full bg-white border-2 border-slate-900 text-sm font-bold text-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center gap-1.5 cursor-pointer"
                            >
                                {isCarouselPaused ? <Play size={14} /> : <Pause size={14} />}
                                <span>{isCarouselPaused ? 'Putar' : 'Jeda'}</span>
                            </button>
                        </div>

                        <div
                            className="overflow-hidden -mx-4 px-4 sm:mx-0 sm:px-0 cursor-grab active:cursor-grabbing"
                            onMouseEnter={() => setIsCarouselPaused(true)}
                            onMouseLeave={() => setIsCarouselPaused(false)}
                        >
                            <motion.div
                                ref={trackRef}
                                drag="x"
                                dragConstraints={{ left: -600, right: 0 }}
                                onDragStart={() => setIsDragging(true)}
                                onDragEnd={() => setIsDragging(false)}
                                style={{ x: trackX }}
                                className="flex gap-5 w-max py-2"
                            >
                                {[...HERO_MOCKUPS, ...HERO_MOCKUPS].map((item, idx) => (
                                    <div
                                        key={`${item.id}-${idx}`}
                                        className="w-[270px] sm:w-[320px] shrink-0 bg-white border-2 border-slate-900 rounded-2xl shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] overflow-hidden select-none"
                                    >
                                        <div className="px-3.5 py-2 bg-[#FAF6EE] border-b-2 border-slate-900 flex items-center justify-between">
                                            <div className="flex items-center gap-1">
                                                <span className="w-2.5 h-2.5 rounded-full bg-rose-400 border border-slate-900"></span>
                                                <span className="w-2.5 h-2.5 rounded-full bg-amber-300 border border-slate-900"></span>
                                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-slate-900"></span>
                                            </div>
                                            <span className="text-xs font-bold text-blue-600">{item.label}</span>
                                        </div>
                                        <div className="h-44 bg-slate-100 overflow-hidden">
                                            <img
                                                src={item.image}
                                                alt={item.label}
                                                draggable={false}
                                                fetchPriority={idx === 0 ? 'high' : undefined}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <p className="text-sm font-medium text-slate-700 leading-relaxed">
                                                {item.caption}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </header>

            {/* 2. BUKTI SINGKAT (Disembunyikan di publik sampai [ISI: logo klien & jumlah proyek asli] tersedia) */}
            {(verifiedClientLogos.length > 0 || verifiedProjectsCount) && (
                <section aria-label="Bukti Singkat Klien" className="py-12 px-4 sm:px-6 bg-white border-t-2 border-slate-900">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                        {verifiedProjectsCount && (
                            <p className="text-base font-bold text-slate-900">
                                Dipercaya pada {verifiedProjectsCount} proyek bisnis
                            </p>
                        )}
                        {verifiedClientLogos.length > 0 && (
                            <div className="flex flex-wrap items-center justify-center gap-6">
                                {verifiedClientLogos.map((logo, idx) => (
                                    <img
                                        key={idx}
                                        src={logo.url}
                                        alt={logo.name}
                                        loading="lazy"
                                        className="h-10 w-auto object-contain"
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* 3. MASALAH (#masalah) — Dark Rounded Section */}
            <section
                id="masalah"
                className="bg-slate-900 text-white rounded-t-[2rem] md:rounded-t-[3rem] -mt-4 relative z-10 py-20 px-4 sm:px-6 border-t-2 border-slate-900"
            >
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.3 }}
                        className="max-w-2xl mb-12 space-y-3"
                    >
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-400 block">
                            Masalah Umum Bisnis
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-white leading-tight">
                            Kendala yang Sering Menghambat Order Masuk
                        </h2>
                        <p className="text-base text-slate-300 leading-relaxed">
                            Banyak usaha sebenarnya sudah punya produk bagus, tetapi kehilangan peluang order karena alur operasionalnya masih tercecer.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {DEFAULT_PROBLEMS.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.3, delay: idx * 0.08 }}
                                whileHover={{ y: -4 }}
                                className="bg-white text-slate-900 border-2 border-slate-900 rounded-2xl p-6 sm:p-7 shadow-[6px_6px_0px_0px_rgba(37,99,235,1)] flex flex-col justify-between space-y-5"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="w-11 h-11 rounded-xl bg-rose-50 border-2 border-slate-900 flex items-center justify-center text-rose-600">
                                            <AlertCircle size={22} />
                                        </div>
                                        <span className="text-sm font-bold text-slate-400">0{idx + 1}</span>
                                    </div>
                                    <h3 className="text-xl font-display font-bold text-slate-900">{item.title}</h3>
                                    <p className="text-base text-slate-700 leading-relaxed">{item.desc}</p>
                                </div>
                                <div className="pt-4 border-t border-slate-200">
                                    <p className="text-sm font-bold text-rose-700 leading-relaxed">{item.impact}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. SOLUSI (#solusi) — Light Rounded Section + Large Interactive Service Rows with Cursor/Tap Preview */}
            <section
                id="solusi"
                className="bg-[#FDFBF7] text-slate-900 rounded-t-[2rem] md:rounded-t-[3rem] -mt-6 relative z-20 py-20 px-4 sm:px-6 border-t-2 border-slate-900"
            >
                <div className="max-w-7xl mx-auto space-y-10">
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.3 }}
                        className="max-w-2xl space-y-3"
                    >
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Solusi Kami
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                            Setiap Masalah Dijawab Sistem yang Tepat Guna
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                            Arahkan kursor (atau ketuk di HP) pada tiap baris layanan untuk melihat pratinjau sistem.
                        </p>
                    </motion.div>

                    <div
                        className="border-t-2 border-slate-900 relative"
                        onMouseLeave={() => setHoveredServiceIdx(null)}
                    >
                        {solutionCards.map((item, idx) => {
                            const isHovered = hoveredServiceIdx === idx;
                            const isTapped = tappedServiceIdx === idx;

                            return (
                                <div
                                    key={item.id || idx}
                                    onMouseEnter={() => setHoveredServiceIdx(idx)}
                                    onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
                                    onClick={() => setTappedServiceIdx(isTapped ? null : idx)}
                                    className={`border-b-2 border-slate-900 py-7 sm:py-9 px-4 sm:px-6 cursor-pointer transition-colors duration-200 ${
                                        isHovered || isTapped
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-transparent text-slate-900 hover:bg-blue-600 hover:text-white'
                                    }`}
                                >
                                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                        <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                                            <span
                                                className={`text-lg font-bold shrink-0 ${
                                                    isHovered || isTapped ? 'text-white/80' : 'text-blue-600'
                                                }`}
                                            >
                                                0{idx + 1}
                                            </span>
                                            <div>
                                                <h3 className="text-2xl sm:text-3xl font-display font-bold leading-tight">
                                                    {item.title}
                                                </h3>
                                                <p
                                                    className={`text-base mt-1.5 max-w-2xl leading-relaxed ${
                                                        isHovered || isTapped ? 'text-white/90' : 'text-slate-700'
                                                    }`}
                                                >
                                                    {item.description || item.desc}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 shrink-0 self-end lg:self-center">
                                            <span
                                                className={`px-3.5 py-1.5 rounded-full border text-sm font-bold ${
                                                    isHovered || isTapped
                                                        ? 'bg-white text-slate-900 border-slate-900'
                                                        : 'bg-white text-blue-600 border-slate-900'
                                                }`}
                                            >
                                                {item.tag}
                                            </span>
                                            <ArrowRight size={20} />
                                        </div>
                                    </div>

                                    {/* Mobile Tap Inline Preview */}
                                    <AnimatePresence>
                                        {isTapped && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -8 }}
                                                transition={{ duration: 0.2 }}
                                                className="lg:hidden mt-5 bg-white border-2 border-slate-900 rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
                                            >
                                                <img
                                                    src={item.preview}
                                                    alt={item.title}
                                                    loading="lazy"
                                                    className="w-full h-44 object-cover"
                                                />
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}

                        {/* Desktop Cursor-Following Preview Image */}
                        <AnimatePresence>
                            {hoveredServiceIdx !== null && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.92 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.92 }}
                                    transition={{ duration: 0.18 }}
                                    style={{
                                        transform: `translate3d(${cursorPos.x + 20}px, ${cursorPos.y - 90}px, 0)`,
                                    }}
                                    className="hidden lg:block fixed top-0 left-0 w-64 h-44 bg-white border-2 border-slate-900 rounded-xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden pointer-events-none z-50"
                                >
                                    <img
                                        src={solutionCards[hoveredServiceIdx]?.preview}
                                        alt=""
                                        className="w-full h-full object-cover"
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* 5. DEMO UNGGULAN — Dark Rounded Section + Lazy Interactive Simulator Star */}
            <section className="bg-slate-900 text-white rounded-t-[2rem] md:rounded-t-[3rem] -mt-6 relative z-30 py-20 px-4 sm:px-6 border-t-2 border-slate-900">
                <div className="max-w-7xl mx-auto space-y-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div className="max-w-2xl space-y-3">
                            <span className="inline-block px-3.5 py-1 rounded-full bg-blue-600 text-white text-sm font-bold uppercase tracking-wider">
                                Demo Unggulan
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-display font-bold text-white leading-tight">
                                Coba Langsung Simulator Sistemnya
                            </h2>
                            <p className="text-base text-slate-300 leading-relaxed">
                                Klik produk di kasir contoh, uji balas order WhatsApp, dan lihat ringkasan dashboard menggunakan data contoh.
                            </p>
                        </div>
                        <a
                            href="/demo"
                            onClick={() => trackGaEvent('open_demo', { source: 'home_section_link' })}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-900 border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(37,99,235,1)] text-base font-bold hover:bg-slate-50 shrink-0"
                        >
                            <span>Halaman Demo Lengkap</span>
                            <ArrowRight size={18} />
                        </a>
                    </div>

                    {/* Lazy-loaded Star Simulator */}
                    <Suspense
                        fallback={
                            <div className="bg-white text-slate-900 rounded-2xl border-2 border-slate-900 p-10 text-center font-bold">
                                Memuat simulator demo...
                            </div>
                        }
                    >
                        <InteractiveSimulator />
                    </Suspense>

                    {/* 3 Demo Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {demoCards.map((demo, idx) => {
                            const IconComp = demo.icon || Cpu;
                            const isExternal = demo.url && demo.url.startsWith('http');
                            return (
                                <motion.div
                                    key={demo.id || idx}
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: 0.2 }}
                                    className="bg-white text-slate-900 border-2 border-slate-900 rounded-2xl p-6 shadow-[5px_5px_0px_0px_rgba(37,99,235,1)] flex flex-col justify-between space-y-5"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="w-10 h-10 rounded-xl bg-blue-50 border-2 border-slate-900 flex items-center justify-center text-blue-600">
                                                <IconComp size={20} />
                                            </div>
                                            {demo.industry && (
                                                <span className="px-3 py-1 rounded-full bg-[#FAF6EE] border border-slate-900 text-xs font-bold text-slate-800">
                                                    {demo.industry}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-xl font-display font-bold text-slate-900">{demo.title}</h3>
                                        <p className="text-base text-slate-700 leading-relaxed">{demo.description}</p>
                                    </div>
                                    <a
                                        href={isExternal ? demo.url : '/demo'}
                                        target={isExternal ? '_blank' : undefined}
                                        rel={isExternal ? 'noopener noreferrer' : undefined}
                                        onClick={() =>
                                            trackGaEvent('open_demo', {
                                                demo_title: demo.title,
                                                source: 'home_demo_card',
                                            })
                                        }
                                        className="w-full py-3 px-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 flex items-center justify-center gap-2 transition-colors"
                                    >
                                        <span>Buka Demo</span>
                                        <ExternalLink size={16} />
                                    </a>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 6. STUDI KASUS (Disembunyikan di publik sampai [ISI: studi kasus asli] tersedia) */}
            {verifiedCaseStudy && (
                <section className="bg-white rounded-t-[2rem] md:rounded-t-[3rem] -mt-6 relative z-30 py-20 px-4 sm:px-6 border-t-2 border-slate-900">
                    <div className="max-w-5xl mx-auto bg-[#FAF6EE] border-2 border-slate-900 rounded-2xl p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-6">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Studi Kasus
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
                            {verifiedCaseStudy.title}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Masalah</h3>
                                <p className="text-base text-slate-700">{verifiedCaseStudy.problem}</p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Solusi</h3>
                                <p className="text-base text-slate-700">{verifiedCaseStudy.solution}</p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Hasil</h3>
                                <p className="text-base text-slate-700">{verifiedCaseStudy.result}</p>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* 7. PROSES KERJA — Light Rounded Section + Sticky Stacked Cards */}
            <section className="bg-[#FAF6EE] text-slate-900 rounded-t-[2rem] md:rounded-t-[3rem] -mt-6 relative z-40 py-20 px-4 sm:px-6 border-t-2 border-slate-900">
                <div className="max-w-4xl mx-auto space-y-12">
                    <div className="text-center max-w-2xl mx-auto space-y-3">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Proses Kerja
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                            4 Tahap Pengerjaan yang Jelas &amp; Terukur
                        </h2>
                        <p className="text-base text-slate-700">
                            Setiap tahap disepakati bersama sebelum berlanjut ke tahap berikutnya.
                        </p>
                    </div>

                    <div className="space-y-6 pb-8">
                        {PROCESS_STEPS.map((item, idx) => {
                            const IconComp = item.icon;
                            const topOffsets = ['top-20', 'top-24', 'top-28', 'top-32'];
                            return (
                                <div
                                    key={item.step}
                                    className={`sticky ${topOffsets[idx] || 'top-24'} bg-white border-2 border-slate-900 rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]`}
                                >
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                        <div className="space-y-3 max-w-xl">
                                            <div className="flex items-center gap-3">
                                                <span className="px-3.5 py-1 rounded-full bg-blue-600 text-white border border-slate-900 text-sm font-bold">
                                                    Tahap {item.step}
                                                </span>
                                                <h3 className="text-2xl font-display font-bold text-slate-900">
                                                    {item.title}
                                                </h3>
                                            </div>
                                            <p className="text-base text-slate-700 leading-relaxed">{item.desc}</p>
                                        </div>

                                        <div className="bg-[#FAF6EE] border-2 border-slate-900 rounded-xl p-4 md:w-72 shrink-0 space-y-2">
                                            <div className="flex items-center gap-2 text-sm font-bold text-blue-600">
                                                <IconComp size={16} />
                                                <span>Hasil Tahap Ini:</span>
                                            </div>
                                            <ul className="space-y-1.5 text-sm font-medium text-slate-800">
                                                {item.outputs.map((out, oIdx) => (
                                                    <li key={oIdx} className="flex items-center gap-2">
                                                        <Check size={14} className="text-blue-600 shrink-0" />
                                                        <span>{out}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 7b. TESTIMONI (Hanya tampil jika testimoni asli tersedia) */}
            {verifiedTestimonials.length > 0 && (
                <section className="bg-white py-16 px-4 sm:px-6 border-t-2 border-slate-900">
                    <div className="max-w-4xl mx-auto space-y-4">
                        {verifiedTestimonials.map((t, i) => (
                            <div key={i} className="p-6 border-2 border-slate-900 rounded-2xl bg-[#FDFBF7]">
                                <p className="text-base font-bold text-slate-900">"{t.quote}"</p>
                                <p className="text-sm text-slate-600 mt-2">{t.client_name}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* 8. PAKET (#penawaran) — White Rounded Section */}
            {packages && packages.length > 0 && (
                <section
                    id="penawaran"
                    className="bg-white text-slate-900 rounded-t-[2rem] md:rounded-t-[3rem] -mt-6 relative z-40 py-20 px-4 sm:px-6 border-t-2 border-slate-900"
                >
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
                            <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                                Pilihan Paket
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                                Pilih Skema yang Sesuai Skala Usaha Anda
                            </h2>
                            <p className="text-base text-slate-700 leading-relaxed">
                                Setiap paket dapat disesuaikan dengan kebutuhan fitur usaha Anda.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {packages.slice(0, 3).map((pkg) => (
                                <motion.div
                                    key={pkg.id}
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: 0.2 }}
                                    className={`p-7 bg-[#FDFBF7] border-2 border-slate-900 rounded-2xl flex flex-col justify-between space-y-6 ${
                                        pkg.is_popular
                                            ? 'shadow-[7px_7px_0px_0px_rgba(37,99,235,1)]'
                                            : 'shadow-[5px_5px_0px_0px_rgba(15,23,42,1)]'
                                    }`}
                                >
                                    <div className="space-y-5">
                                        <div>
                                            {pkg.is_popular && (
                                                <span className="inline-block mb-2 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold border border-slate-900">
                                                    Paling Banyak Dipilih
                                                </span>
                                            )}
                                            <h3 className="text-2xl font-display font-bold text-slate-900">{pkg.name}</h3>
                                            <p className="text-base text-slate-600 mt-1">{pkg.tagline}</p>
                                        </div>

                                        <div className="py-3 border-y-2 border-slate-900/15">
                                            {showPackagePrices && !pkg.is_custom && pkg.price_monthly ? (
                                                <p className="text-2xl font-bold text-slate-900">
                                                    Rp {Number(pkg.price_monthly).toLocaleString('id-ID')}
                                                    <span className="text-base font-medium text-slate-600"> /bln</span>
                                                </p>
                                            ) : (
                                                <p className="text-lg font-bold text-slate-900">
                                                    Estimasi Harga via Konsultasi
                                                </p>
                                            )}
                                        </div>

                                        <ul className="space-y-3 text-base text-slate-700">
                                            {pkg.features?.map((feat) => (
                                                <li key={feat.id} className="flex items-start gap-2.5">
                                                    {feat.is_included ? (
                                                        <Check size={18} className="text-emerald-600 shrink-0 mt-1" />
                                                    ) : (
                                                        <X size={18} className="text-slate-400 shrink-0 mt-1" />
                                                    )}
                                                    <span className={feat.is_included ? 'text-slate-800' : 'text-slate-400 line-through'}>
                                                        {feat.feature}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <a
                                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                                            `Halo INXDVI, saya tertarik konsultasi paket ${pkg.name}.`
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => {
                                            trackPixelEvent('Lead', { content_name: pkg.name });
                                            trackGaEvent('click_package', { package_name: pkg.name });
                                        }}
                                        className={`block w-full py-3.5 px-4 rounded-full text-center text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all ${
                                            pkg.is_popular
                                                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                                : 'bg-white hover:bg-slate-50 text-slate-900'
                                        }`}
                                    >
                                        Tanya Paket {pkg.name}
                                    </a>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 9. FAQ & 10. AJAKAN PENUTUP + FORM 3 ISIAN (#konsultasi) */}
            <section className="bg-[#FDFBF7] rounded-t-[2rem] md:rounded-t-[3rem] -mt-6 relative z-40 py-20 px-4 sm:px-6 border-t-2 border-slate-900 retro-dots space-y-20">
                {/* FAQ */}
                <div className="max-w-3xl mx-auto">
                    <div className="text-center space-y-3 mb-10">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Pertanyaan Umum
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900">
                            Hal yang Sering Ditanyakan
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqItems.map((faq, i) => (
                            <div
                                key={faq.id || i}
                                className="bg-white border-2 border-slate-900 rounded-2xl shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] overflow-hidden"
                            >
                                <button
                                    type="button"
                                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                                    aria-expanded={activeFaq === i}
                                    className="w-full p-5 text-left flex justify-between items-center gap-4 text-slate-900 font-bold text-base cursor-pointer"
                                >
                                    <span>
                                        <span className="text-blue-600 mr-2">0{i + 1}.</span>
                                        {faq.question}
                                    </span>
                                    <ChevronDown
                                        size={18}
                                        className={`text-blue-600 shrink-0 transition-transform duration-200 ${
                                            activeFaq === i ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                                <AnimatePresence initial={false}>
                                    {activeFaq === i && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            transition={{ duration: 0.2 }}
                                            className="p-5 pt-0 text-base text-slate-700 leading-relaxed border-t border-slate-900/10"
                                        >
                                            <p className="pt-4">{faq.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Form 3 Isian */}
                <div id="konsultasi" className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-8">
                    <div className="lg:col-span-5 space-y-5">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Mulai Diskusi
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                            Siap Bikin Bisnismu Lebih Mudah Dapat Order?
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                            Isi form singkat di samping atau langsung chat via WhatsApp. Kami bantu petakan solusi yang paling pas untuk tahap bisnis Anda saat ini.
                        </p>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                                trackPixelEvent('Contact', { position: 'closing_cta' });
                                trackGaEvent('whatsapp_click', { position: 'closing_cta' });
                            }}
                            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-900 text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                        >
                            <MessageSquare size={18} className="text-blue-600" />
                            <span>Chat Langsung via WhatsApp</span>
                        </a>
                    </div>

                    <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
                        <div className="px-6 py-3 bg-[#FAF6EE] border-b-2 border-slate-900 flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-900">Form Konsultasi Singkat</span>
                            <span className="text-xs font-bold text-blue-600">3 Isian</span>
                        </div>
                        <div className="p-6 sm:p-8">
                            <ConsultationForm />
                        </div>
                    </div>
                </div>
            </section>

            <Footer settings={settings} />
        </div>
    );
}
