@extends('layouts.client')

@section('title', 'INXDVI — Web & Aplikasi untuk Bisnismu')
@section('meta_description', 'Web dan aplikasi yang bikin bisnismu lebih gampang dapat order. Jasa pembuatan website, aplikasi kasir, dan sistem custom dari INXDVI.')
@section('canonical', url('/'))

@section('content')
    <div id="root" data-page="home" data-props="{{ json_encode([
        'services' => $services,
        'portfolios' => $portfolios,
        'articles' => $articles,
        'faqs' => $faqs,
        'packages' => $packages,
        'testimonials' => $testimonials,
        'siteStats' => $siteStats,
        'appDemos' => $appDemos,
        'settings' => $settings ?? [],
        'homeContents' => $homeContents ?? []
    ]) }}">
        <header class="max-w-7xl mx-auto px-6 py-12">
            <nav aria-label="Navigasi Utama" class="flex flex-wrap gap-6 mb-10 text-base font-bold">
                <a href="{{ url('/') }}">Beranda</a>
                <a href="{{ url('/#masalah') }}">Masalah</a>
                <a href="{{ url('/#solusi') }}">Solusi</a>
                <a href="{{ url('/#penawaran') }}">Paket</a>
                <a href="{{ url('/demo') }}">Demo</a>
                <a href="{{ url('/blog') }}">Blog</a>
            </nav>
            <h1>Web &amp; aplikasi yang bikin bisnismu lebih gampang dapat order</h1>
            <p>Kami membantu bisnis membangun website, aplikasi kasir, dan sistem operasional custom agar order masuk lebih rapi dan mudah dipantau.</p>
        </header>
        <main class="max-w-7xl mx-auto px-6 pb-16 space-y-12">
            <section id="masalah">
                <h2>Masalah yang Sering Dihadapi Pemilik Usaha</h2>
                <ul>
                    <li>Order tercecer di chat sehingga calon pembeli lama dibalas atau terlewat.</li>
                    <li>Rekap manual membuat pencatatan penjualan dan stok rawan selisih.</li>
                    <li>Bisnis sulit ditemukan secara online saat calon pelanggan mencari di Google.</li>
                </ul>
            </section>
            <section id="solusi">
                <h2>Solusi Website &amp; Aplikasi</h2>
                @foreach($services as $service)
                    <article>
                        <h3>{{ $service->title }}</h3>
                        <p>{{ $service->description }}</p>
                    </article>
                @endforeach
            </section>
            <section id="konsultasi">
                <h2>Konsultasi Gratis</h2>
                <p>Diskusikan kebutuhan website atau aplikasi bisnismu bersama tim INXDVI.</p>
            </section>
        </main>
    </div>
@endsection
