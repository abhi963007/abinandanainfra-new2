'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FOOTER_CATEGORY_LINKS, FOOTER_LINKS, SITE_CONTACT, isRouteActive } from '../types/site';
import { BrandLogo } from './BrandLogo';
import './footer-custom.css';

interface FooterProps {
  variant?: 'base' | 'sticky';
  wfPageId: string;
}

export function Footer({ variant = 'base', wfPageId }: FooterProps) {
  const pathname = usePathname() || '/';
  const isHome = isRouteActive(pathname, '/');

  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const footerClass =
    variant === 'sticky'
      ? 'main-footer w-variant-34aafd92-ce08-b1bd-0c21-5cb229b35455'
      : 'main-footer';

  const handleNewsletterSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const form = e.currentTarget;
    if (!email.trim()) return;
    setSubmitting(true);
    setStatus('idle');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          website: String(new FormData(form).get('website') || ''),
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer data-wf--main-footer--variant={variant} className={footerClass}>
      <div className="footer-widgets">
        <div className="w-layout-blockcontainer container w-container">
          <div className="w-layout-grid footer-grid">
            <div className="footer-box">
              <Link
                href="/"
                aria-current={isHome ? 'page' : undefined}
                aria-label="Abhinandana Infra Home"
                className={`footer-brand-link w-inline-block${isHome ? ' w--current' : ''}`}
              >
                <BrandLogo variant="dark" compact height={52} />
              </Link>
              <p className="footer-tagline">
                Sunshine your dreams — villas, apartments and commercial spaces by Hyderabad&apos;s trusted builders since 2005.
              </p>
              <p className="footer-title-two">Property Alerts</p>
              <div className="newsletter-form-block w-form">
                <form
                  id="wf-form-Newsletters-Form"
                  name="wf-form-Newsletters-Form"
                  data-name="Newsletters Form"
                  method="get"
                  className="newsletter-form"
                  data-wf-page-id={wfPageId}
                  data-wf-element-id="b926c413-e91d-1e1e-c954-c275f3f5f58a"
                  onSubmit={handleNewsletterSubmit}
                  style={{ display: status === 'success' ? 'none' : undefined }}
                >
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
                  <input
                    className="newsletter-input w-input"
                    maxLength={256}
                    name="Email"
                    data-name="Email"
                    aria-label="Email"
                    placeholder="Email Address"
                    type="email"
                    id="Email"
                    required
                    value={email}
                    onChange={(ev) => setEmail(ev.target.value)}
                  />
                  <input
                    type="submit"
                    data-wait="Please wait..."
                    className="primary-button newsletter w-button"
                    value={submitting ? 'Please wait...' : 'Subscribe'}
                    disabled={submitting}
                  />
                </form>
                <div
                  className="form-success w-form-done"
                  style={{ display: status === 'success' ? 'block' : undefined }}
                >
                  <div>Thanks! You&apos;re subscribed to Abhinandana Infra updates.</div>
                </div>
                <div
                  className="form-error w-form-fail"
                  style={{ display: status === 'error' ? 'block' : undefined }}
                >
                  <div>We could not subscribe you right now. Please email info@abinandanainfra.com.</div>
                </div>
              </div>
            </div>
            <div className="footer-links-wrap footer-links-cols">
              <div className="footer-col-group">
                <p className="footer-title footer-col-label">Pages</p>
                <div className="footer-col-items">
                  {FOOTER_LINKS.map((item) => {
                    const active = isRouteActive(pathname, item.to);
                    return (
                      <Link
                        key={item.to}
                        href={item.to}
                        aria-current={active ? 'page' : undefined}
                        className={`footer-link${active ? ' w--current' : ''}`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
              <div className="footer-col-group">
                <p className="footer-title footer-col-label">Categories</p>
                <div className="footer-col-items">
                  {FOOTER_CATEGORY_LINKS.map((cat) => {
                    const active = pathname.replace(/\/+$/, '') === cat.to;
                    return (
                      <Link
                        key={cat.to}
                        href={cat.to}
                        aria-current={active ? 'page' : undefined}
                        className={`footer-link${active ? ' w--current' : ''}`}
                      >
                        {cat.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
              <div className="footer-col-group">
                <p className="footer-title footer-col-label">Get in touch</p>
                <div className="footer-col-items footer-col-items--contact">
                  <a href={SITE_CONTACT.phonePrimaryHref} className="footer-link">
                    {SITE_CONTACT.phonePrimary}
                  </a>
                  <a href={`mailto:${SITE_CONTACT.salesEmail}`} className="footer-link">
                    {SITE_CONTACT.salesEmail}
                  </a>
                  <a href={SITE_CONTACT.phoneSecondaryHref} className="footer-link">
                    {SITE_CONTACT.phoneSecondary}
                  </a>
                  <p className="footer-contact-note">{SITE_CONTACT.hqAddress}</p>
                </div>
              </div>
              <div className="footer-col-group">
                <p className="footer-title footer-col-label">Follow us</p>
                <div className="footer-col-items footer-col-items--social">
                  <a
                    href={SITE_CONTACT.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="social-box-two w-inline-block"
                  >
                    <img
                      loading="lazy"
                      src="/images/69e86eda8b940aef2648e435_Mask%20group.svg"
                      alt=""
                      className="social-two-icon"
                    />
                    <p className="social-two-text">Facebook</p>
                  </a>
                  <a
                    href={SITE_CONTACT.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="social-box-two w-inline-block"
                  >
                    <img
                      loading="lazy"
                      src="/images/69e86f7166b5cd5188f17bb0_4.svg"
                      alt=""
                      className="social-two-icon"
                    />
                    <p className="social-two-text">Instagram</p>
                  </a>
                  <a
                    href={SITE_CONTACT.social.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="social-box-two w-inline-block"
                  >
                    <svg
                      className="social-two-icon social-two-icon--svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="5" width="20" height="14" rx="4" />
                      <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
                    </svg>
                    <p className="social-two-text">YouTube</p>
                  </a>
                  <a
                    href={SITE_CONTACT.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="social-box-two w-inline-block"
                  >
                    <svg
                      className="social-two-icon social-two-icon--svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
                    </svg>
                    <p className="social-two-text">LinkedIn</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="w-layout-blockcontainer container w-container">
          <div className="copyright-box">
            <p className="copyright-text">
              © 2026{' '}
              <Link
                href="/"
                target="_self"
                aria-current={isHome ? 'page' : undefined}
                className={`copyright-link${isHome ? ' w--current' : ''}`}
              >
                Abhinandana Infra Realty LLP
              </Link>
              . All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
