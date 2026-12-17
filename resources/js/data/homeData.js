export const HERO_MOCKUPS = [
    {
        id: 'mockup-web',
        label: 'Website Bisnis',
        caption: 'Halaman resmi bisnis dengan alur order rapi ke WhatsApp & form.',
        image: '/images/hero_workspace.webp',
        width: 1024,
        height: 1024,
    },
    {
        id: 'mockup-pos',
        label: 'Aplikasi Kasir',
        caption: 'Catat transaksi cepat dan stok barang berkurang otomatis.',
        image: '/images/og-inxdvi.png',
        width: 1200,
        height: 630,
    },
    {
        id: 'mockup-dash',
        label: 'Dashboard Owner',
        caption: 'Pantau ringkasan order harian & performa usaha dalam satu layar.',
        image: '/images/hero_workspace.webp',
        width: 1024,
        height: 1024,
    },
    {
        id: 'mockup-wa',
        label: 'Integrasi WhatsApp',
        caption: 'Tombol konsultasi kontekstual sesuai halaman atau demo.',
        image: '/images/og-inxdvi.png',
        width: 1200,
        height: 630,
    },
    {
        id: 'mockup-seo',
        label: 'Fondasi SEO',
        caption: 'Struktur heading, canonical, sitemap, dan schema siap indeks Google.',
        image: '/images/hero_workspace.webp',
        width: 1024,
        height: 1024,
    },
    {
        id: 'mockup-mobile',
        label: 'Mobile-First 360px',
        caption: 'Nyaman dibuka dari HP maupun desktop tanpa geser ke samping.',
        image: '/images/og-inxdvi.png',
        width: 1200,
        height: 630,
    },
];

export const DEFAULT_PROBLEMS = [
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

export const DEFAULT_SOLUTIONS = [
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
        preview: '/images/hero_workspace.webp',
    },
    {
        title: 'Fondasi SEO & Performa Cepat',
        desc: 'Struktur halaman ramah mesin pencari, mobile-friendly, dan cepat dibuka agar usaha Anda lebih mudah ditemukan di Google.',
        tag: 'Menjawab Sulit Ditemukan',
        preview: '/images/hero_workspace.webp',
    },
];

export const PROCESS_STEPS = [
    {
        step: '01',
        title: 'Konsultasi',
        desc: 'Diskusi kebutuhan bisnis, alur operasional, dan target yang ingin dicapai sebelum mulai membangun.',
        outputs: ['Pemetaan masalah & alur user', 'Daftar fitur prioritas', 'Estimasi biaya & jadwal'],
    },
    {
        step: '02',
        title: 'Desain',
        desc: 'Penyusunan struktur halaman, alur pengguna, dan tampilan antarmuka agar mudah dipakai tim Anda.',
        outputs: ['Struktur navigasi & tata letak', 'Pratinjau tampilan mobile & desktop', 'Revisi desain sebelum coding'],
    },
    {
        step: '03',
        title: 'Pembangunan',
        desc: 'Pengembangan website atau aplikasi beserta pengujian menyeluruh di perangkat mobile dan desktop.',
        outputs: ['Pengembangan modul sesuai paket', 'Uji form, link, & performa', 'Simulasi alur dengan data contoh'],
    },
    {
        step: '04',
        title: 'Serah Terima',
        desc: 'Peluncuran sistem, panduan penggunaan untuk tim Anda, serta penyerahan akses penuh.',
        outputs: ['Deploy ke domain resmi Anda', 'Panduan penggunaan untuk tim', 'Penyerahan akses & source code'],
    },
];

export const DEFAULT_FAQS = [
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

export const SAMPLE_POS_PRODUCTS = [
    { id: 1, name: 'Kopi Susu Aren', category: 'Minuman', price: 22000 },
    { id: 2, name: 'Matcha Latte', category: 'Minuman', price: 28000 },
    { id: 3, name: 'Americano Dingin', category: 'Minuman', price: 18000 },
    { id: 4, name: 'Roti Bakar Keju', category: 'Makanan', price: 25000 },
    { id: 5, name: 'Croissant Cokelat', category: 'Makanan', price: 24000 },
    { id: 6, name: 'Paket Hemat Pagi', category: 'Bundling', price: 39000 },
];

export const SAMPLE_CHAT_PROMPTS = [
    {
        prompt: 'Pesan Kopi Susu Aren 2 gelas',
        reply: 'Baik! 2x Kopi Susu Aren (Rp 44.000) tercatat. Mau diambil di toko atau kirim ke alamat?',
    },
    {
        prompt: 'Apakah stok Matcha Latte masih ada?',
        reply: 'Stok Matcha Latte tersedia. Order Anda bisa langsung masuk ke rekap kasir otomatis.',
    },
    {
        prompt: 'Minta rekap order hari ini',
        reply: 'Ringkasan order contoh hari ini sudah tersedia di tab Dashboard dan siap diekspor.',
    },
];
