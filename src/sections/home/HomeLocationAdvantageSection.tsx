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
  { name: 'Kokapet Neopolis & SEZ', route: 'Beside Allu Studios & Kokapet Core', distance: '2 – 4 km', commute: '5 – 8 min' },
  { name: 'ORR Exit 1 & 2', route: 'Outer Ring Road access', distance: '3 – 5 km', commute: '5 – 8 min' },
  { name: 'Narsingi & Manchirevula', route: 'via Osman Sagar Road', distance: '3 – 6 km', commute: '6 – 10 min' },
  { name: 'Financial District', route: 'via Kokapet – Nanakramguda', distance: '7 – 9 km', commute: '12 – 15 min' },
  { name: 'HITEC City & Mindspace', route: 'Direct IT corridor drive', distance: '12 – 14 km', commute: '20 – 25 min' },
  { name: 'Rajiv Gandhi Intl. Airport', route: 'Seamless ORR express drive', distance: '24 – 26 km', commute: '25 – 30 min' },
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
            <p className="section-subtitle">Kokapet Highlight</p>
          </div>
          <h2 id="home-location-heading" className="section-title lm-title">
            Kokapet – Narsingi – Manchirevula <em>Corridor</em>
          </h2>
        </header>

        <div ref={wheelRef} className="lm-wheel">
          <div className="lm-orbit-ring" aria-hidden="true" />

          <div className="lm-hub">
            <p className="lm-hub-title">Kokapet</p>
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

        <p className="lm-note">Distances and drive times measured from Saanvi HQ, Kokapet.</p>
      </div>
    </section>
  );
}
