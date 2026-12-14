'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PageBannerSection } from '../components/PageBannerSection';
import { useWebflowPage } from '../hooks/useWebflowPage';
import { PAGE_META, type PageMeta } from '../types/site';
import './legal-page.css';

interface LegalClause {
  num: string;
  title: string;
  body: string;
}

interface LegalPageConfig {
  meta: PageMeta;
  bannerTitle: 'Disclaimer' | 'Privacy Policy';
  eyebrow: string;
  heading: string;
  intro: string;
  clauses: LegalClause[];
}

const DISCLAIMER_CONFIG: LegalPageConfig = {
  meta: PAGE_META.disclaimer,
  bannerTitle: 'Disclaimer',
  eyebrow: 'Legal & Regulatory Disclosure',
  heading: 'Website Content, Architectural Visuals & RERA Notice',
  intro:
    'This website is operated by Saanvi Infra Properties to present general project information regarding our luxury residential apartment communities across Kokapet, Narsingi, Manchirevula, and Alkapur Township in West Hyderabad.',
  clauses: [
    {
      num: '01',
      title: 'General Informational Purpose Only',
      body: 'All specifications, layouts, dimensions, brochures, commute estimates, and project summaries published on this website are provided solely for general guidance. Nothing contained herein constitutes an offer, invitation to offer, solicitation, or legally binding commitment.',
    },
    {
      num: '02',
      title: 'Architectural Renders & Visual Representations',
      body: '3D elevations, walkthrough animations, amenity mockups, landscaping visuals, and interior photographs are artistic impressions prepared to illustrate the conceptual design intent of our communities. Actual finished elevations, hardscape, flora, and fixtures may vary within approved engineering tolerances.',
    },
    {
      num: '03',
      title: 'TG-RERA & HMDA Statutory Compliance',
      body: 'Saanvi Infra Properties develops residential communities in compliance with applicable HMDA / GHMC approvals and Telangana Real Estate Regulatory Authority (TG-RERA) registrations. Prospective buyers are encouraged to verify official project registration numbers, sanctioned plan copies, and milestone schedules directly with our Kokapet office prior to booking.',
    },
    {
      num: '04',
      title: 'Pricing, Area & Specifications Subject to Buyer Agreement',
      body: 'Unit pricing, built-up areas, possession timelines, clubhouse amenities, and payment schedules are subject to revision without prior notice and are governed exclusively by the terms recorded in the signed Allotment Letter and Agreement of Sale.',
    },
    {
      num: '05',
      title: 'Limitation of Liability & External Links',
      body: 'While we take care to keep project updates current, Saanvi Infra Properties shall not be liable for any direct or indirect loss arising from reliance on website material, third-party map embeds, or external links.',
    },
  ],
};

const PRIVACY_CONFIG: LegalPageConfig = {
  meta: PAGE_META.privacy,
  bannerTitle: 'Privacy Policy',
  eyebrow: 'Data Protection & User Trust',
  heading: 'How Saanvi Infra Properties Collects & Protects Your Information',
  intro:
    'Saanvi Infra Properties respects your privacy and is committed to protecting the personal contact details you share when enquiring about our residential communities or subscribing to property alerts.',
  clauses: [
    {
      num: '01',
      title: 'Information We Collect',
      body: 'When you submit an enquiry form, schedule a guided site visit, or subscribe to Property Alerts, we collect the contact details you voluntarily provide—such as your name, email address, phone number, preferred project, and enquiry notes.',
    },
    {
      num: '02',
      title: 'How We Use Your Information',
      body: 'Your details are used strictly to respond to project enquiries, share verified floor plans, brochures, and RERA dockets, coordinate guided visits to our Kokapet, Narsingi, and Manchirevula sites, and deliver requested project updates.',
    },
    {
      num: '03',
      title: 'Information Sharing & Loan / Statutory Coordination',
      body: 'We do not sell or rent your personal contact details to third-party marketers. Information may be shared only with authorized internal advisory teams, partner financial institutions when you request home loan assistance, or regulatory authorities when required by law.',
    },
    {
      num: '04',
      title: 'Data Security & Retention',
      body: 'We maintain reasonable administrative and technical safeguards to protect submitted enquiry and subscription records against unauthorized access, alteration, or disclosure, retaining records only as long as necessary to service your request or comply with statutory obligations.',
    },
    {
      num: '05',
      title: 'Your Privacy Rights & Opt-Out',
      body: 'You may request access to, correction of, or deletion of your personal contact details—or unsubscribe from Property Alerts communications at any time—by emailing our compliance desk with your registered email or phone number.',
    },
  ],
};

