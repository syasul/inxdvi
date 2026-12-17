import './bootstrap';
import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import SessionLoader from './components/effects/SessionLoader';

const Home = lazy(() => import('./pages/Home'));
const Demo = lazy(() => import('./pages/Demo'));
const BlogIndex = lazy(() => import('./pages/BlogIndex'));
const BlogShow = lazy(() => import('./pages/BlogShow'));

const container = document.getElementById('root');

if (container) {
    const page = container.getAttribute('data-page');
    let props = {};
    try {
        props = JSON.parse(container.getAttribute('data-props') || '{}');
    } catch (e) {
        console.error('Failed to parse page props:', e);
    }

    const root = createRoot(container);

    root.render(
        <HelmetProvider>
            <MotionConfig reducedMotion="user">
                <SessionLoader />
                <Suspense
                    fallback={
                        <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center">
                            <span className="text-2xl font-display font-bold text-slate-900">
                                INXDVI<span className="text-blue-600">.</span>
                            </span>
                        </div>
                    }
                >
                    {page === 'home' && <Home {...props} />}
                    {page === 'demo' && <Demo {...props} />}
                    {page === 'blog-index' && <BlogIndex {...props} />}
                    {page === 'blog-show' && <BlogShow {...props} />}
                    {page !== 'home' && page !== 'demo' && page !== 'blog-index' && page !== 'blog-show' && (
                        <div className="p-8 text-center text-red-500">Unknown page component: {page}</div>
                    )}
                </Suspense>
            </MotionConfig>
        </HelmetProvider>
    );
}
