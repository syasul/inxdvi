export function trackPixelEvent(eventName, data = {}) {
    if (import.meta.env.DEV) {
        console.log(`%c[Meta Pixel] Event: ${eventName}`, 'color: #1877f2; font-weight: bold;', data);
    }

    if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', eventName, data);
    }
}

/**
 * Send non-PII event to existing GA4 gtag instance.
 */
export function trackGaEvent(eventName, params = {}) {
    const safeParams = {
        ...params,
        page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    };

    if (import.meta.env.DEV) {
        console.log(`%c[GA4] Event: ${eventName}`, 'color: #059669; font-weight: bold;', safeParams);
    }

    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', eventName, safeParams);
    }
}
