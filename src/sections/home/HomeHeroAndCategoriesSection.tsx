'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import { ScrollHero } from '../../components/ScrollHero';
import './home-portfolio.css';

export function HomeHeroAndCategoriesSection({ afterHero }: { afterHero?: ReactNode }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusId = window.setTimeout(() => nameInputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusId);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [modalOpen]);

  const openModal = () => {
    setStatus('idle');
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = String(new FormData(e.currentTarget).get('website') || '');
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedPhone || !/^\S+@\S+\.\S+$/.test(trimmedEmail) || !consent) {
      setStatus('error');
      setErrorMsg('Please enter your name, phone number, a valid email, and accept consent.');
      return;
    }

    const parts = trimmedName.split(/\s+/);
    const firstName = parts[0];
    const lastName = parts.slice(1).join(' ') || '-';

    setSubmitting(true);
    setStatus('idle');
    setErrorMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email: trimmedEmail,
          phone: trimmedPhone,
          interest: 'Saanvi Altius — Kokapet (Flagship 3 BHK)',
          message:
            message.trim() ||
            'Interested in Saanvi Altius gated 3 BHK luxury apartments in Kokapet.',
          consent: true,
          website,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || 'Could not submit inquiry. Please try again.');
      }
      setStatus('success');
      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section-wrap">
      <ScrollHero>
        <div className="hero-end-wrap">
          <Link
            href="/property/saanvi-altius"
            className="hero-luxury-overlay hero-luxury-overlay--link"
            aria-label="Explore Saanvi Altius in Kokapet"
          >
            <span className="hero-luxury-eyebrow">
              <span className="hero-luxury-rule" aria-hidden="true" />
              Flagship Launch · Kokapet
            </span>
            <span className="hero-luxury-rera">
              <span className="hero-end-dot" aria-hidden="true" />
              TG-RERA P02400010511
            </span>
            <span className="hero-luxury-desc">
              Gated 3 BHK Luxury Residences · 2,440 – 2,800 Sft
            </span>
            <span className="hero-luxury-headline">
              <span>Saanvi</span>
              <span className="hero-luxury-headline-accent">Altius</span>
            </span>
          </Link>
          <div className="hero-end-card">
            <div className="hero-end-info">
              <h1 className="hero-end-title">
                <Link href="/property/saanvi-altius" className="hero-end-title-link">
                  Saanvi Altius
                </Link>
              </h1>
            </div>
            <div className="hero-end-actions">
              <Link href="/property/saanvi-altius" className="hero-end-btn">
                <span>Explore Project</span>
                <span className="hero-end-btn-circle" aria-hidden="true">
                  <ArrowRight size={14} strokeWidth={1.7} />
                </span>
              </Link>
              <button type="button" className="hero-end-enquire-link" onClick={openModal}>
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </ScrollHero>
      {modalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="hero-lead-backdrop"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <div
              className="hero-lead-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="hero-lead-modal-title"
            >
              <button
                type="button"
                className="hero-lead-close"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
              >
                <X size={18} strokeWidth={2.2} aria-hidden="true" />
              </button>

              <div className="hero-lead-header">
                <div className="hero-end-eyebrow">
                  <span className="hero-end-dot" aria-hidden="true" />
                  <span>Flagship Launch · Kokapet</span>
                </div>
                <h2 id="hero-lead-modal-title" className="hero-lead-title">
                  Saanvi Altius
                </h2>
                <p className="hero-lead-subtitle">
                  Register your interest for Saanvi Altius 3 BHK gated residences in Kokapet (2,440 – 2,800 Sft).
                </p>
              </div>

              {status === 'success' ? (
                <div className="hero-lead-success" role="status">
                  <h3>Thank You!</h3>
                  <p>
                    Your inquiry for Saanvi Altius has been received. Our Kokapet advisory team will reach out shortly.
                  </p>
                  <button
                    type="button"
                    className="hero-end-btn"
                    onClick={() => setModalOpen(false)}
                  >
                    <span>Done</span>
                  </button>
                </div>
              ) : (
                <form className="hero-lead-form" onSubmit={handleSubmit} noValidate>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
                  <div className="hero-lead-field">
                    <label htmlFor="hero-lead-name">Full Name *</label>
                    <input
                      ref={nameInputRef}
                      id="hero-lead-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="hero-lead-row">
                    <div className="hero-lead-field">
                      <label htmlFor="hero-lead-phone">Phone Number *</label>
                      <input
                        id="hero-lead-phone"
                        type="tel"
                        placeholder="+91 99084 80222"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                    <div className="hero-lead-field">
                      <label htmlFor="hero-lead-email">Email Address *</label>
                      <input
                        id="hero-lead-email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="hero-lead-field">
                    <label htmlFor="hero-lead-msg">Message (Optional)</label>
                    <textarea
                      id="hero-lead-msg"
                      rows={3}
                      placeholder="Preferred flat size (2440–2800 Sft) or site visit time..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  <label className="hero-lead-consent">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />
                    <span>I authorize Saanvi Infra Properties to contact me regarding Saanvi Altius.</span>
                  </label>
                  {status === 'error' && errorMsg && (
                    <p className="hero-lead-error" role="alert">
                      {errorMsg}
                    </p>
                  )}
                  <button type="submit" className="hero-end-btn hero-lead-submit" disabled={submitting}>
                    <span>{submitting ? 'Submitting...' : 'Submit Inquiry'}</span>
                    <span className="hero-end-btn-circle" aria-hidden="true">
                      <ArrowRight size={14} strokeWidth={1.7} />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>,
          document.body,
        )}
      {afterHero}
    </div>
  );
}
