'use client';

import { useEffect, useRef } from 'react';
import { ABOUT_INTRO, ABOUT_VALUES as VALUES } from '../../data/about';
import './about-story-redesign.css';

const STATS = [
  { num: '2005', suffix: '', unit: 'Since', label: 'Building homes and commercial spaces in Hyderabad' },
  { num: '40', suffix: '+', unit: 'Projects', label: 'Residential and commercial projects delivered' },
  { num: '20', suffix: '', unit: 'Completed', label: 'Delivered communities listed on this website' },
  { num: '3', suffix: '', unit: 'Ongoing', label: 'Vrinda Villas, Skylark-1 and Emerald Mall' },
];

const VALUE_IMAGES = [
  { src: '/images/about/about-vision.webp', alt: 'Abhinandana Infra building at sunset' },
  { src: '/images/about/mission.webp', alt: 'Abhinandana Infra gated community boulevard' },
  { src: '/images/about/happy-customers.webp', alt: 'Happy Abhinandana Infra home owners' },
];

const IMAGES = [
  {
    src: '/images/about/about-story-arch.webp',
    alt: 'Abhinandana Infra residential project',
    tall: true,
  },
];

export function AboutStorySection() {
  const stackRef = useRef<HTMLDivElement>(null);

  // Each card shrinks and dims a little as the next one slides over it.
  useEffect(() => {
    const root = stackRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const slots = Array.from(root.querySelectorAll<HTMLElement>('.abt-stack__slot'));
    let raf = 0;
    const update = () => {
      raf = 0;
      slots.forEach((slot, i) => {
        const card = slot.firstElementChild as HTMLElement | null;
        const next = slots[i + 1];
        if (!card) return;
        if (!next) return;
        const stickyTop = parseFloat(getComputedStyle(slot).top) || 0;
        const h = card.offsetHeight || 1;
        const gap = next.getBoundingClientRect().top - (stickyTop + 22);
        const p = Math.min(1, Math.max(0, 1 - gap / h));
        card.style.setProperty('--stack-scale', String(1 - 0.05 * p));
        card.style.setProperty('--stack-dim', String(0.4 * p));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="section abt-story" aria-labelledby="abt-story-heading">
      <div className="abt-story__container">
        <div className="abt-story__intro">
          <div className="abt-story__text">
            <div className="abt-story__pill">
              <div className="abt-story__pill-dot">
                <img src="/images/6ac4a1873c3838069f5e8736_icon.svg" alt="" />
              </div>
              <p className="abt-story__pill-text">About Abhinandana</p>
            </div>

            <h2 id="abt-story-heading" className="abt-story__heading">
              Building better lives in Hyderabad since 2005
            </h2>

            <p className="abt-story__lead">{ABOUT_INTRO[0]}</p>
            <p className="abt-story__body">{ABOUT_INTRO[1]}</p>
          </div>

          <div className={`abt-story__collage${IMAGES.length === 1 ? ' abt-story__collage--single' : ''}`}>
            {IMAGES.map((img) => (
              <figure
                key={img.src}
                className={`abt-story__img${img.tall ? ' abt-story__img--tall' : ''}`}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>

        <div className="abt-stack" ref={stackRef}>
          {VALUES.map((v, i) => (
            <div key={v.label} className="abt-stack__slot" style={{ top: `calc(96px + ${i * 22}px)` }}>
              <article className="abt-stack__card">
                <img
                  className="abt-stack__bg"
                  src={VALUE_IMAGES[i % VALUE_IMAGES.length].src}
                  alt={VALUE_IMAGES[i % VALUE_IMAGES.length].alt}
                  loading="lazy"
                />
                <span className="abt-stack__shade" aria-hidden="true" />
                <div className="abt-stack__text">
                  <span className="abt-stack__num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="abt-stack__title">{v.label}</h3>
                  <p className="abt-stack__body">{v.text}</p>
                </div>
                <span className="abt-stack__dim" aria-hidden="true" />
              </article>
            </div>
          ))}
        </div>

        <dl className="abt-story__stats">
          {STATS.map((s) => (
            <div key={s.unit} className="abt-story__stat">
              <dt className="abt-story__stat-unit">{s.unit}</dt>
              <dd className="abt-story__stat-num">
                {s.num}
                <span>{s.suffix}</span>
              </dd>
              <dd className="abt-story__stat-label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
