interface SaanviLogoProps {
  /** 'light' = logo for dark backgrounds (white wordmark); 'dark' = full-colour logo for light backgrounds. */
  variant?: 'dark' | 'light';
  /** Compact (navbar) uses the version without the tagline so it stays readable at small sizes. */
  compact?: boolean;
  /** Override the rendered height in px. */
  height?: number;
}

const BASE = '/images/saanvi/brand';
const LOGOS = {
  color: { src: `${BASE}/saanvi-logo-color.png`, ratio: 1200 / 380 },
  colorCompact: { src: `${BASE}/saanvi-logo-color-notagline.png`, ratio: 1200 / 290 },
  white: { src: `${BASE}/saanvi-logo-white.png`, ratio: 1200 / 380 },
  whiteCompact: { src: `${BASE}/saanvi-logo-white-notagline.png`, ratio: 1200 / 290 },
} as const;

/** Official Saanvi Infra Properties logo, transparent PNG versions of the original artwork. */
export function SaanviLogo({ variant = 'dark', compact = false, height: heightProp }: SaanviLogoProps) {
  const logo =
    variant === 'light'
      ? compact ? LOGOS.whiteCompact : LOGOS.white
      : compact ? LOGOS.colorCompact : LOGOS.color;
  const height = heightProp ?? (compact ? 34 : 58);

  return (
    <span className="inline-flex items-center select-none" style={{ lineHeight: 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.src}
        alt="Saanvi Infra Properties"
        width={Math.round(height * logo.ratio)}
        height={height}
        style={{ height, width: 'auto', display: 'block' }}
        decoding="async"
      />
    </span>
  );
}
