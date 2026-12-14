'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, ChevronDown, Maximize2, Phone, ShieldCheck, Users } from 'lucide-react';
import { SAANVI_CONTACT } from '../../types/site';
import './gallery-page.css';

type GalleryCategory = 'All' | 'Elevations & Views' | 'Amenities & Landscapes' | 'Completed Landmarks';
type GalleryProject =
  | 'All Projects'
  | 'Saanvi Altius'
  | 'Saanvi Avigna'
  | 'Saanvi Altrix'
  | 'Saanvi Anvaya'
  | 'Saanvi Antalya'
  | 'Completed Homes';

interface GalleryEntry {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'All'>;
  project?: Exclude<GalleryProject, 'All Projects'>;
  src: string;
}

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Elevations & Views',
  'Amenities & Landscapes',
  'Completed Landmarks',
];

const PROJECTS: GalleryProject[] = [
  'All Projects',
  'Saanvi Altius',
  'Saanvi Avigna',
  'Saanvi Altrix',
  'Saanvi Anvaya',
  'Saanvi Antalya',
  'Completed Homes',
];

const GALLERY_ENTRIES: GalleryEntry[] = [
  {
    id: 'g1',
    title: 'Saanvi Altius — Signature Corner Elevation',
    subtitle: 'Kokapet / Narsingi · 11-Floor Luxury 3 BHK Towers',
    category: 'Elevations & Views',
    project: 'Saanvi Altius',
    src: '/images/saanvi/projects/saanvi-altius/elevation-view_1.webp',
  },
  {
    id: 'g2',
    title: 'Saanvi Altius — Illuminated Night Facade',
    subtitle: '40 ft & 60 ft Roads · TG-RERA: P02400010511',
    category: 'Elevations & Views',
    project: 'Saanvi Altius',
    src: '/images/saanvi/projects/saanvi-altius/front-view-night.webp',
  },
  {
    id: 'g3',
    title: 'Saanvi Avigna Homes — Contemporary Elevation',
    subtitle: 'Kokapet / Narsingi · Boutique 3 BHK Community',
    category: 'Elevations & Views',
    project: 'Saanvi Avigna',
    src: '/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-homes-feature.webp',
  },
  {
    id: 'g4',
    title: 'Saanvi Altrix Homes — Two-Block Architectural View',
    subtitle: 'Osman Sagar Rd, Manchirevula · 1,977 Sft 3 BHK',
    category: 'Elevations & Views',
    project: 'Saanvi Altrix',
    src: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-homes-feature.webp',
  },
  {
    id: 'g5',
    title: 'Saanvi Anvaya Homes — Front Elevation',
    subtitle: 'Kokapet · 15 Limited-Edition Residences',
    category: 'Elevations & Views',
    project: 'Saanvi Anvaya',
    src: '/images/saanvi/projects/saanvi-anvaya-homes/saanvi-anvaya-front-elevation-scaled.webp',
  },
  {
    id: 'g6',
    title: 'Saanvi Antalya Homes — Dual-Block Showcase',
    subtitle: 'Kokapet / Narsingi · 2,540–2,556 Sft Residences',
    category: 'Elevations & Views',
    project: 'Saanvi Antalya',
    src: '/images/saanvi/projects/saanvi-antalya-homes/saanvi-antalya-homes-feature.webp',
  },
  {
    id: 'g7',
    title: 'Saanvi Altius — Swimming Pool & Leisure Deck',
    subtitle: 'Podium Clubhouse Amenity · Kokapet / Narsingi',
    category: 'Amenities & Landscapes',
    project: 'Saanvi Altius',
    src: '/images/saanvi/projects/saanvi-altius/swimming-pool.webp',
  },
  {
    id: 'g8',
    title: 'Saanvi Altius — Aerial Landscape & Open Greens',
    subtitle: 'Landscaped Walkways & Seating Plazas',
    category: 'Amenities & Landscapes',
    project: 'Saanvi Altius',
    src: '/images/saanvi/projects/saanvi-altius/landscape-aerial-view.webp',
  },
  {
    id: 'g9',
    title: 'Saanvi Altius — Double-Height Lobby Entrance',
    subtitle: 'Resident Arrival Court & Concierge Desk',
    category: 'Amenities & Landscapes',
    project: 'Saanvi Altius',
    src: '/images/saanvi/projects/saanvi-altius/lobby-entrance.webp',
  },
  {
    id: 'g10',
    title: 'Saanvi Altius — Central Courtyard & Lawn',
    subtitle: 'Pedestrian-Friendly Community Greens',
    category: 'Amenities & Landscapes',
    project: 'Saanvi Altius',
    src: '/images/saanvi/projects/saanvi-altius/lawn.webp',
  },
  {
    id: 'g11',
    title: 'Saanvi Altius — Children Play Area',
    subtitle: 'Dedicated Outdoor Recreation Zone',
    category: 'Amenities & Landscapes',
    project: 'Saanvi Altius',
    src: '/images/saanvi/projects/saanvi-altius/children-play-area.webp',
  },
  {
    id: 'g12',
    title: 'Saanvi Altius — Expansive Sit-Out Balcony',
    subtitle: 'Designed for Natural Light & Cross Ventilation',
    category: 'Amenities & Landscapes',
    project: 'Saanvi Altius',
    src: '/images/saanvi/projects/saanvi-altius/balcony-view.webp',
  },
  {
    id: 'g13',
    title: 'Saanvi Aurelia — Completed Narsingi Landmark',
    subtitle: 'Delivered · 3 & 4 BHK Luxury Apartments',
    category: 'Completed Landmarks',
    project: 'Completed Homes',
    src: '/images/saanvi/projects/saanvi-aurelia/saanvi-aurelia-aerial-view.webp',
  },
  {
    id: 'g14',
    title: 'Saanvi Sri Nilayam — Kokapet Headquarters & Residences',
    subtitle: 'Beside Allu Studios, Kokapet · Delivered',
    category: 'Completed Landmarks',
    project: 'Completed Homes',
    src: '/images/saanvi/projects/saanvi-sri-nilayam/saanvi-sri-nilayam-elevation-scaled.webp',
  },
  {
    id: 'g15',
    title: 'Saanvi Athena Homes — Completed Elevation',
    subtitle: 'Narsingi · Delivered Community',
    category: 'Completed Landmarks',
    project: 'Completed Homes',
    src: '/images/saanvi/projects/saanvi-athena-homes/saanvi-athena-elevation-view.webp',
  },
  {
    id: 'g16',
    title: 'Saanvi Auroville Homes — Completed Facade',
    subtitle: 'Manikonda · Handed Over',
    category: 'Completed Landmarks',
    project: 'Completed Homes',
    src: '/images/saanvi/projects/saanvi-auroville-homes/saanvi-auroville-homes-3d-view.webp',
  },
  {
    id: 'g17',
    title: 'Saanvi Avasa — Completed Residential Tower',
    subtitle: 'Alkapuri · Delivered',
    category: 'Completed Landmarks',
    project: 'Completed Homes',
    src: '/images/saanvi/projects/saanvi-avasa/avasa-elevation.webp',
  },
];

