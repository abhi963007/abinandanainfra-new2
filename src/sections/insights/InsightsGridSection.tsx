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
        {selectedArticle && (
          <article className="ins-reader">
            <div className="ins-reader__top">
              <Link href="/blogs" className="ins-reader__back">
                ← All Blogs
              </Link>
              <span className="ins-reader__pill">
                {selectedArticle.category} · {selectedArticle.date} · {selectedArticle.readTime}
              </span>
            </div>

            <div className="ins-reader__grid">
              <div className="ins-reader__img-wrap">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="ins-reader__img"
                />
              </div>

              <div className="ins-reader__content">
                <div className="ins-reader__body">
                  {selectedArticle.body.map((para, i) => {
                    if (para.startsWith('### ')) return <h4 key={i} className="ins-reader__h4">{para.slice(4)}</h4>;
                    if (para.startsWith('## ')) return <h3 key={i} className="ins-reader__h3">{para.slice(3)}</h3>;
                    if (para.startsWith('• ')) return <p key={i} className="ins-reader__li">{para.slice(2)}</p>;
                    return <p key={i}>{para}</p>;
                  })}
                </div>

                <div className="ins-reader__actions">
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
        )}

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
