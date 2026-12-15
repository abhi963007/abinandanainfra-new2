'use client';

import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, X } from 'lucide-react';
import { CAREERS } from '../../data/careers';
import { SITE_CONTACT } from '../../types/site';
import './content-pages.css';
import './careers-page.css';

const FACTS = [
  { value: '2005', label: 'Founded' },
  { value: '40+', label: 'Projects delivered' },
  { value: 'Hyderabad', label: 'Where we build' },
];

/** Centred popup: backdrop click / Esc / close button to dismiss. */
function Modal({
  open,
  onClose,
  label,
  narrow = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  narrow?: boolean;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;
  return createPortal(
    <div className="cr-modal" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <div className={`cr-modal-card${narrow ? ' is-narrow' : ''}`} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="cr-modal-close" onClick={onClose} aria-label="Close">
          <X size={18} aria-hidden="true" />
        </button>
        <div className="cr-modal-scroll" data-lenis-prevent>
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function CareersSection() {
  const [openJob, setOpenJob] = useState<number | null>(null);
  const [applyOpen, setApplyOpen] = useState(false);
  const [role, setRole] = useState(CAREERS.positions[0]?.title ?? '');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [error, setError] = useState('');
  const job = openJob === null ? null : CAREERS.positions[openJob];

  const openApply = (title: string) => {
    if (title) setRole(title);
    setOpenJob(null);
    setStatus('idle');
    setApplyOpen(true);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const val = (k: string) => String(d.get(k) || '').trim();
    const [firstName, ...rest] = val('name').split(/\s+/);
    const details = [
      ['Current location', val('location')],
      ['Qualifications', val('qualifications')],
      ['Total experience', val('experience')],
      ['Experience in related field', val('related')],
      ['Notice period', val('notice')],
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`);
    const message = [`Application for ${role}`, ...details, val('message')].filter(Boolean).join('\n');
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName: rest.join(' ') || '-',
          email: val('email'),
          phone: val('mobile'),
          interest: `Careers — ${role}`,
          message,
          consent: d.get('consent') === 'on',
          website: val('website'),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json?.ok) throw new Error(json?.error || 'Could not send your application.');
      setStatus('ok');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <>
      {/* Who we are */}
      <section className="section cr-section cr-about">
        <div className="cr-wrap cr-about-grid">
          <div className="cr-about-text">
            <p className="cx-kicker">Who we are</p>
            <h2 className="cr-title">Building since 2005</h2>
            <p className="cr-intro">{CAREERS.intro}</p>
          </div>
          <ul className="cr-facts">
            {FACTS.map((f) => (
              <li key={f.label} className="cr-fact">
                <span className="cr-fact-value">{f.value}</span>
                <span className="cr-fact-label">{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Open positions */}
      <section className="section cr-section cr-tint" id="roles">
        <div className="cr-wrap">
          <div className="cr-roles-head">
            <p className="cx-kicker">Open positions</p>
            <h2 className="cr-title">Find your role</h2>
            <p className="cr-lead">{CAREERS.lead}</p>
          </div>
          <div className="cr-jobs">
            {CAREERS.positions.map((p, i) => (
              <button key={p.title} type="button" className="cr-job" onClick={() => setOpenJob(i)}>
                <span className="cr-job-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="cr-job-title">{p.title}</span>
                <span className="cr-tags">
                  {p.location && <span>{p.location}</span>}
                  {p.department && <span>{p.department}</span>}
                </span>
                <span className="cr-job-sum">{p.summary}</span>
                <span className="cr-job-more">
                  View details <span aria-hidden="true">+</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Apply */}
      <section className="section cr-section" id="apply">
        <div className="cr-wrap">
          <div className="cr-cta">
            <p className="cx-kicker cr-cta-kicker">Apply</p>
            <h2 className="cr-title cr-cta-title">Send your application</h2>
            <ol className="cr-steps">
              <li>
                <span>01</span>Pick the role you want and share your details.
              </li>
              <li>
                <span>02</span>
                <em>
                  Or send your resume to <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>.
                </em>
              </li>
              <li>
                <span>03</span>Our hiring team will review and get back to you.
              </li>
            </ol>
            <button type="button" className="cx-btn cx-btn--light" onClick={() => openApply('')}>
              <span>Apply now</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Job details popup */}
      <Modal open={openJob !== null} onClose={() => setOpenJob(null)} label={job?.title ?? 'Job details'}>
        {job && (
          <div className="cr-modal-job">
            <div className="cr-panel-top">
              <h3 className="cr-panel-title">{job.title}</h3>
              <div className="cr-tags">
                {job.location && <span>{job.location}</span>}
                {job.department && <span>{job.department}</span>}
              </div>
            </div>
            <p className="cr-panel-sum">{job.summary}</p>
            <div className="cr-groups">
              {job.groups.map((g) => (
                <div key={g.title} className={`cr-group${g.items.length > 8 ? ' is-wide' : ''}`}>
                  <h4>{g.title}</h4>
                  <ul className="cr-ticks">
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <button type="button" className="cx-btn" onClick={() => openApply(job.title)}>
              <span>Apply for this role</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </Modal>

      {/* Application form popup */}
      <Modal open={applyOpen} onClose={() => setApplyOpen(false)} label="Send your application" narrow>
        <p className="cx-kicker">Apply</p>
        <h3 className="cr-panel-title cr-modal-title">Send your application</h3>
        <form className="cr-form" onSubmit={onSubmit}>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cx-hp" />
          <label className="cr-full">
            <span>Job role</span>
            <select value={role} onChange={(e) => setRole(e.target.value)} required>
              {CAREERS.positions.map((j) => (
                <option key={j.title}>{j.title}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Name</span>
            <input name="name" required maxLength={120} />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" required />
          </label>
          <label>
            <span>Mobile number</span>
            <input name="mobile" type="tel" required />
          </label>
          <label>
            <span>Current location</span>
            <input name="location" />
          </label>
          <label>
            <span>Qualifications</span>
            <input name="qualifications" />
          </label>
          <label>
            <span>Total experience</span>
            <input name="experience" />
          </label>
          <label>
            <span>Experience in related field</span>
            <input name="related" />
          </label>
          <label>
            <span>Notice period</span>
            <input name="notice" />
          </label>
          <label className="cr-full">
            <span>Message</span>
            <textarea name="message" rows={3} />
          </label>
          <label className="cr-full cr-consent">
            <input name="consent" type="checkbox" required />
            <span>I agree to let Abhinandana Infra contact me regarding this application.</span>
          </label>
          {status === 'error' && <p className="cx-error cr-full">{error}</p>}
          {status === 'ok' && <p className="cx-ok cr-full">Thank you! Your application has been received.</p>}
          <button type="submit" className="cx-btn cr-full" disabled={status === 'sending'}>
            <span>{status === 'sending' ? 'Sending…' : 'Submit application'}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </form>
      </Modal>
    </>
  );
}
