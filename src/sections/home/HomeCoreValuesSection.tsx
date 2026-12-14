'use client';

import { useEffect, useRef } from 'react';
import './home-core-values.css';

const IMG = '/images/saanvi/core-values';

const CORE_VALUES = [
  {
    num: '01',
    lines: ['Safety & Quality'],
    label: 'Safety & Quality',
    desc: 'Uncompromising RCC structural engineering, certified materials, and strict site safety benchmarks across every slab.',
    big: `${IMG}/safety-big.webp`,
    bigAlt: 'Saanvi Aurelia apartments in warm afternoon light',
    small: `${IMG}/safety-small.webp`,
    smallAlt: 'Saanvi Altius tower elevation against a clear sky',
  },
  {
    num: '02',
    lines: ['Integrity & Honesty'],
    label: 'Integrity & Honesty',
    desc: 'Transparent TG-RERA disclosures, zero hidden costs, and clear legal titles that homeowners and partners can trust.',
    big: `${IMG}/integrity-big.webp`,
    bigAlt: 'Welcoming entrance lobby approach at Saanvi Altius',
    small: `${IMG}/integrity-small.webp`,
    smallAlt: 'Aerial view of Saanvi Aurelia and its access road',
  },
  {
    num: '03',
    lines: ['Teamwork'],
    label: 'Teamwork',
    desc: 'Architects, structural engineers, and site teams collaborating seamlessly to deliver every milestone on schedule.',
    big: `${IMG}/teamwork-big.webp`,
    bigAlt: 'Families and children enjoying the play area at Saanvi Altius',
    small: `${IMG}/teamwork-small.webp`,
    smallAlt: 'Landscaped community play space with residents',
  },
  {
    num: '04',
    lines: ['Respect'],
    label: 'Respect',
    desc: 'Respecting our buyers’ hard-earned investments, neighbourhood ecosystems, and long-term resident relationships.',
    big: `${IMG}/respect-big.webp`,
    bigAlt: 'Residents walking along the lawn at Saanvi Altius',
    small: `${IMG}/respect-small.webp`,
    smallAlt: 'Saanvi Aurelia glowing at dusk',
  },
];

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const ease = (t: number) => t * t * (3 - 2 * t);

export function HomeCoreValuesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('is-ready');

    const reveal = root.querySelector<HTMLElement>('.cv-reveal');
    const card = root.querySelector<HTMLElement>('.cv-card');
    const cardImg = root.querySelector<HTMLElement>('.cv-card-img');
    const overlay = root.querySelector<HTMLElement>('.cv-overlay');
    const header = root.querySelector<HTMLElement>('.cv-header');
    const rows = Array.from(root.querySelectorAll<HTMLElement>('.cv-row'));
    if (!reveal || !card || !cardImg || !overlay || !header) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 768;

      /* ── Stage 1: small card grows to fill the screen, heading rises in ── */
      const rect = reveal.getBoundingClientRect();
      const range = Math.max(1, rect.height - vh);
      const p = reduce ? 1 : clamp(-rect.top / range);
      const grow = ease(clamp(p / 0.55));
      const startW = mobile ? vw * 0.62 : Math.max(300, vw * 0.3);
      const startH = mobile ? vh * 0.46 : vh * 0.56;
      const endW = vw - 36;
      const endH = vh - 36;
      card.style.width = `${startW + (endW - startW) * grow}px`;
      card.style.height = `${startH + (endH - startH) * grow}px`;
      card.style.borderRadius = `${20 - 2 * grow}px`;
      cardImg.style.transform = `scale(${1.18 - 0.18 * grow})`;
      overlay.style.opacity = String(clamp((p - 0.38) / 0.25));
      header.classList.toggle('is-in', p > 0.62);

      /* ── Stage 2: rows slide in from both sides, words fade in ── */
      rows.forEach((row) => {
        const r = row.getBoundingClientRect();
        const q = reduce ? 1 : ease(clamp((vh * 0.98 - r.top) / (vh * 0.7)));
        const shift = (mobile ? 0.34 : 0.16) * vw * (1 - q);
        const left = row.querySelector<HTMLElement>('[data-side="left"]');
        const right = row.querySelector<HTMLElement>('[data-side="right"]');
        if (left) {
          left.style.transform = `translate3d(${-shift}px,0,0)`;
          left.style.opacity = String(0.1 + 0.9 * q);
        }
        if (right) {
          right.style.transform = `translate3d(${shift}px,0,0)`;
          right.style.opacity = String(0.1 + 0.9 * q);
        }
        const img = row.querySelector<HTMLElement>('.cv-media-img');
        if (img) img.style.transform = `scale(${1.14 - 0.14 * q})`;

        const content = row.querySelector<HTMLElement>('.cv-content');
        if (content) content.classList.toggle('is-in', reduce || q > 0.55);

        const words = row.querySelectorAll<HTMLElement>('.cv-word');
        const wp = reduce ? 1 : clamp((q - 0.45) / 0.55);
        const n = words.length;
        words.forEach((w, i) => {
          const o = clamp(wp * (n + 4) - i);
          w.style.opacity = String(0.16 + 0.84 * o);
        });
      });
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

  return (
    <section ref={sectionRef} className="cv-section" aria-labelledby="home-core-values-heading">
      <div className="cv-reveal">
        <div className="cv-stage">
          <div className="cv-card">
            <img
              className="cv-card-img"
              src={`${IMG}/hero.webp`}
              alt="Saanvi Altius entrance glowing at night"
              loading="lazy"
              decoding="async"
            />
            <div className="cv-overlay" aria-hidden="true" />
            <div className="cv-header">
              <div className="cv-eyebrow">
                <img
                  src="/images/6ac4a1873c3838069f5e8736_icon.svg"
                  alt=""
                  className="cv-eyebrow-icon"
                  loading="lazy"
                />
                <span>Our Core Values</span>
              </div>
              <h2 id="home-core-values-heading" className="cv-title">
                <span className="cv-line-mask">
                  <span className="cv-line" style={{ transitionDelay: '0.05s' }}>
                    Trust, It&apos;s
                  </span>
                </span>
                <span className="cv-line-mask">
                  <span className="cv-line" style={{ transitionDelay: '0.2s' }}>
                    What We Build
                  </span>
                </span>
              </h2>
              <p className="cv-lead">
                Four foundational principles guiding every Saanvi residence from architectural
                sketch to family handover.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="cv-rows">
        {CORE_VALUES.map((item, index) => {
          const reverse = index % 2 === 1;
          const words = item.desc.split(' ');
          return (
            <article key={item.num} className={`cv-row${reverse ? ' cv-row--reverse' : ''}`}>
              <div className="cv-item cv-media" data-side={reverse ? 'right' : 'left'}>
                <img
                  className="cv-media-img"
                  src={item.big}
                  alt={item.bigAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cv-item cv-content" data-side={reverse ? 'left' : 'right'}>
                <h3 className="cv-heading" aria-label={item.label}>
                  {item.lines.map((line, i) => (
                    <span key={line} className="cv-line-mask" aria-hidden="true">
                      <span className="cv-line" style={{ transitionDelay: `${0.05 + i * 0.15}s` }}>
                        {line}
                      </span>
                    </span>
                  ))}
                </h3>
                <img
                  className="cv-small-img"
                  src={item.small}
                  alt={item.smallAlt}
                  loading="lazy"
                  decoding="async"
                />
                <p className="cv-desc">
                  {words.map((word, i) => (
                    <span key={`${word}-${i}`} className="cv-word">
                      {word}
                      {i < words.length - 1 ? ' ' : ''}
                    </span>
                  ))}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
