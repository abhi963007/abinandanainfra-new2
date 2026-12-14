import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { WebflowScripts } from '@/components/WebflowScripts';
import './globals.css';
import './page-width.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://saanviproperties.com'),
  title: {
    default: 'Saanvi Infra Properties — Luxury Residential Spaces in Kokapet & Narsingi',
    template: '%s | Saanvi Infra Properties',
  },
  description:
    'Saanvi Infra Properties — Trust, It’s What We Build. 14+ years, 20+ delivered residential projects, and ongoing signature apartments led by Saanvi Altius in Kokapet, Narsingi & Manchirevula, West Hyderabad.',
  keywords:
    'Saanvi Infra Properties, Saanvi Altius, 3 BHK Apartments in Kokapet, Luxury Apartments in Narsingi, Saanvi Avigna, Saanvi Altrix, Saanvi Anvaya, Saanvi Antalya, Saanvi Arena, Hyderabad Real Estate',
  openGraph: {
    title: 'Saanvi Infra Properties — Luxury Residential Spaces in Kokapet & Narsingi',
    description:
      'Explore TG-RERA registered luxury 3 BHK apartments in Kokapet, Narsingi & Manchirevula by Saanvi Infra Properties.',
    images: ['/images/saanvi/brand/saanvi-properties-web-logo.jpg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saanvi Infra Properties — Luxury Residential Spaces in Kokapet & Narsingi',
    description:
      'Explore TG-RERA registered luxury 3 BHK apartments in Kokapet, Narsingi & Manchirevula by Saanvi Infra Properties.',
  },
  icons: {
    icon: [
      { url: '/images/saanvi/brand/saanvi-favicon.svg', type: 'image/svg+xml' },
      { url: '/images/saanvi/brand/cropped-fav-icon.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/images/saanvi/brand/cropped-fav-icon.png', sizes: '180x180' }],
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
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link href="https://fonts.gstatic.com" rel="preconnect" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800&family=Cinzel+Decorative:wght@400;700&family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:wght@500;600&family=Cormorant+SC:wght@300;400;500;600&family=Lato:wght@300;400;700&family=Limelight&family=Michroma&family=Montserrat:wght@400;500&display=swap"
          rel="stylesheet"
        />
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
