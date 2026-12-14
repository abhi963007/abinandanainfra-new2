import Link from 'next/link';
import { TEAM } from '../../data/about';
import './founder-spotlight.css';

/** Management team: one leadership card per director. */
export function FounderSpotlightSection() {
  return (
    <>
      {TEAM.map((person, i) => (
        <section key={person.name} className="section abt-founder">
          <div className="abt-founder__inner">
            <div className="abt-founder__card">
              <div className="abt-founder__photo-col">
                <div className="abt-founder__photo-frame">
                  <img
                    src={person.photo}
                    alt={`${person.name}, ${person.role}, Abinandana Infra`}
                    className="abt-founder__photo"
                    loading="lazy"
                  />
                </div>
                <div className="abt-founder__badge-box">
                  <span className="abt-founder__role-chip">Hyderabad · Since 2005</span>
                  <p className="abt-founder__tagline">
                    Abinandana Infra
                    <br />
                    Sunshine your dreams
                  </p>
                </div>
              </div>

              <div className="abt-founder__bio-col">
                <div className="abt-story__pill">
                  <div className="abt-story__pill-dot">
                    <img src="/images/6ac4a1873c3838069f5e8736_icon.svg" alt="" />
                  </div>
                  <p className="abt-story__pill-text">Management Team</p>
                </div>

                <h2 className="abt-founder__name">{person.name}</h2>
                <p className="abt-founder__subtitle">{person.role} – Abinandana Infra</p>

                <div className="abt-founder__paragraphs">
                  <p>{person.bio}</p>
                </div>

                {i === TEAM.length - 1 && (
                  <div className="abt-founder__actions">
                    <Link href="/properties" className="abt-founder__btn-primary">
                      Explore Our Projects
                    </Link>
                    <Link href="/contact-us" className="abt-founder__btn-secondary">
                      Connect with Our Team
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
