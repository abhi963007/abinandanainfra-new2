'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Plus } from 'lucide-react';
import './faq-redesign.css';

interface FaqSectionProps {
  variant?: 'home' | 'about';
  ptZero?: boolean;
}

interface FaqItem {
  q: string;
  a: string;
  chips?: readonly string[];
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Where is Saanvi Altius located and what configurations does it offer?',
    a: 'Saanvi Altius is our flagship gated 3 BHK residential community located in Kokapet (Puppalaguda / Narsingi border), Hyderabad. Spread across 4,547 sq. yards (11 Floors), it offers 88 East & West facing 3 BHK apartments ranging from 2,440 Sft to 2,800 Sft.',
    chips: [
      '4,547 Sq. Yards',
      '11 Floors',
      '88 Flats',
      '3 BHK · 2,440–2,800 Sft',
    ],
  },
  {
    q: 'Are Saanvi Infra Properties projects HMDA and TG-RERA approved?',
    a: 'Yes. Every ongoing and delivered community adheres strictly to HMDA & TG-RERA statutory norms—including Saanvi Altius (P02400010511), Saanvi Avigna Homes (P02400010424), Saanvi Altrix Homes (P02400010399 / P02400010435), Saanvi Anvaya Homes (P02400009258), and Saanvi Antalya Homes (P02400007820).',
  },
  {
    q: 'What construction materials and specifications are used in Saanvi homes?',
    a: 'All Saanvi residences feature RCC framed structures with Karimnagar red brick masonry, Radha/Shree TMT steel, UltraTech/Bharathi/Penna cement, 800x1600mm Varmora vitrified tiles, Grohe/Duravit bathroom fittings, Finolex wiring, Legrand switchgear, Schindler/KONE lifts, solar fencing, and generator backup.',
  },
  {
    q: 'How can I schedule a site visit or connect with Saanvi Infra Properties?',
    a: 'You can submit an enquiry through our Contact page, call +91 99084 80222 / +91 90001 11485, or visit our Kokapet Headquarters at Flat No. 601, Saanvi Srinilayam, Beside Allu Studios, Kokapet, Hyderabad – 500075 (9:30 AM – 7:00 PM).',
  },
];

export function FaqSection({ variant: _variant = 'home', ptZero = false }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [seen, setSeen] = useState<boolean[]>(() => FAQ_ITEMS.map(() => false));
  const listRef = useRef<HTMLDivElement>(null);

  /* rows rise in one after another when the list scrolls into view */
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const rows = Array.from(list.querySelectorAll<HTMLElement>('.fqx-row'));
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(FAQ_ITEMS.map(() => true));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.idx);
            setSeen((prev) => (prev[idx] ? prev : prev.map((v, i) => (i === idx ? true : v))));
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  const handleTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown') nextIdx = (idx + 1) % FAQ_ITEMS.length;
    else if (e.key === 'ArrowUp') nextIdx = (idx - 1 + FAQ_ITEMS.length) % FAQ_ITEMS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = FAQ_ITEMS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      document.getElementById(`faq-trigger-${nextIdx}`)?.focus();
    }
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faq-sec-heading"
      className={`fqx-section${ptZero ? ' fqx-section--pt-zero' : ''}`}
    >
      <span className="fqx-mark" aria-hidden="true">
        FAQ
      </span>

      <div className="page-wide fqx-header">
        <div className="fqx-eyebrow">
          <span className="fqx-eyebrow-line" aria-hidden="true" />
          <span>FAQs</span>
        </div>

        <h2 id="faq-sec-heading" className="fqx-heading">
          Questions Before You <em>Make Your Move?</em>
        </h2>

        <p className="fqx-lead">
          Clear answers on Kokapet &amp; Narsingi connectivity, TG-RERA approvals, construction
          specs, and Saanvi Altius bookings.
        </p>
      </div>

      <div className="page-wide fqx-inner">
        {/* ── centered editorial accordion ── */}
        <div ref={listRef} className="fqx-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const triggerId = `faq-trigger-${idx}`;
            const panelId = `faq-panel-${idx}`;
            const words = item.a.split(' ');

            return (
              <div
                key={item.q}
                data-idx={idx}
                className={`fqx-row${isOpen ? ' is-open' : ''}${seen[idx] ? ' is-visible' : ''}`}
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <button
                  type="button"
                  id={triggerId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                  onKeyDown={(e) => handleTriggerKeyDown(e, idx)}
                  className="fqx-trigger"
                >
                  <span className="fqx-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="fqx-q">{item.q}</span>
                  <span className="fqx-toggle" aria-hidden="true">
                    <Plus size={20} strokeWidth={1.8} />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="fqx-panel"
                >
                  <div className="fqx-panel-clip">
                    <div className="fqx-panel-inner">
                      <p className="fqx-answer">
                        {words.map((word, i) => (
                          <span
                            key={`${word}-${i}`}
                            className="fqx-word"
                            style={{ transitionDelay: isOpen ? `${120 + Math.min(i, 46) * 14}ms` : '0ms' }}
                          >
                            {word}
                            {i < words.length - 1 ? ' ' : ''}
                          </span>
                        ))}
                      </p>

                      {item.chips && item.chips.length > 0 && (
                        <div className="fqx-chips">
                          {item.chips.map((chip) => (
                            <span key={chip} className="fqx-chip">
                              {chip}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
