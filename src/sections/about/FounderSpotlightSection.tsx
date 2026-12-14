import Link from 'next/link';
import './founder-spotlight.css';

const LEADERSHIP_PILLARS = [
  { value: '2012', label: 'Established · Kokapet HQ' },
  { value: '20+', label: 'Delivered Projects' },
  { value: '100%', label: 'HMDA & TG-RERA Compliant' },
  { value: 'Design G', label: 'Architects Partner' },
  { value: 'Udbhava', label: 'Architects Partner' },
  { value: 'Direct', label: 'Joint-Development Desk' },
] as const;

export function FounderSpotlightSection() {
  return (
    <section className="section abt-founder">
      <div className="abt-founder__inner">
        <div className="abt-founder__card">
          <div className="abt-founder__photo-col">
            <div className="abt-founder__photo-frame">
              <img
                src="/images/saanvi/about/madhu-saddukuti-md.jpg"
                alt="Madhu Saddukuti — Founder & Managing Partner, Saanvi Infra Properties"
                className="abt-founder__photo"
                loading="lazy"
              />
            </div>
            <div className="abt-founder__badge-box">
              <span className="abt-founder__role-chip">Kokapet · Since 2012</span>
              <p className="abt-founder__tagline">
                Saanvi Infra Properties
                <br />
                Trust, It&apos;s What We Build
              </p>
            </div>
          </div>

          <div className="abt-founder__bio-col">
            <div className="abt-story__pill">
              <div className="abt-story__pill-dot">
                <img src="/images/6ac4a1873c3838069f5e8736_icon.svg" alt="" />
              </div>
              <p className="abt-story__pill-text">Founder &amp; Leadership</p>
            </div>

            <h2 className="abt-founder__name">Madhu Saddukuti</h2>
            <p className="abt-founder__subtitle">
              Founder &amp; Managing Partner – Saanvi Infra Properties
            </p>

            <div className="abt-founder__paragraphs">
              <p>
                Led by Founder &amp; Managing Partner Madhu Saddukuti alongside Partner Madhavi Saddikuti, Saanvi Infra Properties has built over 14 years of homeowner trust across Kokapet, Narsingi, Manchirevula, Appa Junction, Puppalguda, Manikonda, and Alkapur Township.
              </p>
              <p>
                With 20+ delivered projects—even maintaining uninterrupted on-time handovers through pandemic lockdowns—the leadership team combines direct site supervision, clear TG-RERA governance, and personal buyer transparency.
              </p>
              <p>
                Working alongside premier architectural practices including Design G Architects (Kondapur) and Udbhava Architects &amp; Interior Designers (Habsiguda), Saanvi is scaling boutique craftsmanship into landmark gated communities led by Saanvi Altius in Kokapet.
              </p>
            </div>

            <div className="abt-founder__expertise" aria-label="Core areas of strength">
              <div className="abt-founder__expertise-header">
                <span className="abt-founder__expertise-dot" aria-hidden="true" />
                <p className="abt-founder__expertise-label">Leadership &amp; Craftsmanship</p>
              </div>
              <ul className="abt-founder__expertise-grid">
                {LEADERSHIP_PILLARS.map((item) => (
                  <li key={item.value + item.label} className="abt-founder__expertise-item">
                    <span className="abt-founder__expertise-value">{item.value}</span>
                    <span className="abt-founder__expertise-text">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="abt-founder__actions">
              <Link href="/properties" className="abt-founder__btn-primary">
                Explore Active Projects
              </Link>
              <Link href="/contact-us" className="abt-founder__btn-secondary">
                Connect with Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
