@extends('layouts.client')

@section('title', 'Blog & Wawasan Bisnis — INXDVI')
@section('meta_description', 'Panduan biaya pembuatan aplikasi, tips operasional bisnis, dan insight digitalisasi usaha dari INXDVI.')
@section('canonical', url('/blog'))

@section('content')
    <div id="root" data-page="blog-index" data-props="{{ json_encode([
        'articles' => $articles,
        'settings' => $settings ?? []
    ]) }}">
        <main class="max-w-6xl mx-auto px-6 py-16 space-y-8">
            <h1>Blog &amp; Wawasan Bisnis</h1>
            <p>Pelajari perencanaan biaya aplikasi, tips operasional bisnis, dan panduan sistem digital untuk usaha Anda.</p>
            @foreach($articles as $item)
                <article>
                    <h2><a href="{{ route('client.blog.show', $item->slug) }}">{{ $item->title }}</a></h2>
                    <p>{{ $item->excerpt }}</p>
                </article>
            @endforeach
        </main>
    </div>
@endsection
