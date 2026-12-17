@extends('layouts.client')

@section('title', $article->title . ' — INXDVI')
@section('meta_description', $article->excerpt ?: 'Baca panduan lengkap mengenai ' . $article->title . ' di blog INXDVI.')
@section('canonical', route('client.blog.show', $article->slug))
@section('og_type', 'article')
@section('og_image', $article->image_url ?: asset('images/og-inxdvi.png'))

@push('structured_data')
<script type="application/ld+json">
{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'Article',
    'headline' => $article->title,
    'description' => $article->excerpt ?: $article->title,
    'image' => [$article->image_url ?: asset('images/og-inxdvi.png')],
    'datePublished' => optional($article->published_at ?? $article->created_at)->toAtomString(),
    'dateModified' => optional($article->updated_at)->toAtomString(),
    'author' => [
        '@type' => 'Person',
        'name' => $article->author_name ?: 'Tim INXDVI',
    ],
    'publisher' => [
        '@type' => 'Organization',
        'name' => 'INXDVI',
        'logo' => [
            '@type' => 'ImageObject',
            'url' => asset('images/logo_transparent1.webp'),
        ],
    ],
    'mainEntityOfPage' => [
        '@type' => 'WebPage',
        '@id' => route('client.blog.show', $article->slug),
    ],
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}
</script>
@endpush

@section('content')
    <div id="root" data-page="blog-show" data-props="{{ json_encode([
        'article' => $article,
        'recentArticles' => $recentArticles,
        'settings' => $settings ?? []
    ]) }}">
        <main class="max-w-4xl mx-auto px-6 py-16 space-y-6">
            <article>
                <h1>{{ $article->title }}</h1>
                @if($article->excerpt)
                    <p>{{ $article->excerpt }}</p>
                @endif
                <div>{!! $article->content !!}</div>
            </article>
        </main>
    </div>
@endsection
