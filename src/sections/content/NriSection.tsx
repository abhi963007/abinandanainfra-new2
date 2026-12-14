import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NRI } from '../../data/nri';
import './content-pages.css';

export function NriSection() {
  return (
    <section className="section cx-section">
      <div className="cx-wrap">
        <div className="cx-intro">
          <p className="cx-kicker">NRI Services</p>
          <h2 className="cx-title">{NRI.lead}</h2>
          <p className="cx-lead">{NRI.body}</p>
        </div>

        <h3 className="cx-h3">Why choose us</h3>
        <div className="cx-grid cx-grid--4">
          {NRI.why.map((w, i) => (
            <article key={w.title} className="cx-card">
              <span className="cx-card-num">{String(i + 1).padStart(2, '0')}</span>
              <h4>{w.title}</h4>
              <p>{w.text}</p>
            </article>
          ))}
        </div>

        <h3 className="cx-h3">NRI services</h3>
        <div className="cx-grid cx-grid--3">
          {NRI.services.map((sv, i) => (
            <article key={sv.title} className="cx-card cx-card--light">
              <span className="cx-card-num">{String(i + 1).padStart(2, '0')}</span>
              <h4>{sv.title}</h4>
              <p>{sv.text}</p>
            </article>
          ))}
        </div>

        <div className="cx-band">
          <h3>{NRI.abroad.title}</h3>
          <p>{NRI.abroad.text}</p>
          <Link href="/contact-us" className="cx-btn cx-btn--light">
            <span>Talk to our NRI desk</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <h3 className="cx-h3">Featured NRI friendly projects</h3>
        <ul className="cx-featured">
          {NRI.featured.map((f) => (
            <li key={f.name}>
              <strong>{f.name}</strong>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
