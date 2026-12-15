'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import { CATEGORY_LINKS } from '../../types/site';
import {
  PROPERTIES_DATA,
  findPropertyBySlug,
  type PropertyItem,
} from '../../data/projects';
import '../home/home-properties.css';
import './property-detail-panel.css';

export { PROPERTIES_DATA, type PropertyItem };

const LEGACY_CATEGORY_MAP: Record<string, string> = {
  'villas-ongoing': 'ongoing',
  apartments: 'ongoing',
  'villas-completed': 'completed',
};

function normalizeCategorySlug(raw: string): string {
  return LEGACY_CATEGORY_MAP[raw] ?? raw;
}

/**
 * Classifies a card photo once it has loaded so the CSS can pick the best fit:
 * very wide banners keep the "fill" look (a building would shrink to a thin strip),
 * and dark night renders get a gentle brightness lift.
 */
function tuneCardPhoto(img: HTMLImageElement | null) {
  const slide = img?.parentElement;
  if (!img || !slide || !img.naturalWidth || slide.dataset.wide !== undefined) return;
  slide.dataset.wide = img.naturalWidth / img.naturalHeight > 1.6 ? '1' : '0';
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 24;
    canvas.height = 24;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, 24, 24);
    const px = ctx.getImageData(0, 0, 24, 24).data;
    let sum = 0;
    for (let i = 0; i < px.length; i += 4) {
      sum += 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
    }
    slide.dataset.dark = sum / (px.length / 4) < 95 ? '1' : '0';
  } catch {
    // brightness check is optional
  }
}

