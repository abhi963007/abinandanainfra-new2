import Image from 'next/image';
import { Award } from 'lucide-react';
import './partner-logos.css';

interface PartnerLogosSectionProps {
  pZero?: boolean;
}

interface BrandPartner {
  id: string;
  name: string;
  logo: string;
  cardBg: string;
  isSolidBg: boolean;
  scale: number;
}

const ASSOCIATED_BRANDS: BrandPartner[] = [
  { id: 'ultratech', name: 'UltraTech Cement', logo: '/images/partners/ultratech.png', cardBg: '#faf100', isSolidBg: true, scale: 1 },
  { id: 'bharathi', name: 'Bharathi Cement', logo: '/images/partners/bharathi.png', cardBg: '#ffffff', isSolidBg: false, scale: 1 },
  { id: 'penna', name: 'Penna Cement', logo: '/images/partners/penna.png', cardBg: '#1f67bb', isSolidBg: true, scale: 1.16 },
  { id: 'radha', name: 'Radha TMT Steel', logo: '/images/partners/radha.png', cardBg: '#ffffff', isSolidBg: false, scale: 1.02 },
  { id: 'shree', name: 'Shree TMT Steel', logo: '/images/partners/shree.png', cardBg: '#ffffff', isSolidBg: false, scale: 1.05 },
  { id: 'asian-paints', name: 'Asian Paints', logo: '/images/partners/asian-paints.png', cardBg: '#ffffff', isSolidBg: false, scale: 0.98 },
  { id: 'birla-white', name: 'Birla White', logo: '/images/partners/birla-white.png', cardBg: '#27adf6', isSolidBg: true, scale: 0.96 },
  { id: 'grohe', name: 'Grohe', logo: '/images/partners/grohe.png', cardBg: '#15274b', isSolidBg: true, scale: 1.02 },
  { id: 'jaquar', name: 'Jaquar', logo: '/images/partners/jaquar.png', cardBg: '#146566', isSolidBg: true, scale: 1.02 },
  { id: 'cera', name: 'Cera', logo: '/images/partners/cera.png', cardBg: '#1675c7', isSolidBg: true, scale: 1.08 },
  { id: 'legrand', name: 'Legrand', logo: '/images/partners/legrand.png', cardBg: '#ffffff', isSolidBg: false, scale: 1.04 },
  { id: 'finolex', name: 'Finolex', logo: '/images/partners/finolex.png', cardBg: '#ffffff', isSolidBg: false, scale: 1.06 },
  { id: 'schindler', name: 'Schindler', logo: '/images/partners/schindler.png', cardBg: '#ffffff', isSolidBg: false, scale: 0.95 },
  { id: 'varmora', name: 'Varmora', logo: '/images/partners/varmora.png', cardBg: '#e82b89', isSolidBg: true, scale: 1.06 },
  { id: 'qutone', name: 'Qutone', logo: '/images/partners/qutone.png', cardBg: '#ffffff', isSolidBg: false, scale: 1.14 },
];

export function PartnerLogosSection({ pZero = false }: PartnerLogosSectionProps) {
  const renderCard = (brand: BrandPartner, isClone: boolean) => (
    <div
      key={isClone ? `${brand.id}-clone` : brand.id}
      role={isClone ? undefined : 'listitem'}
      tabIndex={isClone ? -1 : 0}
      aria-label={isClone ? undefined : brand.name}
      title={brand.name}
      style={{ backgroundColor: brand.cardBg }}
      className={`group relative isolate flex h-[112px] w-[112px] sm:h-[132px] sm:w-[132px] lg:h-[152px] lg:w-[152px] shrink-0 items-center justify-center overflow-hidden rounded-full border ring-4 ring-white/15 transition-all duration-200 ease-out hover:-translate-y-1.5 hover:scale-[1.04] hover:border-[#E7C98A] hover:ring-[#B88848]/35 hover:shadow-[0_14px_32px_rgba(0,0,0,0.32)] focus-visible:-translate-y-1.5 focus-visible:scale-[1.04] focus-visible:border-[#E7C98A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C98A] focus-visible:shadow-[0_14px_32px_rgba(0,0,0,0.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 ${
        brand.isSolidBg
          ? 'border-white/20 shadow-[0_10px_24px_rgba(5,14,28,0.35)]'
          : 'border-[#B88848]/35 shadow-[0_10px_24px_rgba(5,14,28,0.28)]'
      }`}
    >
      <div className="relative h-[72%] w-[78%]">
        <Image
          src={brand.logo}
          alt={isClone ? '' : brand.name}
          fill
          sizes="(max-width: 639px) 72px, (max-width: 1023px) 84px, 98px"
          className="object-contain select-none"
          style={{ transform: `scale(${brand.scale})` }}
        />
      </div>
    </div>
  );

  return (
    <section
      id="material-partners"
      aria-labelledby="associated-brands-heading"
      className={`relative w-full overflow-x-clip rounded-[20px] bg-[#0F2744] text-white lg:rounded-[28px] ${
        pZero ? 'py-0' : 'py-12 lg:py-16'
      }`}
    >
      {/* Centered Section Header */}
      <div className="page-wide mx-auto max-w-[1200px] px-6 text-center mb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#B88848]/40 bg-white/10 backdrop-blur-md px-4 py-1.5 shadow-[0_4px_14px_rgba(5,14,28,0.25)] mb-4">
          <Award size={14} strokeWidth={1.8} className="text-[#E7C98A]" aria-hidden="true" />
          <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FAF8F4]">
            ASSOCIATED BRANDS
          </span>
        </div>

        <h2
          id="associated-brands-heading"
          className="font-display text-[clamp(24px,2.8vw,38px)] font-normal uppercase leading-[1.2] tracking-[0.02em] [-webkit-text-stroke:0.022em_currentColor] text-white mb-3 break-words"
        >
          Trusted Material Partners
        </h2>

        <p className="font-sans mx-auto max-w-[540px] text-[16px] leading-[1.6] text-[#FAF8F4]/80 m-0">
          The material brands that go into building Saanvi homes.
        </p>
      </div>

      {/* Full-Width Continuous Marquee Track */}
      <div
        className="partner-marquee-viewport relative w-full overflow-x-clip py-5"
        aria-label="Associated Brands Carousel"
      >
        <div className="partner-marquee-track flex w-max select-none" role="list">
          <div className="partner-marquee-group flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8">
            {ASSOCIATED_BRANDS.map((brand) => renderCard(brand, false))}
          </div>
          <div
            className="partner-marquee-group partner-marquee-clone flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
            aria-hidden="true"
          >
            {ASSOCIATED_BRANDS.map((brand) => renderCard(brand, true))}
          </div>
        </div>
      </div>

      {/* Bottom Category Summary */}
      <p className="mt-8 px-6 text-center font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-[#E7C98A]/90 mb-0">
        Cement · TMT Steel · Tiles &amp; Bathware
      </p>
    </section>
  );
}
