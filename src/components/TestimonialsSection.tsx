'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import './testimonials-redesign.css';

interface TestimonialItem {
  id: string;
  projectTag: string;
  text: string;
  name: string;
  initials: string;
  designation: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'naresh',
    projectTag: 'Verified Homeowner',
    text: 'We have purchased a flat from Mr. Madhu, Saanvi Properties. The quality is really good and the material used was of high quality. He is a genuine builder. I have referred this to one of my best friends.',
    name: 'Kokkula Naresh',
    initials: 'KN',
    designation: 'Homeowner · Saanvi Properties',
  },
  {
    id: 'ramaraju',
    projectTag: 'Repeat Investor',
    text: 'I was skeptical to invest in a flat with Saanvi initially, but when I met Mr. Madhu my perception changed and after he showed the completed projects there was no second thought. Invested in a flat and referred my friends and relatives too—very reliable, transparent and committed builder in Hyderabad.',
    name: 'Rama Raju',
    initials: 'RR',
    designation: 'Resident & Investor · West Hyderabad',
  },
  {
    id: 'srimukhi',
    projectTag: 'On-Time Handover',
    text: 'We have bought a flat in Saanvi Infra Properties. Madhu, the owner is a gem of a person. He has handed over our flat on time even when there were multiple lockdowns due to COVID. The construction quality is so good—100% reliable and trustworthy.',
    name: 'Srimukhi Syamala',
    initials: 'SS',
    designation: 'Homeowner · Saanvi Infra Properties',
  },
  {
    id: 'ramakrishna',
    projectTag: 'Build Quality',
    text: 'I am very happy to have a flat in Saanvi. They have maintained very good quality in building each and every part of the apartment with trusted, high-grade materials.',
    name: 'Rama Krishna',
    initials: 'RK',
    designation: 'Homeowner · West Hyderabad',
  },
];

const STAR_INDICES = [0, 1, 2, 3, 4];

export function TestimonialsSection({
  variant = 'home',
}: {
  variant?: 'home' | 'properties';
}) {
  const [pageIdx, setPageIdx] = useState(0);
  const [perPage, setPerPage] = useState(3);

  useEffect(() => {
    const syncPerPage = () => {
      if (window.innerWidth < 640) setPerPage(1);
      else if (window.innerWidth <= 1024) setPerPage(2);
      else setPerPage(3);
    };
    syncPerPage();
    window.addEventListener('resize', syncPerPage);
    return () => window.removeEventListener('resize', syncPerPage);
  }, []);

  const totalPages = Math.max(1, Math.ceil(TESTIMONIALS.length / perPage));
  const safePageIdx = Math.min(pageIdx, totalPages - 1);
  const start = safePageIdx * perPage;
  const visibleItems = TESTIMONIALS.slice(start, start + perPage);

  return (
    <section
      className={`section abt-testimonials${variant === 'properties' ? ' abt-testimonials--compact' : ''}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="abt-testimonials__inner">
        <div className="abt-testimonials__header">
          <div>
            <div className="abt-testimonials__pill">
              <div className="abt-testimonials__pill-dot">
                <img src="/images/6ac4a1873c3838069f5e8736_icon.svg" alt="" />
              </div>
              <p className="abt-testimonials__pill-text">Our Customers Say</p>
            </div>
            <h2 id="testimonials-heading" className="abt-testimonials__title">
              Voices From Our Homeowners
            </h2>
          </div>

          <p className="abt-testimonials__lead">
            Real stories from 500+ happy families living across Saanvi Infra Properties communities in Kokapet, Narsingi, and Alkapur Township.
          </p>
        </div>

        <div className="abt-testimonials__grid" role="list">
          {visibleItems.map((item) => (
            <article key={item.id} className="abt-testimonials__card" role="listitem">
              <div>
                <div className="abt-testimonials__card-top">
                  <div className="abt-testimonials__stars" aria-label="5 out of 5 stars">
                    {STAR_INDICES.map((i) => (
                      <Star
                        key={i}
                        size={15}
                        fill="currentColor"
                        stroke="none"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="abt-testimonials__tag">{item.projectTag}</span>
                </div>
              </div>

              <p className="abt-testimonials__quote">&ldquo;{item.text}&rdquo;</p>

              <footer className="abt-testimonials__author">
                <span className="abt-testimonials__avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <div className="abt-testimonials__author-meta">
                  <p className="abt-testimonials__name">{item.name}</p>
                  <p className="abt-testimonials__designation">{item.designation}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="abt-testimonials__nav" aria-label="Testimonial pagination">
            <button
              type="button"
              className="abt-testimonials__arrow"
              aria-label="Previous testimonials"
              disabled={safePageIdx === 0}
              onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
            >
              <ChevronLeft size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>

            <div className="abt-testimonials__dots" role="tablist" aria-label="Testimonial slides">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === safePageIdx}
                  aria-label={`Show testimonial set ${i + 1}`}
                  className={`abt-testimonials__dot${i === safePageIdx ? ' is-active' : ''}`}
                  onClick={() => setPageIdx(i)}
                />
              ))}
            </div>

            <button
              type="button"
              className="abt-testimonials__arrow"
              aria-label="Next testimonials"
              disabled={safePageIdx >= totalPages - 1}
              onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
            >
              <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