// 6-card editorial bento pattern: [7,5], [4,8], [6,6] — zero orphan gaps
const BENTO_CLASSES = [
  'gal-card--span7',
  'gal-card--span5',
  'gal-card--span4',
  'gal-card--span8',
  'gal-card--span6',
  'gal-card--span6',
] as const;

export function GalleryShowcaseSection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [activeProject, setActiveProject] = useState<GalleryProject>('All Projects');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [openMobileFilter, setOpenMobileFilter] = useState<'category' | 'project' | null>(null);
  const mobileFiltersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openMobileFilter) return;
    const handleOutside = (e: MouseEvent) => {
      if (mobileFiltersRef.current && !mobileFiltersRef.current.contains(e.target as Node)) {
        setOpenMobileFilter(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [openMobileFilter]);

  const filtered = GALLERY_ENTRIES.filter((item) => {
    const catMatch = activeCategory === 'All' || item.category === activeCategory;
    const projMatch = activeProject === 'All Projects' || item.project === activeProject;
    return catMatch && projMatch;
  });

  const getCount = (cat: GalleryCategory) =>
    GALLERY_ENTRIES.filter((i) => {
      const catMatch = cat === 'All' || i.category === cat;
      const projMatch = activeProject === 'All Projects' || i.project === activeProject;
      return catMatch && projMatch;
    }).length;

  const getProjectCount = (proj: GalleryProject) =>
    GALLERY_ENTRIES.filter((i) => {
      const catMatch = activeCategory === 'All' || i.category === activeCategory;
      const projMatch = proj === 'All Projects' || i.project === proj;
      return catMatch && projMatch;
    }).length;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filtered.length]);

  return (
    <section className="gal-section">
      <div className="gal-container">
        {/* ── Editorial Header & Filter Pills ── */}
        <div className="gal-header">
          <div className="gal-header__left">
            <div className="gal-pill">
              <span className="gal-pill__dot">
                <img src="/images/6ac4a1873c3838069f5e8736_icon.svg" alt="" />
              </span>
              <span className="gal-pill__text">Visual Archive</span>
            </div>
            <h2 className="gal-title">Spaces Built Around Light &amp; Nature</h2>
            <p className="gal-subtitle">
              Architectural elevations, curated amenity decks, and completed landmarks across Kokapet, Narsingi &amp; Manchirevula.
            </p>
          </div>

          <div className="gal-toolbar">
          <div className="gal-filters" role="tablist" aria-label="Filter gallery by category">
            <span className="gal-filters__label" aria-hidden="true">Category</span>
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`gal-filter-btn${active ? ' is-active' : ''}`}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                >
                  <span>{category}</span>
                  <span className="gal-filter-count">{getCount(category)}</span>
                </button>
              );
            })}
          </div>

          <div className="gal-filters gal-filters--projects" role="tablist" aria-label="Filter gallery by project">
            <span className="gal-filters__label" aria-hidden="true">Project</span>
            {PROJECTS.map((project) => {
              const active = activeProject === project;
              return (
                <button
                  key={project}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`gal-filter-btn gal-filter-btn--sub${active ? ' is-active' : ''}`}
                  onClick={() => {
                    setActiveProject(project);
                    setLightboxIndex(null);
                  }}
                >
                  <span>{project}</span>
                  <span className="gal-filter-count">{getProjectCount(project)}</span>
                </button>
              );
            })}
          </div>
          </div>

          <div className="gal-mobile-filters" ref={mobileFiltersRef}>
            <div className="gal-mobile-select-wrap">
              <span className="gal-mobile-select-label">Category</span>
              <button
                type="button"
                className={`gal-mobile-select-btn${openMobileFilter === 'category' ? ' is-open' : ''}`}
                aria-expanded={openMobileFilter === 'category'}
                aria-haspopup="listbox"
                onClick={() =>
                  setOpenMobileFilter((prev) => (prev === 'category' ? null : 'category'))
                }
              >
                <span className="gal-mobile-select-text">
                  {activeCategory} ({getCount(activeCategory)})
                </span>
                <ChevronDown
                  className={`gal-mobile-select-chevron${openMobileFilter === 'category' ? ' is-open' : ''}`}
                  size={12}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
              {openMobileFilter === 'category' && (
                <ul className="gal-mobile-dropdown" role="listbox" aria-label="Gallery categories">
                  {CATEGORIES.map((category) => {
                    const active = activeCategory === category;
                    return (
                      <li key={category} role="option" aria-selected={active}>
                        <button
                          type="button"
                          className={`gal-mobile-option${active ? ' is-active' : ''}`}
                          onClick={() => {
                            setActiveCategory(category);
                            setLightboxIndex(null);
                            setOpenMobileFilter(null);
                          }}
                        >
                          <span>{category}</span>
                          <span className="gal-mobile-option-count">{getCount(category)}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="gal-mobile-select-wrap">
              <span className="gal-mobile-select-label">Project</span>
              <button
                type="button"
                className={`gal-mobile-select-btn${openMobileFilter === 'project' ? ' is-open' : ''}`}
                aria-expanded={openMobileFilter === 'project'}
                aria-haspopup="listbox"
                onClick={() =>
                  setOpenMobileFilter((prev) => (prev === 'project' ? null : 'project'))
                }
              >
                <span className="gal-mobile-select-text">
                  {activeProject} ({getProjectCount(activeProject)})
                </span>
                <ChevronDown
                  className={`gal-mobile-select-chevron${openMobileFilter === 'project' ? ' is-open' : ''}`}
                  size={12}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
              {openMobileFilter === 'project' && (
                <ul className="gal-mobile-dropdown" role="listbox" aria-label="Gallery projects">
                  {PROJECTS.map((project) => {
                    const active = activeProject === project;
                    return (
                      <li key={project} role="option" aria-selected={active}>
                        <button
                          type="button"
                          className={`gal-mobile-option${active ? ' is-active' : ''}`}
                          onClick={() => {
                            setActiveProject(project);
                            setLightboxIndex(null);
                            setOpenMobileFilter(null);
                          }}
                        >
                          <span>{project}</span>
                          <span className="gal-mobile-option-count">
                            {getProjectCount(project)}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* ── 12-Column Architectural Bento Grid ── */}
        {filtered.length > 0 ? (
          <div className="gal-bento">
            {filtered.map((item, idx) => {
              const spanClass = BENTO_CLASSES[idx % BENTO_CLASSES.length];
              // A last card left alone on its row is centred instead of leaving a gap on the right.
              const pos = idx % BENTO_CLASSES.length;
              const isLast = idx === filtered.length - 1;
              const loneClass = isLast
                ? `${pos % 2 === 0 ? ' gal-card--lone-wide' : ''}${
                    pos === 1 || pos === 4 ? ' gal-card--lone-narrow' : ''
                  }`
                : '';
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`gal-card ${spanClass}${loneClass}`}
                  onClick={() => setLightboxIndex(idx)}
                >
                  <img src={item.src} alt={item.title} loading="lazy" className="gal-card__img" />
                  <div className="gal-card__scrim" />
                  <div className="gal-card__top">
                    <span className="gal-card__tag">
                      {item.project ? `${item.project} · ${item.category}` : item.category}
                    </span>
                    <span className="gal-card__zoom" aria-hidden="true">
                      <Maximize2 size={15} strokeWidth={1.6} />
                    </span>
                  </div>
                  <div className="gal-card__bottom">
                    <h3 className="gal-card__title">{item.title}</h3>
                    <p className="gal-card__sub">{item.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="gal-empty" role="status">
            <p className="gal-empty__text">
              No media items match <strong>{activeProject}</strong> under <strong>{activeCategory}</strong>.
            </p>
            <button
              type="button"
              className="gal-filter-btn is-active"
              onClick={() => {
                setActiveCategory('All');
                setActiveProject('All Projects');
              }}
            >
              Show All Media
            </button>
          </div>
        )}

        {/* ── Saanvi CTA Band ── */}
        <div className="gal-cta">
          <div className="gal-cta__copy">
            <span className="gal-cta__kicker">Guided Site Tours</span>
            <h3 className="gal-cta__title">Experience Kokapet &amp; Narsingi in Person</h3>
            <p className="gal-cta__text">
              Walk through Saanvi Altius, Avigna, Altrix, Anvaya, and Antalya across Kokapet, Narsingi, and Manchirevula with our engineering team.
            </p>
          </div>
          <ul className="gal-cta__points">
            <li>
              <Users size={18} strokeWidth={1.6} aria-hidden="true" />
              <span>Walkthrough with our engineering team</span>
            </li>
            <li>
              <ShieldCheck size={18} strokeWidth={1.6} aria-hidden="true" />
              <span>HMDA &amp; TG-RERA approved projects</span>
            </li>
            <li>
              <Clock size={18} strokeWidth={1.6} aria-hidden="true" />
              <span>{SAANVI_CONTACT.hours}</span>
            </li>
          </ul>
          <div className="gal-cta__actions">
            <Link href="/contact-us" className="gal-cta__btn">
              <span>Book a Site Visit</span>
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <a href={SAANVI_CONTACT.phonePrimaryHref} className="gal-cta__call">
              <Phone size={14} strokeWidth={1.8} aria-hidden="true" />
              <span>or call {SAANVI_CONTACT.phonePrimary}</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── Lightbox Modal ── */}
      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          className="gal-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightboxIndex].title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="gal-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gal-lightbox__close"
              aria-label="Close gallery viewer"
              onClick={() => setLightboxIndex(null)}
            >
              ×
            </button>

            <div className="gal-lightbox__stage">
              {filtered.length > 1 && (
                <button
                  type="button"
                  className="gal-lightbox__nav gal-lightbox__nav--prev"
                  aria-label="Previous image"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
                    )
                  }
                >
                  ‹
                </button>
              )}

              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].title}
                className="gal-lightbox__img"
              />

              {filtered.length > 1 && (
                <button
                  type="button"
                  className="gal-lightbox__nav gal-lightbox__nav--next"
                  aria-label="Next image"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % filtered.length
                    )
                  }
                >
                  ›
                </button>
              )}
            </div>

            <div className="gal-lightbox__caption">
              <div>
                <p className="gal-lightbox__title">{filtered[lightboxIndex].title}</p>
                <p className="gal-lightbox__sub">{filtered[lightboxIndex].subtitle}</p>
              </div>
              <span className="gal-lightbox__counter">
                {lightboxIndex + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
