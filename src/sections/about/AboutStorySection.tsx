import './about-story-redesign.css';

const STATS = [
  {
    num: '14',
    suffix: '+',
    unit: 'Years',
    label: 'Building HMDA & TG-RERA compliant homes since 2012',
  },
  {
    num: '500',
    suffix: '+',
    unit: 'Families',
    label: 'Homeowners across Kokapet, Narsingi & Manchirevula',
  },
  {
    num: '600',
    suffix: 'K+',
    unit: 'Sq. Ft. Delivered',
    label: 'Across 20+ delivered residential projects',
  },
  {
    num: '150',
    suffix: 'K+',
    unit: 'Sq. Ft. Underway',
    label: 'Led by Saanvi Altius, Avigna & Altrix',
  },
];

const IMAGES = [
  {
    src: '/images/saanvi/projects/saanvi-sri-nilayam/saanvi-sri-nilayam-elevation-scaled.webp',
    alt: 'Saanvi Sri Nilayam beside Allu Studios, Kokapet — front elevation',
    tall: true,
  },
];

const VALUES = [
  {
    label: 'Our Vision',
    text: 'To be a reputed developer known for sustainable, affordable homes built to high construction standards, creating responsible and inclusive communities.',
  },
  {
    label: 'Our Mission',
    text: 'To deliver homes on time, with quality construction at fair prices: functional, refined spaces that enrich everyday life.',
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
              <p className="abt-story__pill-text">About Saanvi</p>
            </div>

            <h2 id="abt-story-heading" className="abt-story__heading">
              Building inspiring spaces with quality &amp; on-time commitment
            </h2>

            <p className="abt-story__lead">
              Since 2012, Saanvi Infra Properties has earned a trusted name across West Hyderabad.
            </p>
            <p className="abt-story__body">
              Every community we plan and build follows strict HMDA and TG-RERA statutory norms,
              combining thoughtful architecture, Karimnagar red-brick RCC craftsmanship, and
              punctual handovers. Across Kokapet, Narsingi, Manchirevula, Appa Junction, Puppalguda,
              Manikonda, and Alkapur Township, each home is planned for natural daylight, cross-ventilation, and lasting
              structural integrity.
            </p>
            <p className="abt-story__body">
              From boutique neighbourhoods like Saanvi Sri Nilayam and Saanvi Anvaya Homes to our
              flagship gated community Saanvi Altius in Kokapet, we work alongside leading
              architectural partners with transparent documentation, clean legal titles, and
              hands-on supervision from foundation to possession.
            </p>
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
