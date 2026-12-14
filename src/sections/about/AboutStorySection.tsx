import { ABOUT_INTRO, ABOUT_VALUES as VALUES } from '../../data/about';
import './about-story-redesign.css';

const STATS = [
  { num: '2005', suffix: '', unit: 'Since', label: 'Building homes and commercial spaces in Hyderabad' },
  { num: '40', suffix: '+', unit: 'Projects', label: 'Residential and commercial projects delivered' },
  { num: '20', suffix: '', unit: 'Completed', label: 'Delivered communities listed on this website' },
  { num: '3', suffix: '', unit: 'Ongoing', label: 'Vrinda Villas, Skylark-1 and Emerald Mall' },
];

const IMAGES = [
  {
    src: '/images/about/about-story-arch.webp',
    alt: 'Abinandana Infra residential project',
    tall: true,
  },
];

export function AboutStorySection() {
  return (
    <section className="section abt-story" aria-labelledby="abt-story-heading">
      <div className="abt-story__container">
        <div className="abt-story__intro">
          <div className="abt-story__text">
            <div className="abt-story__pill">
              <div className="abt-story__pill-dot">
                <img src="/images/6ac4a1873c3838069f5e8736_icon.svg" alt="" />
              </div>
              <p className="abt-story__pill-text">About Abinandana</p>
            </div>

            <h2 id="abt-story-heading" className="abt-story__heading">
              Building better lives in Hyderabad since 2005
            </h2>

            <p className="abt-story__lead">{ABOUT_INTRO[0]}</p>
            <p className="abt-story__body">{ABOUT_INTRO[1]}</p>
          </div>

          <div className={`abt-story__collage${IMAGES.length === 1 ? ' abt-story__collage--single' : ''}`}>
            {IMAGES.map((img) => (
              <figure
                key={img.src}
                className={`abt-story__img${img.tall ? ' abt-story__img--tall' : ''}`}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>

        <div className="abt-story__values">
          {VALUES.map((v, i) => (
            <article key={v.label} className="abt-story__value">
              <span className="abt-story__value-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="abt-story__value-title">{v.label}</h3>
              <p className="abt-story__value-text">{v.text}</p>
            </article>
          ))}
        </div>

        <dl className="abt-story__stats">
          {STATS.map((s) => (
            <div key={s.unit} className="abt-story__stat">
              <dt className="abt-story__stat-unit">{s.unit}</dt>
              <dd className="abt-story__stat-num">
                {s.num}
                <span>{s.suffix}</span>
              </dd>
              <dd className="abt-story__stat-label">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
