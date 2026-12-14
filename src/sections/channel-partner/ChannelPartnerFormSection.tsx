'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { SAANVI_CONTACT } from '../../types/site';
import '../contact/contact-cards.css';

type FieldKey = 'firstName' | 'lastName' | 'company' | 'email' | 'phone' | 'city' | 'consent';
type FieldErrors = Partial<Record<FieldKey, string>>;

interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}

function TextField({ id, label, value, onChange, error, placeholder, type = 'text', autoComplete, required = true }: TextFieldProps) {
  return (
    <div className="contact-field">
      <label htmlFor={id} className="contact-field-label">
        {label}
        {!required && <span style={{ opacity: 0.6 }}> (optional)</span>}
      </label>
      <input
        className={`contact-input w-input${error ? ' is-error' : ''}`}
        maxLength={200}
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && (
        <p id={`${id}-error`} className="contact-field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function ChannelPartnerFormSection() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [reraNumber, setReraNumber] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const clearError = (key: FieldKey) =>
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });

  const bind = (key: FieldKey, setter: (v: string) => void) => (v: string) => {
    setter(v);
    clearError(key);
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!firstName.trim()) next.firstName = 'Please enter your first name.';
    if (!lastName.trim()) next.lastName = 'Please enter your last name.';
    if (!company.trim()) next.company = 'Please enter your firm or agency name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (phone.replace(/\D/g, '').length < 7) next.phone = 'Please enter a valid phone number.';
    if (!city.trim()) next.city = 'Please enter your city or operating area.';
    if (!consent) next.consent = 'Please confirm consent before submitting.';
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (submitting) return;
    const website = String(new FormData(e.currentTarget).get('website') || '');

    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setStatus('idle');
    try {
      const res = await fetch('/api/channel-partner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, company, email, phone, city, reraNumber, message, consent, website }),
      });
      if (!res.ok) {
        setStatus('error');
      } else {
        setStatus('success');
        setFirstName('');
        setLastName('');
        setCompany('');
        setEmail('');
        setPhone('');
        setCity('');
        setReraNumber('');
        setMessage('');
        setConsent(false);
      }
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section contact-page-section is-in-view">
      <div className="contact-section-container">
        <div className="contact-shell contact-reveal" style={{ '--reveal-delay': '0ms' } as React.CSSProperties}>
          <div className="contact-aside">
            <div>
              <div className="contact-pill">
                <span className="contact-pill-dot" aria-hidden="true" />
                <span className="contact-pill-text">Channel Partner Program</span>
              </div>
              <h2 className="contact-aside-title">Partner With Saanvi Infra Properties</h2>
              <p className="contact-aside-desc">
                Register your firm to work with us on Saanvi Altius and our other projects across Kokapet, Narsingi &amp;
                Manchirevula. Our sales team will get in touch with partner details and next steps.
              </p>
            </div>

            <div className="contact-aside-highlights">
              <div className="contact-aside-item">
                <span className="contact-aside-kicker">Partner Desk</span>
                <div className="contact-aside-links">
                  <a href="tel:+919000111485" className="contact-aside-link">
                    +91 90001 11485
                  </a>
                  <span style={{ color: 'rgba(255,255,255,0.35)' }} aria-hidden="true">/</span>
                  <a href="tel:+919908480222" className="contact-aside-link">
                    +91 99084 80222
                  </a>
                </div>
              </div>
              <div className="contact-aside-item">
                <span className="contact-aside-kicker">Email</span>
                <div className="contact-aside-links">
                  <a href={`mailto:${SAANVI_CONTACT.salesEmail}`} className="contact-aside-link">
                    {SAANVI_CONTACT.salesEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-panel w-form">
            <form id="channel-partner-form" className="contact-form" onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
              />
              <div className="contact-form-grid">
                <TextField id="CP-First-Name" label="First Name" placeholder="e.g. Ravi" autoComplete="given-name" value={firstName} onChange={bind('firstName', setFirstName)} error={errors.firstName} />
                <TextField id="CP-Last-Name" label="Last Name" placeholder="e.g. Reddy" autoComplete="family-name" value={lastName} onChange={bind('lastName', setLastName)} error={errors.lastName} />
                <TextField id="CP-Company" label="Firm / Agency Name" placeholder="e.g. Reddy Realty" autoComplete="organization" value={company} onChange={bind('company', setCompany)} error={errors.company} />
                <TextField id="CP-City" label="City / Operating Area" placeholder="e.g. Hyderabad – Gachibowli" autoComplete="address-level2" value={city} onChange={bind('city', setCity)} error={errors.city} />
                <TextField id="CP-Email" label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={bind('email', setEmail)} error={errors.email} />
                <TextField id="CP-Phone" label="Phone Number" type="tel" placeholder="+91 90001 11485" autoComplete="tel" value={phone} onChange={bind('phone', setPhone)} error={errors.phone} />
              </div>

              <TextField id="CP-RERA" label="TG-RERA Agent Registration No." placeholder="e.g. A02400001234" required={false} value={reraNumber} onChange={setReraNumber} />

              <div className="contact-field">
                <label htmlFor="CP-Message" className="contact-field-label">
                  Message<span style={{ opacity: 0.6 }}> (optional)</span>
                </label>
                <textarea
                  id="CP-Message"
                  name="CP-Message"
                  rows={4}
                  maxLength={2000}
                  placeholder="Years in real estate, team size, or the projects you'd like to work on..."
                  className="contact-input textarea w-input"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="contact-form-footer">
                <div className="contact-consent-wrap">
                  <label className="w-checkbox checkbox-field">
                    <input
                      type="checkbox"
                      id="CP-Consent"
                      required
                      className="w-checkbox-input checkbox"
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'CP-Consent-error' : undefined}
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        clearError('consent');
                      }}
                    />
                    <span className="checkbox-label w-form-label">
                      I agree to let Saanvi Infra Properties contact me about the channel partner program.
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="CP-Consent-error" className="contact-field-error">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <button type="submit" className="contact-submit-btn" disabled={submitting}>
                  {submitting && <span className="contact-btn-spinner" aria-hidden="true" />}
                  <span>{submitting ? 'Registering...' : 'Register as Partner'}</span>
                  {!submitting && <ArrowRight className="contact-link-arrow" size={15} strokeWidth={1.6} aria-hidden="true" />}
                </button>
              </div>
            </form>

            <div className="form-success w-form-done" role="status" style={{ display: status === 'success' ? 'block' : undefined }}>
              <div>Thank you! Your channel partner registration has been received. Our team will contact you shortly.</div>
            </div>
            <div className="form-error w-form-fail" role="alert" style={{ display: status === 'error' ? 'block' : undefined }}>
              <div className="text-block">
                Something went wrong while submitting the form. Please call +91 90001 11485 or email {SAANVI_CONTACT.salesEmail}.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
