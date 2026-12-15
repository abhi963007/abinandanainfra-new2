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
    q: 'Where are Abhinandana Infra’s ongoing projects located?',
    a: 'Vrinda Villas and Skylark-1 Apartments are at Velimela, near Kollur, Hyderabad, with direct access to the Outer Ring Road. Emerald Mall, the first mall in Manikonda, is on an 80 ft road just 3 km from the Outer Ring Road.',
    chips: ['Vrinda Villas · Kollur', 'Skylark-1 · Velimela', 'Emerald Mall · Manikonda'],
  },
  {
    q: 'What types of homes do you build?',
    a: 'Vrinda Villas offers 4 BHK triplex villas of 3,200 to 5,200 sq. ft. across 16.5 acres. Skylark-1 offers 3 BHK apartments of 1,420 to 2,485 sq. ft. in a gated community. We have also delivered many 2 and 3 BHK apartment communities and commercial spaces across Hyderabad.',
    chips: ['4 BHK triplex villas', '3 BHK apartments', 'Commercial spaces'],
  },
  {
    q: 'Are your projects RERA registered?',
    a: 'Yes. Vrinda Villas is registered under RERA No. P01100010002 and Skylark-1 under RERA No. P01100007181. Please contact our team for the registration details of any other project.',
  },
  {
    q: 'What amenities do the communities offer?',
    a: 'Vrinda Villas has a 50,000 sq. ft. clubhouse with a swimming pool, spa, gym, kids play area, indoor games, yoga hall, banquet halls and more. Skylark-1 has a 28,600 sq. ft. clubhouse with a gym, spa, meditation hall, multipurpose hall, super market, guest rooms and more.',
  },
  {
    q: 'How can I schedule a site visit or contact Abhinandana Infra?',
    a: 'Send an enquiry through our Contact page, call +91 91541 56848 or +91 91541 56849, or visit our office at Above Alanati Restaurant, 4th Floor, Sai Gowtham Colony, Puppalaguda, Manikonda, Hyderabad 500089.',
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
          Clear answers on our project locations, home types, RERA registrations, amenities and
          site visits.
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
