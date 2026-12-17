import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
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
    Layers,
    AlertCircle,
    Compass,
    PenTool,
    Code2,
    Rocket,
    Cpu,
    ShoppingBag,
    BarChart3,
    Plus,
    Trash2,
    Send,
    Bot,
    User,
} from 'lucide-react';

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
        deliverables: ['Halaman layanan & katalog', 'Form order terdata rapi', 'Tombol WhatsApp kontekstual'],
    },
    {
        title: 'Aplikasi Kasir & Rekap Otomatis',
        desc: 'Pencatatan transaksi, stok, dan laporan harian tersimpan otomatis dalam satu dashboard yang bisa dipantau kapan saja.',
        tag: 'Menjawab Rekap Manual',
        deliverables: ['Transaksi kasir cepat', 'Stok berkurang otomatis', 'Rekap harian siap ekspor'],
    },
    {
        title: 'Fondasi SEO & Performa Cepat',
        desc: 'Struktur halaman ramah mesin pencari, mobile-friendly, dan cepat dibuka agar usaha Anda lebih mudah ditemukan di Google.',
        tag: 'Menjawab Sulit Ditemukan',
        deliverables: ['Struktur heading & meta SEO', 'Sitemap & Open Graph', 'Optimasi mobile mulai 360px'],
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

const SANDBOX_MENU = [
    { id: 1, name: 'Kopi Susu Aren', price: 22000 },
    { id: 2, name: 'Roti Bakar Keju', price: 25000 },
    { id: 3, name: 'Matcha Latte', price: 28000 },
];

const SANDBOX_MODULES = [
    { id: 'order', name: 'Katalog & Order WhatsApp', group: 'Front-end' },
    { id: 'kasir', name: 'Kasir POS & Struk', group: 'Operasional' },
    { id: 'stok', name: 'Kontrol Stok Gudang', group: 'Inventori' },
    { id: 'laporan', name: 'Rekap Penjualan Harian', group: 'Laporan' },
];

export default function Home({ services, packages, faqs, appDemos, settings, homeContents }) {
    const [activeFaq, setActiveFaq] = useState(0);
    const [parallaxY, setParallaxY] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [horizontalX, setHorizontalX] = useState(0);
    const [horizontalProgress, setHorizontalProgress] = useState(0);

    // Interactive Sandbox state (Sample data only)
    const [sandboxTab, setSandboxTab] = useState('pos');
    const [cart, setCart] = useState([{ id: 1, name: 'Kopi Susu Aren', price: 22000, qty: 1 }]);
    const [receipt, setReceipt] = useState(null);
    const [chatInput, setChatInput] = useState('');
    const [chatMessages, setChatMessages] = useState([
        { sender: 'ai', text: 'Halo! Ini contoh asisten balasan cepat. Coba ketik "kasir" atau "website".' },
    ]);
    const [selectedModules, setSelectedModules] = useState(['order', 'kasir']);

    const horizontalSectionRef = useRef(null);
    const horizontalViewportRef = useRef(null);
    const horizontalTrackRef = useRef(null);

    // Respect prefers-reduced-motion for scroll-reveal, parallax, and horizontal scroll
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const elements = document.querySelectorAll('.reveal-fade-up');

        if (prefersReduced || !('IntersectionObserver' in window)) {
            elements.forEach((el) => el.classList.add('is-visible'));
        } else {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.1 }
            );
            elements.forEach((el) => observer.observe(el));
        }

        if (prefersReduced) return;

        let rafId = null;
        const handleScroll = () => {
            if (rafId) return;
            rafId = window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                if (docHeight > 0) {
                    setScrollProgress(Math.max(0, Math.min(1, scrollY / docHeight)));
                }

                setParallaxY(Math.min(scrollY * 0.14, 52));

                const section = horizontalSectionRef.current;
                const viewport = horizontalViewportRef.current;
                const track = horizontalTrackRef.current;

                if (section && viewport && track && window.innerWidth >= 1024) {
                    const rect = section.getBoundingClientRect();
                    const scrollable = section.offsetHeight - window.innerHeight;
                    const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
                    if (scrollable > 0) {
                        const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
                        setHorizontalProgress(progress);
                        setHorizontalX(progress * maxShift);
                    }
                } else {
                    setHorizontalX(0);
                    setHorizontalProgress(0);
                }
                rafId = null;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
            if (rafId) window.cancelAnimationFrame(rafId);
        };
    }, []);

    const addToCart = (item) => {
        setCart((prev) => {
            const existing = prev.find((i) => i.id === item.id);
            if (existing) {
                return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
            }
            return [...prev, { ...item, qty: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((i) => i.id !== id));
    };

    const checkoutSample = () => {
        if (cart.length === 0) return;
        const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        setReceipt({
            code: Math.floor(1000 + Math.random() * 9000),
            total,
            items: [...cart],
        });
        setCart([]);
    };

    const sendSampleChat = (e) => {
        e.preventDefault();
        if (!chatInput.trim()) return;
        const text = chatInput.trim();
        setChatInput('');
        const lower = text.toLowerCase();
        let reply = 'Terima kasih! Contoh pesan Anda dicatat. Anda bisa lanjut konsultasi kebutuhan spesifik di form bawah.';
        if (lower.includes('kasir') || lower.includes('stok')) {
            reply = 'Untuk kasir & stok, kami sediakan sistem pencatatan transaksi cepat, kontrol stok, dan rekap harian otomatis.';
        } else if (lower.includes('website') || lower.includes('order')) {
            reply = 'Website bisnis membantu usaha Anda muncul di Google dan mengarahkan order rapi ke WhatsApp atau form.';
        }
        setChatMessages((prev) => [...prev, { sender: 'user', text }, { sender: 'ai', text: reply }]);
    };

    const toggleModule = (id) => {
        setSelectedModules((prev) =>
            prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
        );
    };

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
    const showPackagePrices = homeContents?.show_package_prices === '1';

    const solutionCards =
        services && services.length >= 3
            ? services.slice(0, 3).map((s, idx) => ({
                  ...s,
                  tag: DEFAULT_SOLUTIONS[idx]?.tag,
                  deliverables: DEFAULT_SOLUTIONS[idx]?.deliverables || [],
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

    return (
        <div className="bg-[#FDFBF7] min-h-screen text-slate-900 font-sans text-base overflow-x-clip">
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <link rel="canonical" href="https://inxdvi.com/" />
            </Helmet>

            {/* Top Scroll Progress Bar */}
            <div className="fixed top-0 left-0 right-0 h-1 z-[60] bg-transparent pointer-events-none">
                <div
                    className="h-full bg-blue-600 origin-left transition-transform duration-75"
                    style={{ transform: `scaleX(${scrollProgress})` }}
                />
            </div>

            <Navbar settings={settings} />

            {/* 1. HERO SECTION */}
            <header className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 retro-grid border-b-2 border-slate-900">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <div className="lg:col-span-7 space-y-6">
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] text-sm font-bold text-slate-900">
                            <span className="w-2.5 h-2.5 bg-blue-600 border border-slate-900 shrink-0"></span>
                            <span>Jasa Pembuatan Website &amp; Aplikasi Bisnis</span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.14]">
                            Web &amp; aplikasi yang bikin bisnismu{' '}
                            <span className="bg-blue-100 px-2 border-b-4 border-blue-600 inline-block">
                                lebih gampang dapat order
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-2xl">
                            Kami membantu bisnis membangun website, aplikasi kasir, dan sistem operasional custom agar calon pembeli mudah menemukan usaha Anda dan order masuk lebih rapi.
                        </p>

                        {/* 4 concise factual highlights */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-base font-medium text-slate-800 max-w-2xl pt-1">
                            <div className="flex items-center gap-2.5">
                                <Check size={18} className="text-blue-600 shrink-0" />
                                <span>Order rapi ke WhatsApp &amp; form</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Check size={18} className="text-blue-600 shrink-0" />
                                <span>Rekap transaksi &amp; stok otomatis</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Check size={18} className="text-blue-600 shrink-0" />
                                <span>Tampilan cepat &amp; ramah Google</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Check size={18} className="text-blue-600 shrink-0" />
                                <span>Source code menjadi milik Anda</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                    trackPixelEvent('Contact', { position: 'hero_cta' });
                                    trackGaEvent('whatsapp_click', { position: 'hero_cta' });
                                }}
                                className="px-7 py-4 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all flex items-center justify-center gap-2.5"
                            >
                                <MessageSquare size={20} />
                                <span>Konsultasi Gratis</span>
                            </a>

                            <a
                                href="/demo"
                                onClick={() => trackGaEvent('open_demo', { source: 'hero_cta' })}
                                className="px-7 py-4 bg-white hover:bg-slate-50 text-slate-900 text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all flex items-center justify-center gap-2"
                            >
                                <span>Coba Demo</span>
                                <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>

                    <div
                        className="lg:col-span-5 will-change-transform relative"
                        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
                    >
                        <div className="hidden sm:block absolute -top-4 -right-3 z-20 bg-blue-600 text-white border-2 border-slate-900 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] rotate-3 animate-wiggle-badge">
                            Siap Order 24/7
                        </div>
                        <div className="bg-white border-2 border-slate-900 shadow-[10px_10px_0px_0px_rgba(37,99,235,1)] overflow-hidden relative z-10">
                            <div className="px-4 py-2.5 bg-[#FAF6EE] border-b-2 border-slate-900 flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-3 h-3 rounded-full bg-rose-400 border border-slate-900"></span>
                                    <span className="w-3 h-3 rounded-full bg-amber-300 border border-slate-900"></span>
                                    <span className="w-3 h-3 rounded-full bg-emerald-400 border border-slate-900"></span>
                                </div>
                                <span className="px-3 py-0.5 bg-white border border-slate-900 text-xs font-bold text-slate-700">
                                    inxdvi.com
                                </span>
                            </div>
                            <div className="p-3 bg-white">
                                <img
                                    src="/images/hero_workspace.webp"
                                    alt="Mockup dashboard web dan aplikasi INXDVI"
                                    width="1024"
                                    height="1024"
                                    fetchPriority="high"
                                    className="w-full h-auto object-cover border border-slate-900"
                                />
                            </div>
                        </div>

                        {/* Counter-parallax floating badge */}
                        <div
                            className="hidden sm:block absolute -bottom-5 -left-5 bg-white border-2 border-slate-900 px-4 py-2.5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] will-change-transform"
                            style={{ transform: `translate3d(0, -${parallaxY * 0.45}px, 0)` }}
                        >
                            <p className="text-sm font-bold text-slate-900">Mobile-First &amp; SEO Ready</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Capability Ticker Strip */}
            <div className="bg-slate-900 text-white py-3 border-b-2 border-slate-900 overflow-hidden" aria-hidden="true">
                <div className="animate-marquee flex items-center gap-8 whitespace-nowrap text-sm font-bold tracking-wide">
                    <span>WEBSITE BISNIS</span>
                    <span className="text-blue-400">•</span>
                    <span>APLIKASI KASIR &amp; STOK</span>
                    <span className="text-blue-400">•</span>
                    <span>DASHBOARD OPERASIONAL</span>
                    <span className="text-blue-400">•</span>
                    <span>INTEGRASI WHATSAPP</span>
                    <span className="text-blue-400">•</span>
                    <span>SISTEM CUSTOM SESUAI ALUR USAHA</span>
                    <span className="text-blue-400">•</span>
                    <span>WEBSITE BISNIS</span>
                    <span className="text-blue-400">•</span>
                    <span>APLIKASI KASIR &amp; STOK</span>
                    <span className="text-blue-400">•</span>
                    <span>DASHBOARD OPERASIONAL</span>
                    <span className="text-blue-400">•</span>
                    <span>INTEGRASI WHATSAPP</span>
                    <span className="text-blue-400">•</span>
                    <span>SISTEM CUSTOM SESUAI ALUR USAHA</span>
                </div>
            </div>

            {/* 2. BUKTI SINGKAT (Disembunyikan di publik sampai [ISI: logo klien & jumlah proyek asli] tersedia) */}
            {(verifiedClientLogos.length > 0 || verifiedProjectsCount) && (
                <section aria-label="Bukti Singkat Klien" className="py-12 px-4 sm:px-6 bg-white border-b-2 border-slate-900 reveal-fade-up">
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

            {/* 3. MASALAH (#masalah) */}
            <section id="masalah" className="py-20 px-4 sm:px-6 bg-[#FAF6EE] retro-dots border-b-2 border-slate-900">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-2xl mb-12 space-y-3 reveal-fade-up">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Masalah Umum Bisnis
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                            Kendala yang Sering Menghambat Order Masuk
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                            Banyak usaha sebenarnya sudah punya produk bagus, tetapi kehilangan peluang order karena alur operasionalnya masih tercecer.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {DEFAULT_PROBLEMS.map((item, idx) => (
                            <div
                                key={idx}
                                style={{ transitionDelay: `${idx * 60}ms` }}
                                className="bg-white border-2 border-slate-900 border-t-8 border-t-rose-500 p-6 sm:p-7 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] transition-all reveal-fade-up flex flex-col justify-between space-y-5"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="w-11 h-11 bg-rose-50 border-2 border-slate-900 flex items-center justify-center text-rose-600">
                                            <AlertCircle size={22} />
                                        </div>
                                        <span className="text-sm font-bold text-slate-400">
                                            0{idx + 1}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-display font-bold text-slate-900">
                                        {item.title}
                                    </h3>
                                    <p className="text-base text-slate-700 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                                <div className="pt-4 border-t-2 border-slate-900/10">
                                    <p className="text-sm font-bold text-rose-700 leading-relaxed">
                                        {item.impact}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. SOLUSI (#solusi) - Pinned Left Column + Scrolling Cards */}
            <section id="solusi" className="py-20 px-4 sm:px-6 bg-white border-b-2 border-slate-900">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5 reveal-fade-up">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Solusi Kami
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                            Setiap Masalah Dijawab Sistem yang Tepat Guna
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                            Kami merancang website dan aplikasi sesuai kebutuhan nyata usaha Anda agar lebih mudah dikelola dan siap menerima order.
                        </p>
                        <ul className="space-y-2.5 text-base font-medium text-slate-800 pt-1">
                            <li className="flex items-center gap-2.5">
                                <Check size={18} className="text-blue-600 shrink-0" />
                                <span>Dibangun sesuai alur kerja usaha Anda</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Check size={18} className="text-blue-600 shrink-0" />
                                <span>Mudah dipakai dari HP maupun laptop</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Check size={18} className="text-blue-600 shrink-0" />
                                <span>Bisa dimulai dari modul paling penting dulu</span>
                            </li>
                        </ul>
                        <div className="pt-2">
                            <a
                                href="#konsultasi"
                                className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all"
                            >
                                <span>Diskusikan Solusi</span>
                                <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-7 space-y-6">
                        {solutionCards.map((item, idx) => (
                            <div
                                key={item.id || idx}
                                style={{ transitionDelay: `${idx * 60}ms` }}
                                className="bg-[#FDFBF7] border-2 border-slate-900 border-t-8 border-t-blue-600 p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(37,99,235,1)] transition-all reveal-fade-up space-y-5"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div className="w-12 h-12 bg-blue-600 text-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                                        <Layers size={22} />
                                    </div>
                                    <span className="px-3 py-1 bg-white border border-slate-900 text-sm font-bold text-blue-600">
                                        {item.tag || DEFAULT_SOLUTIONS[idx]?.tag || 'Solusi Terintegrasi'}
                                    </span>
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                                        {item.title}
                                    </h3>
                                    <p className="text-base text-slate-700 leading-relaxed">
                                        {item.description || item.desc}
                                    </p>
                                </div>
                                {item.deliverables && item.deliverables.length > 0 && (
                                    <div className="flex flex-wrap gap-2 pt-2 border-t-2 border-slate-900/10">
                                        {item.deliverables.map((deliv, dIdx) => (
                                            <span
                                                key={dIdx}
                                                className="px-3 py-1 bg-white border border-slate-900 text-sm font-medium text-slate-800"
                                            >
                                                {deliv}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. DEMO UNGGULAN (Dark Contrast Section: 3 Kartu + Simulasi Interaktif Data Contoh) */}
            <section className="py-20 px-4 sm:px-6 bg-slate-900 text-white border-b-2 border-slate-900">
                <div className="max-w-7xl mx-auto space-y-14">
                    <div>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 reveal-fade-up">
                            <div className="max-w-2xl space-y-3">
                                <span className="inline-block px-3 py-1 bg-blue-600 text-white border border-white/20 text-sm font-bold uppercase tracking-wider">
                                    Demo Unggulan
                                </span>
                                <h2 className="text-2xl sm:text-4xl font-display font-bold text-white leading-tight">
                                    Lihat Cara Kerja Sistem Sebelum Memesan
                                </h2>
                                <p className="text-base text-slate-300 leading-relaxed">
                                    Semua demo menggunakan data contoh agar Anda bisa langsung mencoba alur sistem tanpa risiko.
                                </p>
                            </div>
                            <a
                                href="/demo"
                                onClick={() => trackGaEvent('open_demo', { source: 'home_section_link' })}
                                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-slate-900 border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(37,99,235,1)] text-base font-bold hover:bg-slate-50 shrink-0"
                            >
                                <span>Lihat Semua Demo</span>
                                <ArrowRight size={18} />
                            </a>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {demoCards.map((demo, idx) => {
                                const IconComp = demo.icon || Cpu;
                                const isExternal = demo.url && demo.url.startsWith('http');
                                return (
                                    <div
                                        key={demo.id || idx}
                                        style={{ transitionDelay: `${idx * 60}ms` }}
                                        className="bg-white text-slate-900 border-2 border-slate-900 shadow-[6px_6px_0px_0px_rgba(37,99,235,1)] hover:-translate-y-1 transition-all reveal-fade-up flex flex-col justify-between overflow-hidden"
                                    >
                                        <div>
                                            <div className="px-4 py-2.5 bg-[#FAF6EE] border-b-2 border-slate-900 flex items-center justify-between">
                                                <div className="flex items-center gap-1.5">
                                                    <span className="w-2.5 h-2.5 rounded-full bg-slate-900"></span>
                                                    <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
                                                </div>
                                                {demo.industry && (
                                                    <span className="text-xs font-bold text-blue-600 uppercase">
                                                        {demo.industry}
                                                    </span>
                                                )}
                                            </div>
                                            <div className="p-6 sm:p-7 space-y-3">
                                                <div className="w-11 h-11 bg-blue-50 border-2 border-slate-900 flex items-center justify-center text-blue-600">
                                                    <IconComp size={22} />
                                                </div>
                                                <h3 className="text-xl font-display font-bold text-slate-900">
                                                    {demo.title}
                                                </h3>
                                                <p className="text-base text-slate-700 leading-relaxed">
                                                    {demo.description}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="px-6 sm:px-7 pb-6 sm:pb-7">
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
                                                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all flex items-center justify-center gap-2"
                                            >
                                                <span>Coba Demo</span>
                                                <ExternalLink size={16} />
                                            </a>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Interactive Mini-Sandbox (Data Contoh) */}
                    <div className="bg-white text-slate-900 border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(37,99,235,1)] reveal-fade-up overflow-hidden">
                        <div className="px-5 py-3.5 bg-[#FAF6EE] border-b-2 border-slate-900 flex flex-wrap items-center justify-between gap-3">
                            <span className="text-base font-bold text-slate-900">
                                Simulasi Interaktif (Data Contoh)
                            </span>
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { id: 'pos', label: 'Kasir POS' },
                                    { id: 'chat', label: 'Balas Cepat Order' },
                                    { id: 'blueprint', label: 'Pilih Modul' },
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setSandboxTab(tab.id)}
                                        className={`px-3.5 py-1.5 text-sm font-bold border-2 border-slate-900 cursor-pointer transition-all ${
                                            sandboxTab === tab.id
                                                ? 'bg-blue-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                                                : 'bg-white text-slate-900 hover:bg-slate-50'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="p-6 sm:p-8">
                            {sandboxTab === 'pos' && (
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                                    <div className="lg:col-span-7 space-y-4">
                                        <p className="text-base font-bold text-slate-900">
                                            Klik item contoh untuk menambahkan ke keranjang kasir:
                                        </p>
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                            {SANDBOX_MENU.map((item) => (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    onClick={() => addToCart(item)}
                                                    className="p-4 bg-[#FDFBF7] hover:bg-blue-50 border-2 border-slate-900 text-left shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] cursor-pointer transition-colors"
                                                >
                                                    <p className="text-base font-bold text-slate-900">{item.name}</p>
                                                    <p className="text-sm font-bold text-blue-600 mt-1 flex items-center justify-between">
                                                        <span>Rp {item.price.toLocaleString('id-ID')}</span>
                                                        <Plus size={16} />
                                                    </p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="lg:col-span-5 bg-[#FAF6EE] border-2 border-slate-900 p-5 space-y-4">
                                        <p className="text-base font-bold text-slate-900 border-b border-slate-900/20 pb-2">
                                            Keranjang Contoh
                                        </p>
                                        {cart.length > 0 ? (
                                            <div className="space-y-2.5">
                                                {cart.map((item) => (
                                                    <div key={item.id} className="flex items-center justify-between text-base">
                                                        <span>
                                                            {item.name} × {item.qty}
                                                        </span>
                                                        <div className="flex items-center gap-2 font-bold">
                                                            <span>Rp {(item.price * item.qty).toLocaleString('id-ID')}</span>
                                                            <button
                                                                type="button"
                                                                onClick={() => removeFromCart(item.id)}
                                                                aria-label={`Hapus ${item.name}`}
                                                                className="text-rose-600 cursor-pointer"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                                <button
                                                    type="button"
                                                    onClick={checkoutSample}
                                                    className="w-full mt-2 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] cursor-pointer"
                                                >
                                                    Simulasikan Bayar
                                                </button>
                                            </div>
                                        ) : (
                                            <p className="text-base text-slate-600">
                                                {receipt
                                                    ? `Struk contoh #${receipt.code} tercetak (Total Rp ${receipt.total.toLocaleString('id-ID')}).`
                                                    : 'Keranjang kosong. Pilih menu di sebelah kiri.'}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}

                            {sandboxTab === 'chat' && (
                                <div className="max-w-2xl mx-auto space-y-4">
                                    <div className="space-y-3 max-h-60 overflow-y-auto p-4 bg-[#FAF6EE] border-2 border-slate-900">
                                        {chatMessages.map((msg, i) => (
                                            <div
                                                key={i}
                                                className={`flex items-start gap-2.5 ${
                                                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                                                }`}
                                            >
                                                {msg.sender === 'ai' && (
                                                    <div className="w-8 h-8 bg-blue-600 text-white border border-slate-900 flex items-center justify-center shrink-0">
                                                        <Bot size={16} />
                                                    </div>
                                                )}
                                                <div
                                                    className={`px-4 py-2.5 border-2 border-slate-900 text-base max-w-md ${
                                                        msg.sender === 'user'
                                                            ? 'bg-blue-600 text-white'
                                                            : 'bg-white text-slate-900'
                                                    }`}
                                                >
                                                    {msg.text}
                                                </div>
                                                {msg.sender === 'user' && (
                                                    <div className="w-8 h-8 bg-white text-slate-900 border border-slate-900 flex items-center justify-center shrink-0">
                                                        <User size={16} />
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                    <form onSubmit={sendSampleChat} className="flex gap-2">
                                        <input
                                            type="text"
                                            value={chatInput}
                                            onChange={(e) => setChatInput(e.target.value)}
                                            placeholder='Coba ketik "kasir" atau "website"...'
                                            className="flex-1 px-4 py-3 bg-white border-2 border-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-blue-600"
                                        />
                                        <button
                                            type="submit"
                                            className="px-5 py-3 bg-blue-600 text-white font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center gap-2 cursor-pointer"
                                        >
                                            <Send size={18} />
                                            <span className="hidden sm:inline">Kirim</span>
                                        </button>
                                    </form>
                                </div>
                            )}

                            {sandboxTab === 'blueprint' && (
                                <div className="space-y-5">
                                    <p className="text-base font-bold text-slate-900">
                                        Pilih modul yang dibutuhkan untuk usaha Anda ({selectedModules.length} dipilih):
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {SANDBOX_MODULES.map((mod) => {
                                            const active = selectedModules.includes(mod.id);
                                            return (
                                                <button
                                                    key={mod.id}
                                                    type="button"
                                                    onClick={() => toggleModule(mod.id)}
                                                    className={`p-4 border-2 border-slate-900 text-left cursor-pointer transition-all ${
                                                        active
                                                            ? 'bg-blue-600 text-white shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]'
                                                            : 'bg-[#FDFBF7] text-slate-900 hover:bg-slate-50 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                                                    }`}
                                                >
                                                    <span className={`text-xs font-bold uppercase block ${active ? 'text-white/90' : 'text-blue-600'}`}>
                                                        {mod.group}
                                                    </span>
                                                    <span className="text-base font-bold block mt-1">{mod.name}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-900/15">
                                        <p className="text-base text-slate-700">
                                            Modul terpilih siap didiskusikan saat konsultasi.
                                        </p>
                                        <a
                                            href="#konsultasi"
                                            className="px-5 py-2.5 bg-blue-600 text-white text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                                        >
                                            Konsultasikan Modul Ini
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. STUDI KASUS (Disembunyikan di publik sampai [ISI: studi kasus asli] tersedia) */}
            {verifiedCaseStudy && (
                <section className="py-20 px-4 sm:px-6 bg-white border-b-2 border-slate-900 reveal-fade-up">
                    <div className="max-w-5xl mx-auto bg-[#FAF6EE] border-2 border-slate-900 p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-6">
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

            {/* 7. PROSES KERJA - Pinned Horizontal Scroll (Desktop) & Swipe Track (Mobile) */}
            <section
                ref={horizontalSectionRef}
                className="bg-white border-b-2 border-slate-900 lg:h-[220vh] relative"
            >
                <div className="lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-center py-20 lg:py-0 px-4 sm:px-6 overflow-hidden">
                    <div className="max-w-7xl mx-auto w-full space-y-10">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div className="max-w-2xl space-y-3">
                                <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                                    Proses Kerja
                                </span>
                                <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                                    4 Tahap Pengerjaan yang Jelas &amp; Terukur
                                </h2>
                            </div>
                            <div className="hidden lg:flex items-center gap-3">
                                <span className="text-sm font-bold text-slate-600">Geser ke bawah untuk melihat alur</span>
                                <div className="w-32 h-2.5 bg-[#FAF6EE] border border-slate-900 overflow-hidden">
                                    <div
                                        className="h-full bg-blue-600 transition-transform duration-75 origin-left"
                                        style={{ transform: `scaleX(${Math.max(0.15, horizontalProgress)})` }}
                                    ></div>
                                </div>
                            </div>
                        </div>

                        <div
                            ref={horizontalViewportRef}
                            className="overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory"
                        >
                            <div
                                ref={horizontalTrackRef}
                                className="flex lg:w-max gap-6 will-change-transform transition-transform duration-75 ease-out"
                                style={{
                                    transform: horizontalX > 0 ? `translate3d(-${horizontalX}px, 0, 0)` : undefined,
                                }}
                            >
                                {PROCESS_STEPS.map((item) => {
                                    const IconComp = item.icon;
                                    return (
                                        <div
                                            key={item.step}
                                            className="w-[84vw] sm:w-[330px] lg:w-[400px] shrink-0 snap-start bg-[#FDFBF7] border-2 border-slate-900 p-7 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between space-y-6 relative overflow-hidden"
                                        >
                                            <span className="absolute -bottom-4 right-3 text-8xl font-display font-bold text-slate-900/[0.04] select-none pointer-events-none" aria-hidden="true">
                                                {item.step}
                                            </span>
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <span className="px-3.5 py-1 bg-blue-600 text-white border border-slate-900 text-sm font-bold">
                                                        Tahap {item.step}
                                                    </span>
                                                    <div className="w-11 h-11 bg-white border-2 border-slate-900 flex items-center justify-center">
                                                        <IconComp size={22} className="text-slate-900" />
                                                    </div>
                                                </div>
                                                <h3 className="text-2xl font-display font-bold text-slate-900">
                                                    {item.title}
                                                </h3>
                                                <p className="text-base text-slate-700 leading-relaxed">
                                                    {item.desc}
                                                </p>
                                            </div>

                                            <ul className="space-y-2 pt-4 border-t-2 border-slate-900/10 text-sm font-medium text-slate-800">
                                                {item.outputs.map((out, oIdx) => (
                                                    <li key={oIdx} className="flex items-center gap-2">
                                                        <Check size={16} className="text-blue-600 shrink-0" />
                                                        <span>{out}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. PAKET (#penawaran) */}
            {packages && packages.length > 0 && (
                <section id="penawaran" className="py-20 px-4 sm:px-6 bg-[#FAF6EE] border-b-2 border-slate-900">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 reveal-fade-up">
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
                            {packages.slice(0, 3).map((pkg, idx) => (
                                <div
                                    key={pkg.id}
                                    style={{ transitionDelay: `${idx * 60}ms` }}
                                    className={`p-7 bg-white border-2 border-slate-900 flex flex-col justify-between space-y-6 reveal-fade-up hover:-translate-y-1 transition-all relative ${
                                        pkg.is_popular
                                            ? 'shadow-[7px_7px_0px_0px_rgba(37,99,235,1)]'
                                            : 'shadow-[5px_5px_0px_0px_rgba(15,23,42,1)]'
                                    }`}
                                >
                                    <div className="space-y-5">
                                        <div>
                                            {pkg.is_popular && (
                                                <span className="inline-block mb-2 px-3 py-1 bg-blue-600 text-white text-sm font-bold border border-slate-900">
                                                    Paling Banyak Dipilih
                                                </span>
                                            )}
                                            <h3 className="text-2xl font-display font-bold text-slate-900">
                                                {pkg.name}
                                            </h3>
                                            <p className="text-base text-slate-600 mt-1">
                                                {pkg.tagline}
                                            </p>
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
                                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Halo INXDVI, saya tertarik konsultasi paket ${pkg.name}.`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => {
                                            trackPixelEvent('Lead', { content_name: pkg.name });
                                            trackGaEvent('click_package', { package_name: pkg.name });
                                        }}
                                        className={`block w-full py-3.5 px-4 text-center text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all ${
                                            pkg.is_popular
                                                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                                : 'bg-white hover:bg-slate-50 text-slate-900'
                                        }`}
                                    >
                                        Tanya Paket {pkg.name}
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 9. FAQ */}
            <section className="py-20 px-4 sm:px-6 bg-white border-b-2 border-slate-900">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center space-y-3 mb-12 reveal-fade-up">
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
                                className="bg-[#FDFBF7] border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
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
                                {activeFaq === i && (
                                    <div className="p-5 pt-0 text-base text-slate-700 leading-relaxed border-t border-slate-900/10">
                                        <p className="pt-4">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 10. AJAKAN PENUTUP & FORM 3 ISIAN (#konsultasi) */}
            <section id="konsultasi" className="py-20 px-4 sm:px-6 bg-[#FAF6EE] retro-dots">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-5 space-y-5 reveal-fade-up">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Mulai Diskusi
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                            Siap Bikin Bisnismu Lebih Mudah Dapat Order?
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                            Isi form singkat di samping atau langsung chat via WhatsApp. Kami bantu petakan solusi yang paling pas untuk tahap bisnis Anda saat ini.
                        </p>
                        <ul className="space-y-2.5 text-base font-medium text-slate-800">
                            <li className="flex items-center gap-2.5">
                                <Check size={18} className="text-blue-600 shrink-0" />
                                <span>Konsultasi awal gratis tanpa kewajiban</span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Check size={18} className="text-blue-600 shrink-0" />
                                <span>Rekomendasi modul sesuai kebutuhan nyata</span>
                            </li>
                        </ul>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                                trackPixelEvent('Contact', { position: 'closing_cta' });
                                trackGaEvent('whatsapp_click', { position: 'closing_cta' });
                            }}
                            className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-900 text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all"
                        >
                            <MessageSquare size={18} className="text-blue-600" />
                            <span>Chat Langsung via WhatsApp</span>
                        </a>
                    </div>

                    <div className="lg:col-span-7 bg-white border-2 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] reveal-fade-up overflow-hidden">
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
