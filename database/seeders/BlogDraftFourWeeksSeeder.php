<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\User;
use Illuminate\Database\Seeder;

class BlogDraftFourWeeksSeeder extends Seeder
{
    public function run(): void
    {
        $userId = User::value('id') ?? 1;
        $drafts = [
            [
                'title' => 'Berapa biaya membuat aplikasi kasir, dan apa yang memengaruhinya?',
                'slug' => 'berapa-biaya-membuat-aplikasi-kasir-dan-faktor-penentunya',
                'category' => 'Biaya & Perencanaan',
                'read_time_min' => 4,
                'author_name' => 'Tim INXDVI',
                'status' => 'draft',
                'excerpt' => 'Panduan memahami komponen biaya pembuatan aplikasi kasir agar pemilik usaha bisa menyusun anggaran yang tepat sebelum memulai proyek.',
                'content' => <<<'HTML'
<p>Banyak pemilik usaha menanyakan berapa biaya membuat aplikasi kasir sebelum memulai digitalisasi toko atau outlet. Jawabannya bergantung pada ruang lingkup kebutuhan operasional masing-masing usaha.</p>
<h2>Faktor Utama yang Memengaruhi Biaya Aplikasi Kasir</h2>
<h3>1. Jumlah Fitur &amp; Modul</h3>
<p>Aplikasi kasir dasar umumnya mencakup pencatatan transaksi, cetak struk, dan ringkasan harian. Biayanya berbeda jika Anda membutuhkan manajemen stok bahan baku, multi-cabang, hak akses kasir, atau integrasi akuntansi.</p>
<h3>2. Platform yang Digunakan</h3>
<p>Sistem berbasis web (dapat dibuka dari browser laptop atau tablet) memiliki struktur pengerjaan yang berbeda dengan aplikasi native Android/iOS khusus atau integrasi perangkat keras tertentu.</p>
<h3>3. Kustomisasi Alur Kerja &amp; Integrasi</h3>
<p>Jika usaha Anda memiliki alur diskon khusus, sistem komisi karyawan, atau perlu terhubung ke notifikasi WhatsApp dan payment gateway, komponen ini turut menentukan estimasi pengerjaan.</p>
<h2>Langkah Praktis Sebelum Meminta Penawaran</h2>
<ul>
    <li>Catat alur transaksi harian dari pelanggan datang hingga laporan tutup kasir.</li>
    <li>Pisahkan fitur yang wajib ada di awal dan fitur tambahan untuk tahap berikutnya.</li>
    <li>Coba contoh sistem kasir terlebih dahulu agar gambaran kebutuhannya lebih konkret.</li>
</ul>
HTML,
            ],
            [
                'title' => '5 tanda rekap manual sudah menghambat bisnis',
                'slug' => '5-tanda-rekap-manual-sudah-menghambat-bisnis',
                'category' => 'Tips Operasional Bisnis',
                'read_time_min' => 4,
                'author_name' => 'Tim INXDVI',
                'status' => 'draft',
                'excerpt' => 'Kenali lima sinyal operasional ketika pencatatan manual mulai memakan waktu, memicu selisih stok, dan memperlambat pengambilan keputusan.',
                'content' => <<<'HTML'
<p>Di awal merintis usaha, mencatat order di buku atau spreadsheet terasa cukup. Namun seiring bertambahnya transaksi, cara manual sering menjadi sumber kebocoran waktu dan kesalahan pencatatan.</p>
<h2>1. Tutup Kasir Selalu Memakan Waktu Lama</h2>
<p>Jika staf harus mencocokkan nota, mutasi transfer, dan uang tunai berulang kali setiap malam, artinya alur pencatatan belum berjalan otomatis.</p>
<h2>2. Stok Fisik Sering Tidak Cocok dengan Catatan</h2>
<p>Barang cepat habis tanpa peringatan, atau sebaliknya menumpuk karena data penjualan dan gudang tidak terhubung secara langsung.</p>
<h2>3. Order Pelanggan Tercecer di Chat</h2>
<p>Ketika pesanan masuk lewat beberapa admin atau chat pribadi tanpa sistem pencatatan terpusat, risiko pesanan terlewat meningkat.</p>
<h2>4. Sulit Melihat Laporan Tanpa Menunggu Rekap</h2>
<p>Pemilik usaha harus menunggu akhir minggu atau akhir bulan hanya untuk mengetahui produk mana yang paling laku dan berapa margin bersihnya.</p>
<h2>5. Karyawan Baru Butuh Waktu Lama untuk Paham Alur</h2>
<p>Prosedur manual yang bergantung pada ingatan satu orang membuat bisnis sulit didelegasikan saat ingin membuka cabang baru.</p>
HTML,
            ],
            [
                'title' => 'Website atau marketplace: mana yang didahulukan?',
                'slug' => 'website-atau-marketplace-mana-yang-didahulukan',
                'category' => 'Biaya & Perencanaan',
                'read_time_min' => 4,
                'author_name' => 'Tim INXDVI',
                'status' => 'draft',
                'excerpt' => 'Perbandingan fungsi website resmi dan marketplace agar Anda bisa menentukan prioritas sesuai model bisnis dan target pelanggan.',
                'content' => <<<'HTML'
<p>Pemilik usaha sering bimbang antara fokus berjualan di marketplace atau membangun website sendiri terlebih dahulu. Keduanya memiliki peran yang berbeda dalam perjalanan pelanggan.</p>
<h2>Kapan Marketplace Lebih Tepat Didahulukan</h2>
<p>Untuk produk ritel yang sudah memiliki pencarian tinggi di marketplace, berjualan di sana membantu validasi pasar awal karena trafik pembeli sudah tersedia.</p>
<h2>Kapan Website Resmi Menjadi Prioritas</h2>
<p>Jika Anda menjual jasa, produk B2B, paket custom, atau ingin membangun kepercayaan merek jangka panjang tanpa perang harga di etalase yang sama dengan kompetitor, website resmi jauh lebih efektif.</p>
<h2>Kombinasi Keduanya</h2>
<ul>
    <li>Gunakan marketplace untuk menjangkau pembeli baru yang mencari produk spesifik.</li>
    <li>Gunakan website resmi sebagai pusat informasi bisnis, katalog lengkap, dan jalur order langsung ke WhatsApp atau sistem internal Anda.</li>
</ul>
HTML,
            ],
            [
                'title' => 'Cara memilih jasa pembuatan aplikasi tanpa salah langkah',
                'slug' => 'cara-memilih-jasa-pembuatan-aplikasi-tanpa-salah-langkah',
                'category' => 'Tips Operasional Bisnis',
                'read_time_min' => 4,
                'author_name' => 'Tim INXDVI',
                'status' => 'draft',
                'excerpt' => 'Panduan mengevaluasi vendor pengembang website dan aplikasi mulai dari kejelasan proses kerja, uji demo, hingga hak kepemilikan kode.',
                'content' => <<<'HTML'
<p>Memilih mitra pengembangan aplikasi bukan hanya soal mencari penawaran termurah, tetapi memastikan sistem yang dibangun benar-benar dipakai oleh tim Anda dan mudah dirawat.</p>
<h2>1. Cek Contoh Sistem atau Demo Nyata</h2>
<p>Pastikan Anda bisa melihat contoh antarmuka atau mencoba demo aplikasi yang pernah dibuat agar memahami standar kualitas kerjanya.</p>
<h2>2. Pastikan Proses Kerja Bertahap dan Transparan</h2>
<p>Tanyakan tahapan mulai dari konsultasi kebutuhan, persetujuan desain, pengembangan, uji coba, hingga serah terima.</p>
<h2>3. Tanyakan Kepemilikan Kode Sumber dan Data</h2>
<p>Sebelum proyek dimulai, sepakati secara jelas siapa pemilik source code, domain, server, dan database setelah proyek dilunasi.</p>
<h2>4. Perjelas Ketentuan Revisi dan Pemeliharaan</h2>
<p>Ketahui batasan revisi di setiap tahap serta dukungan perbaikan bug setelah aplikasi resmi digunakan.</p>
HTML,
            ],
        ];

        foreach ($drafts as $draft) {
            $draft['user_id'] = $userId;
            Article::updateOrCreate(
                ['slug' => $draft['slug']],
                $draft
            );
        }
    }
}
