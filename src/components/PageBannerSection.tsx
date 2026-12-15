import './page-banner-hero.css';

interface PageBannerSectionProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  image?: string;
  singleLine?: boolean;
}

const DEFAULT_SUBTITLES: Record<string, string> = {
  'About Us': 'Building better lives in Hyderabad since 2005',
  Properties: 'Villas, apartments and commercial spaces across Velimela, Kollur and Manikonda.',
  Projects: 'Explore our ongoing projects and 20 delivered communities across Hyderabad.',
  Careers: 'Join the team that is building Hyderabad’s next landmark communities.',
  NRI: 'Own a home in Hyderabad from anywhere in the world.',
  Insights: 'Hyderabad real estate insights, locality guides and buying advice.',
  Blogs: 'Hyderabad real estate insights, locality guides and buying advice.',
  'Contact Us': 'Visit our Manikonda office or talk directly to the Abhinandana Infra team.',
};

const PAGE_HERO_IMAGES: Record<string, string> = {
  'About Us': '/images/heroes/about-hero.webp',
  Properties: '/images/heroes/projects-hero.webp',
  Projects: '/images/heroes/projects-hero.webp',
  Careers: '/images/heroes/careers-hero.webp',
  NRI: '/images/heroes/nri-hero.webp',
  Insights: '/images/heroes/blogs-hero.webp',
  Blogs: '/images/heroes/blogs-hero.webp',
  'Contact Us': '/images/heroes/contact-hero.webp',
};

const FALLBACK_POSTER = '/images/heroes/projects-hero.webp';

export function PageBannerSection({
  title,
  subtitle,
  eyebrow,
  image,
  singleLine = false,
}: PageBannerSectionProps) {
  const resolvedSubtitle = subtitle ?? DEFAULT_SUBTITLES[title] ?? '';
  const resolvedImage = image || PAGE_HERO_IMAGES[title] || FALLBACK_POSTER;
  const resolvedVideo: string | undefined = undefined;
  const isWideWrap = singleLine || title.length > 18;
  const titleModifierClass = singleLine
    ? ' page-hero__title--single'
    : title.length > 38
      ? ' page-hero__title--article'
      : title.length > 18
        ? ' page-hero__title--project'
        : '';

  return (
    <section className="page-hero">
      <div key={title} className="page-hero__box">
        <img
          className="page-hero__video"
          src={resolvedImage}
          alt={title}
          loading="eager"
        />
        {resolvedVideo && (
          <video
            key={resolvedVideo}
            className="page-hero__video page-hero__video--clip"
            src={resolvedVideo}
            poster={resolvedImage}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            disablePictureInPicture
            tabIndex={-1}
          />
        )}
        <div className="page-hero__shade" />
        <div className="page-hero__content">
          <div
            className={`page-hero__text-wrap${
              singleLine
                ? ' page-hero__text-wrap--single'
                : isWideWrap
                  ? ' page-hero__text-wrap--wide'
                  : ''
            }`}
          >
            {eyebrow && (
              <span className={`page-hero__eyebrow${singleLine ? ' page-hero__eyebrow--single' : ''}`}>
                {eyebrow}
              </span>
            )}
            {resolvedSubtitle && (
              <p className={`page-hero__subtitle${singleLine ? ' page-hero__subtitle--single' : ''}`}>
                {resolvedSubtitle}
              </p>
            )}
            <div className={`page-hero__title-mask${/[JQ]/i.test(title) ? ' page-hero__title-mask--descender' : ''}`}>
              <h1
                className={`page-hero__title${titleModifierClass}`}
                style={
                  singleLine
                    ? ({ '--hero-title-chars': Math.max(16, title.length) } as React.CSSProperties)
                    : undefined
                }
              >
                {title}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
