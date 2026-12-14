'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import './home-why-choose.css';

const IMG = '/images/saanvi/projects/saanvi-altius';

const PILLARS: {
  num: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  cta: string;
  href: string;
  /** Show the whole image (no cropping) once the panel is open; a blurred copy fills the extra space. */
  fullFrame?: boolean;
}[] = [
  {
    num: '01',
    title: 'Strategic Location',
    text: 'Thoughtfully chosen addresses in Kokapet, Narsingi, Manchirevula & Alkapur Township with swift links to the Financial District & ORR.',
    image: `${IMG}/landscape-aerial-view.webp`,
    alt: 'Aerial view of a Saanvi community with landscaped gardens and play area',
    cta: 'View Projects',
    href: '/properties',
  },
  {
    num: '02',
    title: 'Experience & Affordability',
    text: 'Over 14 years since 2012 delivering luxury 3 BHK residences at transparent, competitive pricing with lasting asset value.',
    image: `${IMG}/front-view-night-wide.webp`,
    alt: 'Saanvi Altius towers glowing at dusk',
    cta: 'Our Story',
    href: '/about',
  },
  {
    num: '03',
    title: 'Modern Living',
    text: '100% Vaastu-compliant layouts designed for maximum natural light, cross-ventilation, privacy, and contemporary family life.',
    image: `${IMG}/balcony-view.webp`,
    alt: 'Sunlit balconies with timber screens at Saanvi Altius',
    cta: 'Explore Homes',
    href: '/properties',
  },
  {
    num: '04',
    title: 'Uncompromising Quality',
    text: 'HMDA & TG-RERA compliant engineering using RCC frames, Karimnagar red brick, TMT steel, and trusted architectural finishes.',
    image: `${IMG}/elevation-view_1.webp`,
    alt: 'Elevation of Saanvi Altius against a clear sky',
    cta: 'See Gallery',
    href: '/gallery',
  },
];

export function HomeWhyChooseSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = stackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      if (range <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / range));
      const next = Math.min(PILLARS.length - 1, Math.floor(progress * PILLARS.length));
      setActive((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = useCallback((index: number) => {
    const el = stackRef.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + (range * (index + 0.5)) / PILLARS.length,
      behavior: 'smooth',
    });
  }, []);

  return (
    <section className="home-why-section" aria-labelledby="home-why-heading">
      <h2 id="home-why-heading" className="home-why-sr">
        Why Choose Saanvi Infra Properties
      </h2>
      <div ref={stackRef} className="home-why-stack">
        <div className="home-why-sticky">
          <div className="home-why-row">
            {PILLARS.map((pillar, index) => {
              const open = index === active;
              return (
                <article
                  key={pillar.num}
                  className={`home-why-item${open ? ' is-open' : ''}`}
                  onClick={open ? undefined : () => goTo(index)}
                >
                  {pillar.fullFrame && (
                    <img
                      className="home-why-image-bg"
                      src={pillar.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <img
                    className={`home-why-image${pillar.fullFrame ? ' home-why-image--full' : ''}`}
                    src={pillar.image}
                    alt={pillar.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="home-why-shade" aria-hidden="true" />
                  <div className="home-why-content">
                    <p className="home-why-eyebrow">
                      <span className="home-why-num">{pillar.num}</span>
                      {index === 0 && (
                        <span className="home-why-eyebrow-label">Why Choose Us</span>
                      )}
                    </p>
                    <span className="home-why-label" aria-hidden="true">
                      {pillar.title}
                    </span>
                    <div className="home-why-bottom">
                      <h3 className="home-why-title">{pillar.title}</h3>
                      <div className="home-why-details">
                        <p className="home-why-text">{pillar.text}</p>
                        <Link
                          href={pillar.href}
                          className="home-why-btn"
                          tabIndex={open ? 0 : -1}
                        >
                          {pillar.cta}
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
