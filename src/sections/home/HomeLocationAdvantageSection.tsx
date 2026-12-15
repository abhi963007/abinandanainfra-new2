'use client';

import { useEffect, useRef, useState } from 'react';
import './home-location.css';

interface Destination {
  name: string;
  route: string;
  distance: string;
  commute: string;
}

const DESTINATIONS: Destination[] = [
  { name: 'Outer Ring Road', route: 'Velimela – Kollur', distance: 'Direct access', commute: 'Vrinda Villas & Skylark-1' },
  { name: 'Financial District, Gachibowli & HITEC City', route: 'via ORR from Vrinda Villas', distance: '25 min', commute: 'IT & business hubs' },
  { name: 'Financial District', route: 'from Skylark-1, Velimela', distance: '10 min', commute: 'Near Kollur' },
  { name: 'Manikonda hub', route: 'Emerald Mall, 3 km from ORR', distance: '10 – 15 min', commute: 'to Financial District & HITEC City' },
  { name: 'Rajiv Gandhi Intl. Airport', route: 'via the Outer Ring Road', distance: 'Easy access', commute: 'From Kollur' },
  { name: 'Miyapur, Narsingi, Kokapet & Tellapur', route: 'Neighbouring western hubs', distance: 'Close by', commute: 'From Kollur' },
];

export function HomeLocationAdvantageSection() {
  const wheelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const wheel = wheelRef.current;
    if (!wheel) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = wheel.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      wheel.style.setProperty('--orbit', `${((p - 0.5) * 36).toFixed(2)}deg`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="lm-section" aria-labelledby="home-location-heading">
      <div className="page-wide lm-inner">
        <header className="section-title-box center lm-head">
          <div className="subtitle-box">
            <div className="subtitle-icon">
              <img
                src="/images/6ac4a1873c3838069f5e8736_icon.svg"
                loading="lazy"
                alt=""
                className="subtitle-icon-img"
              />
            </div>
            <p className="section-subtitle">Location Highlight</p>
          </div>
          <h2 id="home-location-heading" className="section-title lm-title">
            Velimela – Kollur – Manikonda <em>Corridor</em>
          </h2>
        </header>

        <div ref={wheelRef} className="lm-wheel">
          <div className="lm-orbit-ring" aria-hidden="true" />

          <div className="lm-hub">
            <p className="lm-hub-title">Kollur</p>
          </div>

          <ol ref={listRef} className={`lm-grid${seen ? ' is-seen' : ''}`}>
            {DESTINATIONS.map((d, i) => (
              <li
                key={d.name}
                className="lm-card"
                style={{ '--i': i } as React.CSSProperties}
              >
                <div className="lm-card-top">
                  <span className="lm-no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="lm-dist">{d.distance}</span>
                </div>
                <h3>{d.name}</h3>
                <p className="lm-route">{d.route}</p>
                <p className="lm-time">{d.commute}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className="lm-note">Drive times as stated for each Abhinandana Infra project.</p>
      </div>
    </section>
  );
}
