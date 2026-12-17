<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'INXDVI — Jasa Pembuatan Website & Aplikasi')</title>
    <meta name="description" content="@yield('meta_description', 'Web dan aplikasi yang bikin bisnismu lebih gampang dapat order. Jasa pembuatan website, aplikasi kasir, dan sistem custom untuk bisnis Anda.')">
    <link rel="canonical" href="@yield('canonical', url()->current())">
    <link rel="icon" type="image/webp" href="{{ asset('images/logo_transparent1.webp') }}">
    <link rel="sitemap" type="application/xml" title="Sitemap" href="{{ url('/sitemap.xml') }}">

    <!-- Open Graph -->
    <meta property="og:type" content="@yield('og_type', 'website')">
    <meta property="og:site_name" content="INXDVI">
    <meta property="og:title" content="@yield('title', 'INXDVI — Jasa Pembuatan Website & Aplikasi')">
    <meta property="og:description" content="@yield('meta_description', 'Web dan aplikasi yang bikin bisnismu lebih gampang dapat order. Jasa pembuatan website, aplikasi kasir, dan sistem custom untuk bisnis Anda.')">
    <meta property="og:url" content="@yield('canonical', url()->current())">
    <meta property="og:image" content="@yield('og_image', asset('images/og-inxdvi.png'))">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="@yield('title', 'INXDVI — Jasa Pembuatan Website & Aplikasi')">
    <meta name="twitter:description" content="@yield('meta_description', 'Web dan aplikasi yang bikin bisnismu lebih gampang dapat order. Jasa pembuatan website, aplikasi kasir, dan sistem custom untuk bisnis Anda.')">
    <meta name="twitter:image" content="@yield('og_image', asset('images/og-inxdvi.png'))">

    <!-- Structured Data: Organization -->
    <script type="application/ld+json">
    {!! json_encode([
        '@context' => 'https://schema.org',
        '@type' => 'Organization',
        'name' => 'INXDVI',
        'url' => url('/'),
        'logo' => asset('images/logo_transparent1.webp'),
        'email' => $settings['email'] ?? 'support@inxdvi.com',
        'contactPoint' => [
            '@type' => 'ContactPoint',
            'telephone' => '+' . ($settings['whatsapp_number'] ?? '6281330012100'),
            'contactType' => 'customer service',
            'areaServed' => 'ID',
            'availableLanguage' => ['Indonesian'],
        ],
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}
    </script>
    @stack('structured_data')

    <!-- Clash Display & Satoshi Fonts from Fontshare -->
    <link rel="preconnect" href="https://api.fontshare.com" crossorigin>
    <link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&f[]=clash-display@600,700&display=swap" rel="stylesheet">

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])

    @if(config('services.meta.pixel_id'))
    <!-- Meta Pixel Code -->
    <script>
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', '{{ config('services.meta.pixel_id') }}');
      fbq('track', 'PageView');
    </script>
    <noscript>
      <img height="1" width="1" style="display:none"
        src="https://www.facebook.com/tr?id={{ config('services.meta.pixel_id') }}&ev=PageView&noscript=1" />
    </noscript>
    <!-- End Meta Pixel Code -->
    @endif

    @if(config('services.google.analytics_id'))
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id={{ config('services.google.analytics_id') }}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', '{{ config('services.google.analytics_id') }}');
    </script>
    @endif
</head>
<body class="bg-[#FDFBF7] text-slate-900 text-base antialiased selection:bg-blue-500/20 selection:text-blue-600 overflow-x-hidden">
    @yield('content')
</body>
</html>
