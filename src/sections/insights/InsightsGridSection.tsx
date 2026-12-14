'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { INSIGHT_ARTICLES, type BlogCategory, type InsightArticle } from '../../data/insights';
import './insights-section.css';

export { INSIGHT_ARTICLES };
export type { BlogCategory, InsightArticle };

const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Market Trends',
  'Buyer Guide',
  'Locations',
  'Landmarks',
];

const ARTICLES_PER_PAGE = 3;

export function BlogCard({
  article,
  variant = 'insights',
}: {
  article: InsightArticle;
  variant?: 'home' | 'insights';
}) {
  const sizes =
    variant === 'home' ? '100vw' : '(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px';
  return (
    <div role="listitem" className="w-dyn-item blog-item-col">
      <Link
        data-animate="blog-slide-in-up"
        href={`/blogs/${article.slug}`}
        className="blog-box w-inline-block"
      >
        <div className="blog-image-box">
          <div className="parallax-wrapper">
            <img
              src={article.image}
              loading="lazy"
              alt={article.title}
              sizes={sizes}
              srcSet={article.srcSet}
              className="parallax-image"
            />
          </div>
          <div className="blog-read-box">
            <img
              src="/images/69e7373d29fe8702ef3a3758_Vector.svg"
              loading="lazy"
              alt=""
              className="blog-read-icon"
            />
            <p className="blog-read-text">{article.readTime}</p>
          </div>
        </div>
        <div className="blog-content">
          <p className="blog-date">
            {article.category} · {article.date}
          </p>
          {variant === 'home' ? (
            <h3 className="blog-title">{article.title}</h3>
          ) : (
            <h2 className="blog-title">{article.title}</h2>
          )}
        </div>
        <div className="primary-button blog">
          <div className="primary-button-flex">
            <div className="primary-button-text-wrap">
              <div className="primary-button-text">Read More</div>
              <div className="primary-button-text-hover">Read More</div>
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
                  className="primary-button-arrow-hover dark"
                />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

type BodyBlock =
  | { kind: 'h4' | 'p'; text: string }
  | { kind: 'ul'; items: string[] };

interface ArticleSection {
  heading: string;
  blocks: BodyBlock[];
}

interface ParsedArticle {
  intro: BodyBlock[];
  sections: ArticleSection[];
  conclusion: ArticleSection | null;
}

function pushBlock(blocks: BodyBlock[], raw: string) {
  if (raw.startsWith('• ')) {
    const last = blocks[blocks.length - 1];
    if (last && last.kind === 'ul') last.items.push(raw.slice(2));
    else blocks.push({ kind: 'ul', items: [raw.slice(2)] });
  } else if (raw.startsWith('### ')) {
    blocks.push({ kind: 'h4', text: raw.slice(4) });
  } else {
    blocks.push({ kind: 'p', text: raw });
  }
}

function parseArticleBody(lines: string[]): ParsedArticle {
  const intro: BodyBlock[] = [];
  const allSections: ArticleSection[] = [];
  let current: ArticleSection | null = null;

  for (const raw of lines) {
    if (raw.startsWith('Tagged:')) continue;
    if (raw.startsWith('## ')) {
      current = { heading: raw.slice(3).replace(/\s*:\s*$/, ''), blocks: [] };
      allSections.push(current);
    } else if (current) {
      pushBlock(current.blocks, raw);
    } else {
      pushBlock(intro, raw);
    }
  }

  let conclusion: ArticleSection | null = null;
  const sections: ArticleSection[] = [];
  for (const sec of allSections) {
    if (/^conclusion$/i.test(sec.heading.trim())) {
      conclusion = sec;
    } else {
      sections.push(sec);
    }
  }

  return { intro, sections, conclusion };
}

function renderBlocks(blocks: BodyBlock[]) {
  return blocks.map((block, i) => {
    if (block.kind === 'h4') {
      return <h4 key={i} className="ins-reader__h4">{block.text}</h4>;
    }
    if (block.kind === 'ul') {
      return (
        <ul key={i} className="ins-reader__list">
          {block.items.map((item, j) => (
            <li key={j} className="ins-reader__li">{item}</li>
          ))}
        </ul>
      );
    }
    return <p key={i}>{block.text}</p>;
  });
}

/** Group leading blocks and `###` sub-points so rich sections can render sub-points in a 2-col grid. */
function splitSubPoints(blocks: BodyBlock[]) {
  const lead: BodyBlock[] = [];
  const subPoints: { title: string; blocks: BodyBlock[] }[] = [];
  let active: { title: string; blocks: BodyBlock[] } | null = null;

  for (const b of blocks) {
    if (b.kind === 'h4') {
      active = { title: b.text, blocks: [] };
      subPoints.push(active);
    } else if (active) {
      active.blocks.push(b);
    } else {
      lead.push(b);
    }
  }
  return { lead, subPoints };
}

export function InsightsGridSection() {
  const pathname = usePathname() || '/';
  const params = useParams<{ slug?: string }>();
  const slug = typeof params?.slug === 'string' ? params.slug : undefined;
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [isCatMenuOpen, setIsCatMenuOpen] = useState(false);
  const catMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isCatMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setIsCatMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isCatMenuOpen]);

  const selectedArticle =
    (pathname.startsWith('/insights/') || pathname.startsWith('/blogs/')) && slug
      ? INSIGHT_ARTICLES.find((a) => a.slug === slug)
      : undefined;

  const baseArticles = selectedArticle
    ? INSIGHT_ARTICLES.filter((a) => a.slug !== selectedArticle.slug)
    : INSIGHT_ARTICLES;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = selectedArticle
    ? baseArticles
    : baseArticles.filter((article) => {
        const catMatch = activeCategory === 'All' || article.category === activeCategory;
        if (!catMatch) return false;
        if (!trimmedQuery) return true;
        return (
          article.title.toLowerCase().includes(trimmedQuery) ||
          article.summary.toLowerCase().includes(trimmedQuery) ||
          article.category.toLowerCase().includes(trimmedQuery)
        );
      });

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const gridArticles = selectedArticle
    ? filteredArticles
    : filteredArticles.slice((safePage - 1) * ARTICLES_PER_PAGE, safePage * ARTICLES_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory, slug]);

  useEffect(() => {
    if (selectedArticle) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedArticle]);

  return (
    <section className="section insight">
      <div className="w-layout-blockcontainer container w-container">
        {selectedArticle && (() => {
          const parsed = parseArticleBody(selectedArticle.body);
          const wideFlags = parsed.sections.map((s) =>
            s.blocks.some((b) => b.kind === 'h4') || s.blocks.length >= 6
          );
          const narrowIndices = wideFlags
            .map((isWide, idx) => (isWide ? -1 : idx))
            .filter((idx) => idx !== -1);
          // Avoid an orphan single narrow card on the last row of the 2-col grid.
          if (narrowIndices.length % 2 === 1) {
            wideFlags[narrowIndices[narrowIndices.length - 1]] = true;
          }

          return (
            <article className="ins-detail">
              <div className="ins-reader__top">
                <Link href="/blogs" className="ins-reader__back">
                  ← All Blogs
                </Link>
                <span className="ins-reader__pill">
                  {selectedArticle.category} · {selectedArticle.date} · {selectedArticle.readTime}
                </span>
              </div>

              <div className="ins-detail__intro-grid">
                <div className="ins-detail__media">
                  <img
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    className="ins-detail__media-img"
                  />
                  <span className="ins-detail__media-tag">
                    {selectedArticle.category} · {selectedArticle.readTime}
                  </span>
                </div>

                <div className="ins-detail__lead-card">
                  <span className="ins-detail__eyebrow">Article Overview</span>
                  <h2 className="ins-detail__title">{selectedArticle.title}</h2>
                  <div className="ins-detail__lead-body">
                    {renderBlocks(parsed.intro)}
                  </div>
                  {parsed.sections.length > 0 && (
                    <nav className="ins-detail__toc" aria-label="Article sections">
                      <span className="ins-detail__toc-label">In This Guide</span>
                      <div className="ins-detail__toc-links">
                        {parsed.sections.map((sec, idx) => (
                          <a
                            key={idx}
                            href={`#article-sec-${idx}`}
                            className="ins-detail__toc-link"
                          >
                            <span className="ins-detail__toc-num">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{sec.heading}</span>
                          </a>
                        ))}
                      </div>
                    </nav>
                  )}
                </div>
              </div>

              {parsed.sections.length > 0 && (
                <div className="ins-detail__sections">
                  {parsed.sections.map((sec, idx) => {
                    const isWide = wideFlags[idx];
                    const { lead, subPoints } = splitSubPoints(sec.blocks);
                    return (
                      <section
                        key={idx}
                        id={`article-sec-${idx}`}
                        className={`ins-detail__section-card${isWide ? ' is-wide' : ''}`}
                      >
                        <div className="ins-detail__sec-head">
                          <span className="ins-detail__sec-num">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h3 className="ins-detail__sec-title">{sec.heading}</h3>
                        </div>

                        {subPoints.length > 0 ? (
                          <>
                            {lead.length > 0 && (
                              <div className="ins-reader__body">{renderBlocks(lead)}</div>
                            )}
                            <div className="ins-detail__subpoints">
                              {subPoints.map((sp, spIdx) => (
                                <div key={spIdx} className="ins-detail__subpoint">
                                  <h4 className="ins-reader__h4">{sp.title}</h4>
                                  <div className="ins-reader__body">
                                    {renderBlocks(sp.blocks)}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </>
                        ) : (
                          <div className="ins-reader__body">{renderBlocks(sec.blocks)}</div>
                        )}
                      </section>
                    );
                  })}
                </div>
              )}

              <div className="ins-detail__takeaway">
                <div className="ins-detail__takeaway-inner">
                  <span className="ins-detail__takeaway-eyebrow">
                    {parsed.conclusion ? parsed.conclusion.heading : 'Next Step'}
                  </span>
                  {parsed.conclusion && (
                    <div className="ins-detail__takeaway-body">
                      {renderBlocks(parsed.conclusion.blocks)}
                    </div>
                  )}
                  <div className="ins-reader__actions ins-reader__actions--dark">
                    <Link href="/contact-us" className="ins-reader__btn-primary">
                      <span>Enquire about a Site Visit</span>
                      <span className="ins-reader__btn-arrow" aria-hidden="true">
                        <ArrowRight size={14} strokeWidth={1.7} />
                      </span>
                    </Link>
                    <Link href="/properties" className="ins-reader__btn-secondary">
                      <span>Explore Projects</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })()}

        {selectedArticle ? (
          <h2 className="ins-more-heading">More Articles &amp; Market Guides</h2>
        ) : (
          <div className="ins-toolbar" aria-label="Filter and search blogs">
            <div className="ins-categories" role="tablist" aria-label="Blog categories">
              {BLOG_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                const count =
                  category === 'All'
                    ? INSIGHT_ARTICLES.length
                    : INSIGHT_ARTICLES.filter((a) => a.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`ins-cat-btn${active ? ' is-active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    <span>{category}</span>
                    <span className="ins-cat-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="ins-mobile-filter" ref={catMenuRef}>
              <button
                type="button"
                className={`ins-mobile-select-btn${isCatMenuOpen ? ' is-open' : ''}`}
                aria-expanded={isCatMenuOpen}
                aria-haspopup="listbox"
                onClick={() => setIsCatMenuOpen((prev) => !prev)}
              >
                <span className="ins-mobile-select-text">
                  Category: <strong>{activeCategory}</strong> (
                  {activeCategory === 'All'
                    ? INSIGHT_ARTICLES.length
                    : INSIGHT_ARTICLES.filter((a) => a.category === activeCategory).length}
                  )
                </span>
                <ChevronDown
                  className={`ins-mobile-select-chevron${isCatMenuOpen ? ' is-open' : ''}`}
                  size={14}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
              {isCatMenuOpen && (
                <ul className="ins-mobile-dropdown" role="listbox" aria-label="Blog categories">
                  {BLOG_CATEGORIES.map((category) => {
                    const active = activeCategory === category;
                    const count =
                      category === 'All'
                        ? INSIGHT_ARTICLES.length
                        : INSIGHT_ARTICLES.filter((a) => a.category === category).length;
                    return (
                      <li key={category} role="option" aria-selected={active}>
                        <button
                          type="button"
                          className={`ins-mobile-option${active ? ' is-active' : ''}`}
                          onClick={() => {
                            setActiveCategory(category);
                            setIsCatMenuOpen(false);
                          }}
                        >
                          <span>{category}</span>
                          <span className="ins-mobile-option-count">{count}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="ins-search-wrap">
              <Search
                className="ins-search-icon"
                size={16}
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                type="search"
                className="ins-search-input"
                aria-label="Search blogs"
                placeholder="Search blogs (Velimela, villas, Manikonda...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        )}

        {gridArticles.length > 0 ? (
          <div className="w-dyn-list">
            <div role="list" className="blog-cms w-dyn-items">
              {gridArticles.map((article) => (
                <BlogCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        ) : (
          <div className="ins-empty" role="status">
            <p className="ins-empty__text">No articles matched your search or category filter.</p>
            <button
              type="button"
              className="ins-cat-btn is-active"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}

        {!selectedArticle && totalPages > 1 && (
          <nav className="ins-pagination" aria-label="Blog pagination">
            <button
              type="button"
              className="ins-page-btn"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                aria-current={pageNum === safePage ? 'page' : undefined}
                className={`ins-page-btn ins-page-btn--num${pageNum === safePage ? ' is-active' : ''}`}
                onClick={() => setCurrentPage(pageNum)}
              >
                {pageNum}
              </button>
            ))}
            <button
              type="button"
              className="ins-page-btn"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
