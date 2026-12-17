@extends('layouts.client')

@section('title', 'Demo Aplikasi Live — INXDVI')
@section('meta_description', 'Coba langsung contoh sistem kasir, dashboard operasional, dan website bisnis rancangan tim INXDVI menggunakan data contoh.')
@section('canonical', url('/demo'))

@section('content')
    <div id="root" data-page="demo" data-props="{{ json_encode([
        'appDemos' => $appDemos,
        'settings' => $settings ?? []
    ]) }}">
        <main class="max-w-6xl mx-auto px-6 py-16 space-y-8">
            <h1>Demo Aplikasi Live</h1>
            <p>Coba langsung contoh aplikasi kasir, dashboard admin, dan website bisnis menggunakan data contoh sebelum memulai proyek.</p>
            @foreach($appDemos as $demo)
                <article>
                    <h2>{{ $demo->title }}</h2>
                    <p>{{ $demo->description }}</p>
                </article>
            @endforeach
        </main>
    </div>
@endsection
