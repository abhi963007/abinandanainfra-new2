'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, HardHat, Ruler, Star, Users, type LucideIcon } from 'lucide-react';
import './home-track-record.css';

interface StatCardConfig {
  target: number;
  suffix: string;
  label: string;
  description: string;
  icon: LucideIcon;
  variant: 'light' | 'dark';
  badge?: string;
  /** where the card flies in from (viewport units) and its starting tilt */
  from: { x: number; y: number; rot: number };
}

const AUTHOR_AVATARS = [
  { src: '/images/saanvi/pages/naresh-testimonial.jpeg' },
  { src: '/images/saanvi/pages/ramaraju-testimonial.jpg' },
  { src: '/images/69e9e6a9e0392815c0a32cca_3.avif' },
  { src: '/images/69e9e6a6782c6deb7cb4d09d_4.avif' },
  { src: '/images/69e9e6a7f57e9021ae28555e_5.avif' },
];

const STAT_CARDS: StatCardConfig[] = [
  {
    target: 14,
    suffix: '+',
    label: 'Years Experience',
    description: 'Delivering quality homes in Hyderabad since 2012.',
    icon: Building2,
    variant: 'light',
    from: { x: -34, y: -32, rot: -13 },
  },
  {
    target: 500,
    suffix: '+',
    label: 'Happy Customers',
    description: 'Families across Kokapet, Narsingi & Alkapur Township.',
    icon: Users,
    variant: 'light',
    from: { x: 30, y: -38, rot: 11 },
  },
  {
    target: 600,
    suffix: 'K+',
    label: 'Sq. Ft. Developed',
    description: 'Boutique and gated homes handed over on schedule.',
    icon: Ruler,
    variant: 'light',
    from: { x: -30, y: 36, rot: 9 },
  },
  {
    target: 150,
    suffix: 'K+',
    label: 'Sq. Ft. Underway',
    description: 'Saanvi Altius, Avigna & Altrix.',
    icon: HardHat,
    variant: 'dark',
    badge: 'Ongoing',
    from: { x: 34, y: 32, rot: -11 },
  },
];

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** odometer: every digit is a vertical 0‑9 strip that rolls to its value */
function Odometer({ value }: { value: number }) {
  const digits = String(value).split('').map(Number);
  return (
    <span className="tr-odo" aria-hidden="true">
      {digits.map((d, i) => (
        <span key={i} className="tr-digit">
          <span className="tr-roll" data-digit={d}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n, k) => (
              <span key={k}>{n}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

export function HomeTrackRecordSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('is-ready');

    const stack = root.querySelector<HTMLElement>('.tr-stack');
    const intro = root.querySelector<HTMLElement>('.tr-intro');
    const mark = root.querySelector<HTMLElement>('.tr-mark');
    const cards = Array.from(root.querySelectorAll<HTMLElement>('.tr-card-wrap'));
    if (!stack || !intro) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pinned = vw >= 768 && vh >= 700;
      root.classList.toggle('is-pinned', pinned);

      const rect = stack.getBoundingClientRect();
      let p = 1;
      if (!reduce) {
        if (pinned) {
          const start = vh * 0.55;
          p = clamp((start - rect.top) / (rect.height - vh + start));
        } else {
          p = clamp((vh * 0.9 - rect.top) / (vh * 0.9));
        }
      }

      intro.classList.toggle('is-in', reduce || (pinned ? p > 0.01 : rect.top < vh * 0.85));
      if (mark) mark.style.transform = `translate3d(${(0.5 - p) * 10}vw,0,0)`;

      const flyFactor = pinned ? 1 : 0.55;
      cards.forEach((card, i) => {
        const cfg = STAT_CARDS[i];
        let cp: number;
        if (reduce) {
          cp = 1;
        } else if (pinned) {
          cp = clamp((p / 0.72 - i * 0.13) / 0.62);
        } else {
          const r = card.getBoundingClientRect();
          cp = clamp((vh * 0.96 - r.top) / (vh * 0.55));
        }
        const e = smooth(cp);
        const dx = cfg.from.x * flyFactor * (1 - e);
        const dy = cfg.from.y * flyFactor * (1 - e);
        card.style.transform = `translate3d(${dx}vw,${dy}vh,0) rotate(${cfg.from.rot * (1 - e)}deg) scale(${0.84 + 0.16 * e})`;
        card.style.opacity = String(clamp(cp * 3));

        const np = easeOut(clamp((cp - 0.3) / 0.7));
        card.querySelectorAll<HTMLElement>('.tr-roll').forEach((roll) => {
          const d = Number(roll.dataset.digit);
          const stopAt = d === 0 ? 10 : d;
          roll.style.transform = `translate3d(0,${-stopAt * np}em,0)`;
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
    <section
      ref={sectionRef}
      id="track-record"
      aria-labelledby="track-record-heading"
      className="tr-section"
    >
      <div className="tr-stack">
        <div className="tr-stage">
          <div className="tr-mark" aria-hidden="true">
            2012
          </div>

          <div className="page-wide tr-inner">
            <div className="tr-intro">
              <div className="tr-eyebrow">
                <span className="tr-eyebrow-line" aria-hidden="true" />
                <span>Our Track Record</span>
              </div>

              <h2 id="track-record-heading" className="tr-heading">
                <span className="tr-line-mask">
                  <span className="tr-line" style={{ transitionDelay: '0.05s' }}>
                    Building Inspiring Spaces
                  </span>
                </span>
                <span className="tr-line-mask tr-gold">
                  <span className="tr-line" style={{ transitionDelay: '0.2s' }}>
                    Since 2012
                  </span>
                </span>
              </h2>

              <p className="tr-text tr-fade" style={{ transitionDelay: '0.4s' }}>
                20+ delivered projects across Kokapet, Narsingi, Manchirevula, Appa Junction, Puppalguda, Manikonda and Alkapur Township.
              </p>

              <Link
                href="/projects"
                className="tr-cta tr-fade"
                style={{ transitionDelay: '0.55s' }}
              >
                <span>View Our Projects</span>
                <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </Link>

              <div className="tr-trust tr-fade" style={{ transitionDelay: '0.7s' }}>
                <div className="tr-avatars" aria-hidden="true">
                  {AUTHOR_AVATARS.map((avatar, i) => (
                    <img key={i} src={avatar.src} loading="lazy" alt="" />
                  ))}
                </div>
                <div className="tr-trust-copy">
                  <div className="tr-stars" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={14} aria-hidden="true" />
                    ))}
                  </div>
                  <p>Trusted by 500+ families</p>
                </div>
              </div>
            </div>

            <div className="tr-grid">
              {STAT_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.label} className="tr-card-wrap">
                    <article
                      className={`tr-card${card.variant === 'dark' ? ' tr-card--dark' : ''}`}
                      aria-label={`${card.target}${card.suffix} ${card.label}`}
                    >
                      <div className="tr-card-top">
                        <span className="tr-icon">
                          <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        {card.badge ? (
                          <span className="tr-badge">
                            <span aria-hidden="true" />
                            {card.badge}
                          </span>
                        ) : null}
                      </div>
                      <div className="tr-card-body">
                        <p className="tr-number">
                          <Odometer value={card.target} />
                          <span className="tr-suffix" aria-hidden="true">
                            {card.suffix}
                          </span>
                        </p>
                        <h3 className="tr-label">{card.label}</h3>
                        <p className="tr-desc">{card.description}</p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