export function PropertyCard({
  property,
  variant = 'properties',
  onSelect,
}: {
  property: PropertyItem;
  variant?: 'home' | 'properties';
  /** When given, opening the card shows its details in place instead of navigating. */
  onSelect?: (slug: string) => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const totalSlides = property.slides.length;
  const safeIdx = totalSlides > 0 ? slideIdx % totalSlides : 0;
  const sizes =
    variant === 'home' ? '100vw' : '(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px';
  const detailPath = `/property/${property.slug}`;

  const handleOpen = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onSelect) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onSelect(property.slug);
  };

  const showPrevSlide = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (totalSlides <= 1) return;
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const showNextSlide = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (totalSlides <= 1) return;
    setSlideIdx((prev) => (prev + 1) % totalSlides);
  };

  const isTextOnly = totalSlides === 0;
  const isOngoing = property.categorySlug === 'ongoing';

  return (
    <div role="listitem" className="w-dyn-item">
      <div className={`property-box${isTextOnly ? ' property-box--text-only' : ''}`}>
        {isTextOnly ? (
          <div className="property-text-card">
            <div className="property-text-card__header">
              <div className="property-badge property-badge--inline">{property.badge}</div>
              <Link href={detailPath} onClick={handleOpen} className="property-name-link w-inline-block">
                {variant === 'home' ? (
                  <h3 className="property-name">{property.name}</h3>
                ) : (
                  <h2 className="property-name">{property.name}</h2>
                )}
              </Link>
              <div className="property-location-row">
                <img
                  loading="lazy"
                  src="/images/6ad5f0689b764b5bab687967_maps-and-flags.png"
                  alt=""
                  className="property-icon property-icon--loc"
                />
                <p className="property-loc">{property.location}</p>
              </div>
            </div>

            <div className="property-text-card__body">
              <div className="property-text-card__tags">
                {property.rooms && (
                  <span className="property-text-card__tag">
                    <img
                      loading="lazy"
                      src="/images/6849015224030513cdc67ac9_Property%20Icon-3.svg"
                      alt=""
                      className="property-icon"
                    />
                    <span>{property.rooms}</span>
                  </span>
                )}
                {property.sqft && (
                  <span className="property-text-card__tag">
                    <img
                      loading="lazy"
                      src="/images/6849015224030513cdc67ac5_Property%20Icon-1.svg"
                      alt=""
                      className="property-icon"
                    />
                    <span>{property.sqft}</span>
                  </span>
                )}
              </div>

              <ul className="property-text-card__highlights">
                {property.highlights.slice(0, 3).map((item) => (
                  <li key={item}>
                    <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="property-price-box property-text-card__footer">
                <p className="property-price">{property.price}</p>
                {property.sublabel && <p className="property-price-info">{property.sublabel}</p>}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="property-image-box">
              <div className={`property-badge${property.isNewLaunch ? ' property-badge--new-launch' : ''}`}>
                {property.badge}
              </div>
              <div className="prop-card-slider">
                <div
                  className="prop-card-slider__track"
                  style={{ transform: `translate3d(-${safeIdx * 100}%, 0, 0)` }}
                >
                  {property.slides.map((slide, idx) => (
                    <div key={slide.src + idx} className="prop-card-slider__slide">
                      <img
                        aria-hidden="true"
                        alt=""
                        loading="lazy"
                        src={slide.src}
                        className="property-gallery-bg"
                      />
                      <img
                        ref={(el) => {
                          if (el?.complete) tuneCardPhoto(el);
                        }}
                        onLoad={(e) => tuneCardPhoto(e.currentTarget)}
                        loading="lazy"
                        src={slide.src}
                        alt={`${property.name} — view ${idx + 1}`}
                        sizes={sizes}
                        srcSet={slide.srcSet}
                        className="property-gallery-image"
                      />
                    </div>
                  ))}
                </div>
                {totalSlides > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={`Previous image of ${property.name}`}
                      className="property-arrow left prop-card-slider__arrow prop-card-slider__arrow--left"
                      onClick={showPrevSlide}
                    >
                      <span className="property-arrow-icon" aria-hidden="true">
                        <ArrowLeft size={16} strokeWidth={2} />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Next image of ${property.name}`}
                      className="property-arrow right prop-card-slider__arrow prop-card-slider__arrow--right"
                      onClick={showNextSlide}
                    >
                      <span className="property-arrow-icon" aria-hidden="true">
                        <ArrowRight size={16} strokeWidth={2} />
                      </span>
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className="property-content">
              <div className="property-card-head">
                <Link href={detailPath} onClick={handleOpen} className="property-name-link w-inline-block">
                  {variant === 'home' ? (
                    <h3 className="property-name">{property.name}</h3>
                  ) : (
                    <h2 className="property-name">{property.name}</h2>
                  )}
                </Link>
                <div className="property-location-row">
                  <img
                    loading="lazy"
                    src="/images/6ad5f0689b764b5bab687967_maps-and-flags.png"
                    alt=""
                    className="property-icon property-icon--loc"
                  />
                  <p className="property-loc">{property.location}</p>
                </div>
              </div>

              <div className="property-text-card__tags property-card-tags">
                {property.rooms && (
                  <span className="property-text-card__tag">
                    <img
                      loading="lazy"
                      src="/images/6849015224030513cdc67ac9_Property%20Icon-3.svg"
                      alt=""
                      className="property-icon"
                    />
                    <span>{property.rooms}</span>
                  </span>
                )}
                {property.sqft && (
                  <span className="property-text-card__tag">
                    <img
                      loading="lazy"
                      src="/images/6849015224030513cdc67ac5_Property%20Icon-1.svg"
                      alt=""
                      className="property-icon"
                    />
                    <span>{property.sqft}</span>
                  </span>
                )}
              </div>

              <div className="property-price-box property-card-footer">
                <p className={`property-price${isOngoing ? ' property-price--location' : ''}`}>
                  {property.price}
                </p>
                {property.sublabel && <p className="property-price-info">{property.sublabel}</p>}
              </div>
            </div>
          </>
        )}
        <Link href={detailPath} onClick={handleOpen} className="primary-button card w-inline-block">
          <div className="primary-button-flex property">
            <div className="primary-button-text-wrap">
              <div className="primary-button-text">View Details</div>
              <div className="primary-button-text-hover">View Details</div>
            </div>
            <div className="primary-button-arrow-wrapper">
              <div className="primary-button-arrow-wrap">
                <img
                  loading="lazy"
                  src="/images/69e723100025a4ae58731b6a_0.svg"
                  alt=""
                  className="primary-button-arrow dark"
                />
                <img
                  loading="lazy"
                  src="/images/69e723100025a4ae58731b6a_0.svg"
                  alt=""
                  className="primary-button-arrow-hover"
                />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

export function PropertiesListingSection({
  onCategoryChange,
}: {
  onCategoryChange?: (category: string) => void;
}) {
  const pathname = usePathname() || '/';
  const params = useParams<{ slug?: string }>();
  const slug = typeof params?.slug === 'string' ? params.slug : undefined;

  const isDetailRoute = pathname.startsWith('/property/') && Boolean(slug);
  const routeProperty = isDetailRoute ? findPropertyBySlug(slug) : undefined;
  const [inlineSlug, setInlineSlug] = useState<string | null>(null);
  const inlineProperty = !isDetailRoute && inlineSlug ? findPropertyBySlug(inlineSlug) : undefined;
  const selectedProperty = routeProperty ?? inlineProperty;
  const [query, setQuery] = useState('');
  const detailRef = useRef<HTMLDivElement>(null);

  const initialCat =
    !isDetailRoute && (slug || pathname.startsWith('/category/'))
      ? normalizeCategorySlug(slug || pathname.replace('/category/', ''))
      : 'all';
  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [lightbox, setLightbox] = useState<{
    items: { src: string; label: string }[];
    index: number;
  } | null>(null);

  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 992) setCardsPerView(2);
      else setCardsPerView(3);
    };
    updatePerView();
    window.addEventListener('resize', updatePerView);
    return () => window.removeEventListener('resize', updatePerView);
  }, []);

  useEffect(() => {
    setCarouselIdx(0);
    setActiveSlideIdx(0);
    setLightbox(null);
    setInlineSlug(null);
    setQuery('');
    if (isDetailRoute) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (slug) {
      setActiveCategory(normalizeCategorySlug(slug));
    } else if (pathname === '/properties' || pathname === '/projects') {
      setActiveCategory('all');
    }
  }, [slug, pathname, isDetailRoute]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const mobileFilterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMobileFilterOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (mobileFilterRef.current && !mobileFilterRef.current.contains(e.target as Node)) {
        setIsMobileFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isMobileFilterOpen]);

  // Filters and search work in place: the page, banner and scroll position stay put.
  const handleFilterClick = (categorySlug: string) => {
    setActiveCategory(categorySlug);
    setQuery('');
    setIsMobileFilterOpen(false);
    onCategoryChange?.(categorySlug);
  };

  const handleSelect = (projectSlug: string) => {
    setInlineSlug(projectSlug);
    setActiveSlideIdx(0);
    setLightbox(null);
  };

  useEffect(() => {
    if (!inlineSlug) return;
    const el = detailRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, [inlineSlug]);

  const isAll = activeCategory === 'all';
  const searchTokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const isSearching = searchTokens.length > 0;
  const visibleProperties = isSearching
    ? PROPERTIES_DATA.filter((p) => {
        const hay = [p.name, p.location, p.price, p.badge, p.categorySlug, p.slug.replace(/-/g, ' ')]
          .join(' ')
          .toLowerCase();
        return searchTokens.every((tok) => hay.includes(tok));
      })
    : isAll
      ? PROPERTIES_DATA
      : PROPERTIES_DATA.filter((p) => p.categorySlug === activeCategory);

  const otherProperties = routeProperty
    ? PROPERTIES_DATA.filter((p) => p.slug !== routeProperty.slug)
    : [];
  const maxCarouselIdx = Math.max(0, otherProperties.length - cardsPerView);
  const safeCarouselIdx = Math.min(carouselIdx, maxCarouselIdx);

  const detailGalleryItems = selectedProperty
    ? selectedProperty.slides.map((s, idx) => ({
        src: s.src,
        label: `${selectedProperty.name} — View ${idx + 1}`,
      }))
    : [];
  const safeSlideIdx = selectedProperty
    ? Math.min(activeSlideIdx, selectedProperty.slides.length - 1)
    : 0;

  return (
    <section className="section home-properties-section projects-listing">
      <div className="w-layout-blockcontainer container w-container">
        {selectedProperty && (
          <div className="prop-detail" ref={detailRef}>
            <div className="prop-detail__top">
              {routeProperty ? (
                <Link href="/properties" className="prop-detail__back">
                  ← All Projects
                </Link>
              ) : (
                <button
                  type="button"
                  className="prop-detail__back"
                  onClick={() => setInlineSlug(null)}
                >
                  ← All Projects
                </button>
              )}
              <span className="prop-detail__status">{selectedProperty.handover}</span>
            </div>

            <div className={`prop-detail__hero-grid${selectedProperty.slides.length === 0 ? ' prop-detail__hero-grid--no-media' : ''}`}>
              {selectedProperty.slides.length > 0 && (
                <div className="prop-detail__gallery-wrap">
                  <button
                    type="button"
                    className="prop-detail__main-stage"
                    onClick={() => setLightbox({ items: detailGalleryItems, index: safeSlideIdx })}
                    aria-label={`Zoom ${selectedProperty.name} image`}
                  >
                    <img
                      src={selectedProperty.slides[safeSlideIdx].src}
                      alt={`${selectedProperty.name} view ${safeSlideIdx + 1}`}
                      className="prop-detail__main-img"
                    />
                    <span className="prop-detail__zoom-pill">Click to Zoom</span>
                  </button>
                  <div className="prop-detail__thumbs">
                    {selectedProperty.slides.map((s, i) => (
                      <button
                        key={s.src}
                        type="button"
                        onClick={() => setActiveSlideIdx(i)}
                        className={`prop-detail__thumb${i === safeSlideIdx ? ' is-active' : ''}`}
                        aria-label={`Show image ${i + 1}`}
                      >
                        <img
                          src={s.src}
                          alt={`${selectedProperty.name} thumbnail ${i + 1}`}
                          className="prop-detail__thumb-img"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="prop-detail__info">
                <p className="prop-detail__loc">Project Overview &amp; Specifications</p>
                <p className="prop-detail__overview">{selectedProperty.overview}</p>

                <div className="prop-detail__specs">
                  {selectedProperty.rooms && (
                    <div>
                      <span className="prop-detail__spec-label">Configuration</span>
                      <span className="prop-detail__spec-val">{selectedProperty.rooms}</span>
                    </div>
                  )}
                  {selectedProperty.sqft && (
                    <div>
                      <span className="prop-detail__spec-label">Area / Size</span>
                      <span className="prop-detail__spec-val">{selectedProperty.sqft}</span>
                    </div>
                  )}
                  {selectedProperty.scale && (
                    <div>
                      <span className="prop-detail__spec-label">Project Scale</span>
                      <span className="prop-detail__spec-val">{selectedProperty.scale}</span>
                    </div>
                  )}
                  <div>
                    <span className="prop-detail__spec-label">Approvals / Handover</span>
                    <span className="prop-detail__spec-val">
                      {selectedProperty.rera || selectedProperty.handover}
                    </span>
                  </div>
                </div>

                <div className="prop-detail__chips">
                  {selectedProperty.highlights.map((h) => (
                    <span key={h} className="prop-detail__chip">
                      {h}
                    </span>
                  ))}
                </div>

                <div className="prop-detail__actions">
                  <Link href="/contact-us" className="prop-detail__btn-primary">
                    Schedule a Site Visit →
                  </Link>
                  {selectedProperty.mapUrl && (
                    <a
                      href={selectedProperty.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="prop-detail__btn-secondary"
                    >
                      Open in Google Maps
                    </a>
                  )}
                </div>
              </div>
            </div>

            {(selectedProperty.amenities || (selectedProperty.locationPoints && selectedProperty.locationPoints.length > 0)) && (
              <div className="prop-detail__extra">
                {selectedProperty.amenities && (
                  <section className="prop-detail__extra-card">
                    <h3>Project Amenities</h3>
                    <ul className="prop-detail__amenity-list">
                      {selectedProperty.amenities.split(',').map((a) => (
                        <li key={a.trim()}>{a.trim()}</li>
                      ))}
                    </ul>
                  </section>
                )}
                {selectedProperty.locationPoints && selectedProperty.locationPoints.length > 0 && (
                  <section className="prop-detail__extra-card">
                    <h3>Location Advantage</h3>
                    {selectedProperty.areaIntro && <p className="prop-detail__extra-intro">{selectedProperty.areaIntro}</p>}
                    <ul className="prop-detail__point-list">
                      {selectedProperty.locationPoints.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            )}

            {selectedProperty.floorPlans && selectedProperty.floorPlans.length > 0 && (
              <div className="prop-detail__plans">
                <div className="prop-detail__plans-header">
                  <h3 className="prop-detail__plans-title">Floor Plans &amp; Master Layout</h3>
                  <span className="prop-detail__plans-hint">Click any plan to view full size</span>
                </div>
                <div
                  className={`prop-detail__plans-grid${
                    selectedProperty.floorPlans.length === 1
                      ? ' prop-detail__plans-grid--single'
                      : selectedProperty.floorPlans.length === 2
                        ? ' prop-detail__plans-grid--double'
                        : ''
                  }`}
                >
                  {selectedProperty.floorPlans.map((plan, idx) => (
                    <button
                      key={plan.src}
                      type="button"
                      className="prop-detail__plan-card"
                      onClick={() =>
                        setLightbox({
                          items: selectedProperty.floorPlans ?? [],
                          index: idx,
                        })
                      }
                    >
                      <div className="prop-detail__plan-img-box">
                        <img
                          src={plan.src}
                          alt={plan.label}
                          className="prop-detail__plan-img"
                          loading="lazy"
                        />
                        <span className="prop-detail__plan-zoom">Zoom Plan</span>
                      </div>
                      <p className="prop-detail__plan-label">{plan.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {routeProperty ? (
          <div className="prop-carousel">
            <div className="prop-carousel__header">
              <div>
                <p className="prop-detail__loc">Continue Exploring</p>
                <h3 className="prop-carousel__title">Other Abhinandana Communities</h3>
              </div>
              <div className="prop-carousel__arrows">
                <button
                  type="button"
                  aria-label="Previous projects"
                  className="prop-carousel__arrow-btn"
                  disabled={safeCarouselIdx === 0}
                  onClick={() => setCarouselIdx((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={18} strokeWidth={1.8} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next projects"
                  className="prop-carousel__arrow-btn"
                  disabled={safeCarouselIdx >= maxCarouselIdx}
                  onClick={() => setCarouselIdx((i) => Math.min(maxCarouselIdx, i + 1))}
                >
                  <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="prop-carousel__viewport">
              <div
                role="list"
                className="prop-carousel__track"
                style={{
                  transform: `translate3d(-${(safeCarouselIdx * 100) / cardsPerView}%, 0, 0)`,
                }}
              >
                {otherProperties.map((property) => (
                  <div
                    key={property.slug}
                    className="prop-carousel__slide"
                    style={{ flex: `0 0 ${100 / cardsPerView}%` }}
                  >
                    <PropertyCard property={property} variant="properties" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="prop-toolbar">
            <div className="prop-filters" role="navigation" aria-label="Filter projects by category">
              <Link
                href="/properties"
                aria-current={isAll ? 'page' : undefined}
                className={`prop-filter-btn${isAll ? ' is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleFilterClick('all');
                }}
              >
                <span>All Projects</span>
                <span className="prop-filter-count">{PROPERTIES_DATA.length}</span>
              </Link>
              {CATEGORY_LINKS.map((cat) => {
                const catSlug = cat.to.replace('/category/', '');
                const active = activeCategory === catSlug;
                const count = PROPERTIES_DATA.filter((p) => p.categorySlug === catSlug).length;
                return (
                  <Link
                    key={cat.to}
                    href={cat.to}
                    aria-current={active ? 'page' : undefined}
                    className={`prop-filter-btn${active ? ' is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleFilterClick(catSlug);
                    }}
                  >
                    <span>{cat.label}</span>
                    <span className="prop-filter-count">{count}</span>
                  </Link>
                );
              })}
            </div>
            <div className="prop-mobile-filter" ref={mobileFilterRef}>
              {(() => {
                const activeLabel = isAll
                  ? 'All Projects'
                  : CATEGORY_LINKS.find((c) => c.to.replace('/category/', '') === activeCategory)
                      ?.label ?? 'All Projects';
                const activeCount = isAll
                  ? PROPERTIES_DATA.length
                  : PROPERTIES_DATA.filter((p) => p.categorySlug === activeCategory).length;
                return (
                  <>
                    <button
                      type="button"
                      className={`prop-mobile-select-btn${isMobileFilterOpen ? ' is-open' : ''}`}
                      aria-expanded={isMobileFilterOpen}
                      aria-haspopup="listbox"
                      onClick={() => setIsMobileFilterOpen((prev) => !prev)}
                    >
                      <span className="prop-mobile-select-text">
                        Projects: <strong>{activeLabel}</strong> ({activeCount})
                      </span>
                      <ChevronDown
                        className={`prop-mobile-select-chevron${isMobileFilterOpen ? ' is-open' : ''}`}
                        size={14}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </button>
                    {isMobileFilterOpen && (
                      <ul
                        className="prop-mobile-dropdown"
                        role="listbox"
                        aria-label="Project categories"
                      >
                        <li role="option" aria-selected={isAll}>
                          <button
                            type="button"
                            className={`prop-mobile-option${isAll ? ' is-active' : ''}`}
                            onClick={() => handleFilterClick('all')}
                          >
                            <span>All Projects</span>
                            <span className="prop-mobile-option-count">
                              {PROPERTIES_DATA.length}
                            </span>
                          </button>
                        </li>
                        {CATEGORY_LINKS.map((cat) => {
                          const catSlug = cat.to.replace('/category/', '');
                          const active = activeCategory === catSlug;
                          const count = PROPERTIES_DATA.filter(
                            (p) => p.categorySlug === catSlug
                          ).length;
                          return (
                            <li key={cat.to} role="option" aria-selected={active}>
                              <button
                                type="button"
                                className={`prop-mobile-option${active ? ' is-active' : ''}`}
                                onClick={() => handleFilterClick(catSlug)}
                              >
                                <span>{cat.label}</span>
                                <span className="prop-mobile-option-count">{count}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </>
                );
              })()}
            </div>
            <div className="prop-search">
              <Search size={16} strokeWidth={1.8} aria-hidden="true" className="prop-search__icon" />
              <input
                type="text"
                className="prop-search__input"
                placeholder="Search projects"
                aria-label="Search projects"
                autoComplete="off"
                enterKeyHint="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setQuery('');
                }}
              />
              {query && (
                <button
                  type="button"
                  className="prop-search__clear"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  <X size={14} strokeWidth={2} aria-hidden="true" />
                </button>
              )}
            </div>
            </div>
            {visibleProperties.length > 0 ? (
              isAll || isSearching ? (
                (() => {
                  const mediaProperties = visibleProperties.filter((p) => p.slides.length > 0);
                  const upcomingTextProperties = visibleProperties.filter((p) => p.slides.length === 0);
                  return (
                    <div className="w-dyn-list">
                      {mediaProperties.length > 0 && (
                        <div role="list" className="property-grid w-dyn-items">
                          {mediaProperties.map((property) => (
                            <PropertyCard
                              key={property.slug}
                              property={property}
                              variant="properties"
                              onSelect={handleSelect}
                            />
                          ))}
                        </div>
                      )}
                      {upcomingTextProperties.length > 0 && (
                        <div role="list" className="property-grid property-grid--upcoming-row w-dyn-items">
                          {upcomingTextProperties.map((property) => (
                            <PropertyCard
                              key={property.slug}
                              property={property}
                              variant="properties"
                              onSelect={handleSelect}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                <div className="w-dyn-list">
                  <div role="list" className="property-grid w-dyn-items">
                    {visibleProperties.map((property) => (
                      <PropertyCard
                              key={property.slug}
                              property={property}
                              variant="properties"
                              onSelect={handleSelect}
                            />
                    ))}
                  </div>
                </div>
              )
            ) : isSearching ? (
              <div className="prop-search-empty" role="status" aria-live="polite">
                <p className="prop-search-empty__title">No projects found</p>
                <p className="prop-search-empty__text">
                  Try a project name or a location such as Velimela, Kollur or Manikonda.
                </p>
                <button type="button" className="prop-search-empty__btn" onClick={() => setQuery('')}>
                  Clear search
                </button>
              </div>
            ) : (
              (() => {
                const comingSoon = {
                  status: 'Upcoming · Coming Soon',
                  eyebrow: 'Abhinandana Infra',
                  title: 'New Community Launching Soon',
                  description:
                    'Architectural master plans for this community are currently underway. Connect with our advisory team for pre-launch details or explore our active gated enclaves.',
                  image: '/images/heroes/projects-hero.webp',
                  specs: [
                    { label: 'Location', value: 'Velimela · Kollur · Manikonda' },
                    { label: 'Standards', value: 'RERA registered projects' },
                    { label: 'Status', value: 'Pre-Launch · Coming Soon' },
                    { label: 'Advisory', value: 'Early Access Open' },
                  ],
                };
                return (
                  <div className="prop-detail prop-detail--upcoming" role="status" aria-live="polite">
                    <div className="prop-detail__top">
                      <Link href="/properties" className="prop-detail__back">
                        ← All Projects
                      </Link>
                      <span className="prop-detail__status">{comingSoon.status}</span>
                    </div>

                    <div className="prop-detail__hero-grid">
                      <div className="prop-detail__main-stage prop-detail__main-stage--static">
                        <img
                          src={comingSoon.image}
                          alt={comingSoon.title}
                          className="prop-detail__main-img"
                        />
                      </div>

                      <div className="prop-detail__info">
                        <div>
                          <p className="prop-detail__loc">{comingSoon.eyebrow}</p>
                          <h2 className="prop-detail__title prop-detail__title--upcoming">
                            {comingSoon.title}
                          </h2>
                        </div>
                        <p className="prop-detail__overview">{comingSoon.description}</p>

                        <div className="prop-detail__specs">
                          {comingSoon.specs.map((spec) => (
                            <div key={spec.label}>
                              <span className="prop-detail__spec-label">{spec.label}</span>
                              <span className="prop-detail__spec-val">{spec.value}</span>
                            </div>
                          ))}
                        </div>

                        <div className="prop-detail__actions">
                          <Link href="/contact-us" className="prop-detail__btn-primary">
                            Enquire for Pre-Launch →
                          </Link>
                          <Link href="/properties" className="prop-detail__btn-secondary">
                            Explore Active Projects
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()
            )}
          </>
        )}

        {lightbox && lightbox.items[lightbox.index] && (
          <div
            className="prop-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.items[lightbox.index].label}
            onClick={() => setLightbox(null)}
          >
            <div className="prop-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="prop-lightbox__close"
                aria-label="Close zoom view"
                onClick={() => setLightbox(null)}
              >
                ×
              </button>

              <div className="prop-lightbox__stage">
                {lightbox.items.length > 1 && (
                  <button
                    type="button"
                    className="prop-lightbox__nav prop-lightbox__nav--prev"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
                          : null
                      )
                    }
                  >
                    ‹
                  </button>
                )}

                <img
                  src={lightbox.items[lightbox.index].src}
                  alt={lightbox.items[lightbox.index].label}
                  className="prop-lightbox__img"
                />

                {lightbox.items.length > 1 && (
                  <button
                    type="button"
                    className="prop-lightbox__nav prop-lightbox__nav--next"
                    aria-label="Next image"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
                      )
                    }
                  >
                    ›
                  </button>
                )}
              </div>

              <div className="prop-lightbox__caption">
                <span>{lightbox.items[lightbox.index].label}</span>
                {lightbox.items.length > 1 && (
                  <span className="prop-lightbox__counter">
                    {lightbox.index + 1} / {lightbox.items.length}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
