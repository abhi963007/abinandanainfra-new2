'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CAREERS } from '../../data/careers';
import { SITE_CONTACT } from '../../types/site';
import './content-pages.css';

export function CareersSection() {
  const [open, setOpen] = useState<number | null>(0);
  const [role, setRole] = useState(CAREERS.positions[0]?.title ?? '');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [error, setError] = useState('');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const fullName = String(data.get('name') || '').trim();
    const [firstName, ...rest] = fullName.split(/\s+/);
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName: rest.join(' ') || '-',
          email: String(data.get('email') || '').trim(),
          phone: String(data.get('phone') || '').trim(),
          interest: `Careers — ${role}`,
          message: String(data.get('message') || '').trim() || `Application for ${role}`,
          consent: data.get('consent') === 'on',
          website: String(data.get('website') || ''),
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
    <section className="section cx-section">
      <div className="cx-wrap">
        <div className="cx-intro">
          <p className="cx-kicker">Work with us</p>
          <h2 className="cx-title">Build Hyderabad&apos;s next landmark communities with Abinandana</h2>
          <p className="cx-lead">{CAREERS.intro}</p>
        </div>

        <div className="cx-roles-head">
          <h3 className="cx-h3">Open positions</h3>
          <p className="cx-muted">{CAREERS.lead}</p>
        </div>

        <ul className="cx-jobs">
          {CAREERS.positions.map((job, i) => {
            const isOpen = open === i;
            return (
              <li key={job.title} className={`cx-job${isOpen ? ' is-open' : ''}`}>
                <button type="button" className="cx-job-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                  <span className="cx-job-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cx-job-main">
                    <span className="cx-job-title">{job.title}</span>
                    <span className="cx-job-meta">
                      {job.location} · {job.department}
                    </span>
                  </span>
                  <ChevronDown className="cx-job-chev" size={20} aria-hidden="true" />
                </button>
                {isOpen && (
                  <div className="cx-job-body">
                    <p>{job.summary}</p>
                    <div className="cx-job-groups">
                      {job.groups.map((g) => (
                        <div key={g.title}>
                          <h4>{g.title}</h4>
                          <ul>
                            {g.items.map((it) => (
                              <li key={it}>{it}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="cx-btn"
                      onClick={() => {
                        setRole(job.title);
                        document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                    >
                      <span>Apply for this role</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div id="apply" className="cx-apply">
          <div>
            <h3 className="cx-h3">Send your application</h3>
            <p className="cx-muted">
              Share your details and the role you are interested in. You can also email us at{' '}
              <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>.
            </p>
          </div>
          <form className="cx-form" onSubmit={onSubmit}>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cx-hp" />
            <label>
              <span>Job role</span>
              <select value={role} onChange={(e) => setRole(e.target.value)} required>
                {CAREERS.positions.map((j) => (
                  <option key={j.title}>{j.title}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Full name</span>
              <input name="name" required maxLength={120} placeholder="Your name" />
            </label>
            <div className="cx-row">
              <label>
                <span>Email</span>
                <input name="email" type="email" required placeholder="you@example.com" />
              </label>
              <label>
                <span>Phone</span>
                <input name="phone" type="tel" required placeholder="+91 91541 56848" />
              </label>
            </div>
            <label>
              <span>Message (optional)</span>
              <textarea name="message" rows={3} placeholder="Tell us about your experience" />
            </label>
            <label className="cx-consent">
              <input name="consent" type="checkbox" required />
              <span>I agree to let Abinandana Infra contact me regarding this application.</span>
            </label>
            {status === 'error' && <p className="cx-error">{error}</p>}
            {status === 'ok' && <p className="cx-ok">Thank you! Your application has been received.</p>}
            <button type="submit" className="cx-btn" disabled={status === 'sending'}>
              <span>{status === 'sending' ? 'Sending…' : 'Submit application'}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