function LegalPageLayout({ config }: { config: LegalPageConfig }) {
  useWebflowPage(config.meta.wfPage, config.meta.title);
  const router = useRouter();
  const isDisclaimer = config.meta.key === 'disclaimer';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isMobileMenuOpen]);

  const handleSelectDoc = (path: string) => {
    setIsMobileMenuOpen(false);
    router.push(path);
  };

  return (
    <>
      <Navbar />
      <PageBannerSection title={config.bannerTitle} />
      <section className="legal-page-section">
        <div className="legal-container">
          <div className="legal-topbar">
            <nav className="legal-switcher" aria-label="Legal documents">
              <Link
                href="/disclaimer"
                aria-current={isDisclaimer ? 'page' : undefined}
                className={`legal-switch-pill${isDisclaimer ? ' is-active' : ''}`}
              >
                Disclaimer
              </Link>
              <Link
                href="/privacy-policy"
                aria-current={!isDisclaimer ? 'page' : undefined}
                className={`legal-switch-pill${!isDisclaimer ? ' is-active' : ''}`}
              >
                Privacy Policy
              </Link>
            </nav>

            <div className="legal-mobile-switcher" ref={mobileMenuRef}>
              <button
                type="button"
                className={`legal-mobile-select-btn${isMobileMenuOpen ? ' is-open' : ''}`}
                aria-expanded={isMobileMenuOpen}
                aria-haspopup="listbox"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              >
                <span className="legal-mobile-select-text">
                  Document: <strong>{isDisclaimer ? 'Disclaimer' : 'Privacy Policy'}</strong>
                </span>
                <ChevronDown
                  className={`legal-mobile-select-chevron${isMobileMenuOpen ? ' is-open' : ''}`}
                  size={14}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
              {isMobileMenuOpen && (
                <ul className="legal-mobile-dropdown" role="listbox" aria-label="Legal documents">
                  <li role="option" aria-selected={isDisclaimer}>
                    <button
                      type="button"
                      className={`legal-mobile-option${isDisclaimer ? ' is-active' : ''}`}
                      onClick={() => handleSelectDoc('/disclaimer')}
                    >
                      <span>Disclaimer</span>
                    </button>
                  </li>
                  <li role="option" aria-selected={!isDisclaimer}>
                    <button
                      type="button"
                      className={`legal-mobile-option${!isDisclaimer ? ' is-active' : ''}`}
                      onClick={() => handleSelectDoc('/privacy-policy')}
                    >
                      <span>Privacy Policy</span>
                    </button>
                  </li>
                </ul>
              )}
            </div>

            <p className="legal-updated">Effective: 2026 · Hyderabad, India</p>
          </div>

          <div className="legal-intro-card">
            <span className="legal-intro-eyebrow">{config.eyebrow}</span>
            <h2 className="legal-intro-heading">{config.heading}</h2>
            <p className="legal-intro-text">{config.intro}</p>
          </div>

          <div className="legal-clauses">
            {config.clauses.map((clause) => (
              <article key={clause.num} className="legal-clause-card">
                <div className="legal-clause-num" aria-hidden="true">
                  {clause.num}
                </div>
                <div>
                  <h3 className="legal-clause-title">{clause.title}</h3>
                  <p className="legal-clause-body">{clause.body}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="legal-contact-card">
            <div>
              <span className="legal-contact-kicker">Official Compliance Desk</span>
              <h3 className="legal-contact-title">Saanvi Infra Properties</h3>
              <p className="legal-contact-meta">
                Email: <a href="mailto:saanviinfrasales@gmail.com">saanviinfrasales@gmail.com</a> · Phone:{' '}
                <a href="tel:+919000111485">+91 90001 11485</a> / <a href="tel:+919908480222">+91 99084 80222</a>
                <br />
                Head Office: Flat No. 601, Saanvi Srinilayam, Beside Allu Studios, Kokapet, Ranga Reddy, Telangana – 500075
              </p>
            </div>
            <Link href="/contact-us" className="legal-contact-btn">
              <span>Contact Our Desk</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      <Footer variant="base" wfPageId={config.meta.wfPage} />
    </>
  );
}

export function DisclaimerPage() {
  return <LegalPageLayout config={DISCLAIMER_CONFIG} />;
}

export function PrivacyPolicyPage() {
  return <LegalPageLayout config={PRIVACY_CONFIG} />;
}
