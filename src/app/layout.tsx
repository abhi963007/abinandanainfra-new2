import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { WebflowScripts } from '@/components/WebflowScripts';
import '@fontsource/italiana/400.css';
import '@fontsource-variable/figtree/index.css';
import './globals.css';
import './page-width.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://abinandanainfra.com'),
  title: {
    default: 'Abhinandana Infra Realty LLP | Top Builders in Hyderabad',
    template: '%s | Abhinandana Infra Realty LLP',
  },
  description:
    'Abhinandana Infra Realty LLP — residential and commercial real estate developers in Hyderabad. Sunshine your dreams: 40+ projects delivered since 2005, with villas, apartments and commercial spaces at Velimela, Kollur and Manikonda.',
  keywords:
    'Abhinandana Infra Realty LLP, Abhinandana Infra, Abinandana Infra, Vrinda Villas, Skylark-1 Apartments, Emerald Mall Manikonda, villas in Kollur, apartments in Velimela, builders in Hyderabad',
  openGraph: {
    title: 'Abhinandana Infra Realty LLP | Top Builders in Hyderabad',
    description:
      'Residential and commercial developers in Hyderabad: villas, apartments and commercial spaces by Abhinandana Infra.',
    images: ['/images/brand/og-image.jpg'],
    siteName: 'Abhinandana Infra Realty LLP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abhinandana Infra Realty LLP | Top Builders in Hyderabad',
    description:
      'Residential and commercial developers in Hyderabad: villas, apartments and commercial spaces by Abhinandana Infra.',
  },
  icons: {
    icon: [{ url: '/images/brand/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/images/brand/favicon.svg' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const WEBFLOW_CRITICAL_CSS = `
  .w-webflow-badge {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }

  html.w-mod-js:not(.w-mod-ix3):is([data-animate="marquee-ltr"]) {
    visibility: hidden !important;
  }

  html.w-mod-js:not(.w-mod-ix3):is([data-animate="marquee-ltr"]) * {
    visibility: hidden !important;
  }

  html.w-mod-js:not(.w-mod-ix3):is([data-animate="counter-slide-in-up"]) {
    visibility: hidden !important;
  }

  html.w-mod-js:not(.w-mod-ix3):is([data-animate="counter-slide-in-up"]) * {
    visibility: hidden !important;
  }

  html.w-mod-js:not(.w-mod-ix3):is([data-animate="service-zoom-in"]) {
    visibility: hidden !important;
  }

  html.w-mod-js:not(.w-mod-ix3):is([data-animate="service-zoom-in"]) * {
    visibility: hidden !important;
  }

  html.w-mod-js:not(.w-mod-ix3):is([data-animate="property-slide-in-up"]) {
    visibility: hidden !important;
  }

  html.w-mod-js:not(.w-mod-ix3):is([data-animate="property-slide-in-up"]) * {
    visibility: hidden !important;
  }

  html.w-mod-js:not(.w-mod-ix3):is([data-animate="rotate-text"]) {
    visibility: hidden !important;
  }

  html.w-mod-js:not(.w-mod-ix3):is([data-animate="rotate-text"]) * {
    visibility: hidden !important;
  }

  html.w-mod-js:not(.w-mod-ix3) :is([data-animate="marquee-ltr"], [data-wf-target*='["69e231c0aededb9fade4ee77","074afc28-3656-d9af-bc20-c5720d3df9ee"]'], [data-wf-target*='["69e231c0aededb9fade4ee77","074afc28-3656-d9af-bc20-c5720d3df9f0"]'], [data-wf-target*='["69e231c0aededb9fade4ee77","2b0cd6f7-fca4-81cd-adb1-b7df6e2a2732"]'], [data-animate="slide-image"], [data-animate="counter-slide-in-up"], [data-wf-target*='["69e231c0aededb9fade4ee77","2643e822-f8d0-a42c-b4fe-78c38b13f116"]'] .hero-rating-wrap, .faq-dropdown .faq-list, .faq-dropdown .faq-icon.plus, :is(.primary-button, .primary-button) .primary-button-text, :is(.primary-button, .primary-button) .primary-button-text-hover, :is(.primary-button, .primary-button) .primary-button-arrow, :is(.primary-button, .primary-button) .primary-button-arrow-hover, .counter.one, .counter.two, [data-animate="service-zoom-in"], .blog-box, .team-block, [data-animate="property-slide-in-up"], .section-title-box .subtitle-box, .section-title-box .section-title, .section-title-box .section-text, :is(.header-menu-link, .header-menu-link) .header-menu, :is(.header-menu-link, .header-menu-link) .header-menu-hover, [data-wf-component-id="2c7e47dd-5125-7db6-2595-21bab4d49997"]:is(.page-title), [data-wf-component-id="2c7e47dd-5125-7db6-2595-21bab4d49997"] :is(.page-title), [data-wf-component-id="2c7e47dd-5125-7db6-2595-21bab4d49997"]:is(.page-text), [data-wf-component-id="2c7e47dd-5125-7db6-2595-21bab4d49997"] :is(.page-text), .section-subtitle, .video-vh-box .video-image, .video-vh-box .video-text._1, .video-vh-box .video-text._2, .hero-title, .hero-text, .hero-btn, .cat-box, [data-animate="rotate-text"], [data-wf-target*='["69e231c0aededb9fade4ee77","f00c2ffd-9556-fe9e-17c4-08d533cbf212"]'], .property-box-two .property-image, .about-section.pb-zero .about-image) {
    visibility: hidden !important;
  }
`;

const WEBFLOW_MOD_JS = `
  !function(o,c){var n=c.documentElement,t=" w-mod-";if(!n.className.includes(t+"js"))n.className+=t+"js";if(("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&!n.className.includes(t+"touch"))n.className+=t+"touch"}(window,document);
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      data-wf-page="69e231c0aededb9fade4ee77"
      data-wf-site="69e231c0aededb9fade4ee76"
      lang="en"
      className=" w-mod-js"
      suppressHydrationWarning
    >
      <head>
        <link href="https://cdn.prod.website-files.com" rel="preconnect" crossOrigin="anonymous" />
        <style dangerouslySetInnerHTML={{ __html: WEBFLOW_CRITICAL_CSS }} />
      </head>
      <body suppressHydrationWarning>
        <Script id="webflow-mod-js" strategy="beforeInteractive">
          {WEBFLOW_MOD_JS}
        </Script>
        <div id="root" className="page-wrapper">
          {children}
        </div>
        <WebflowScripts />
      </body>
    </html>
  );
}
