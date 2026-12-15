interface BrandLogoProps {
  /** 'dark' = green logo for light backgrounds, 'light' = white logo for dark backgrounds. */
  variant?: 'dark' | 'light';
  /** Compact (navbar) hides the tagline so it stays readable at small sizes. */
  compact?: boolean;
  /** Override the mark height in px. */
  height?: number;
}

// Abhinandana mark (round "a" with the triangle), traced as two round-capped strokes + the triangle.
const OUTER = 'M421.5 421.5 V229 A192.5 192.5 0 1 0 328.1 394';
const INNER = 'M321.9 206.7 A95.5 95.5 0 1 0 266.3 316.9';
const TRIANGLE = 'M226 187 L260 248 L192 248 Z';

/** Abhinandana Infra logo: the round mark plus the official name, ABHINANDANA / INFRA REALTY LLP. */
export function BrandLogo({ variant = 'dark', compact = false, height: heightProp }: BrandLogoProps) {
  const height = heightProp ?? (compact ? 38 : 56);
  const light = variant === 'light';
  const ink = light ? '#ffffff' : '#1d4f40';
  const gold = light ? '#e7c98a' : '#b88848';

  return (
    <span className="brand-logo" style={{ display: 'inline-flex', alignItems: 'center', gap: Math.round(height * 0.28), lineHeight: 1, userSelect: 'none' }}>
      <svg viewBox="0 0 458 458" width={height} height={height} fill="none" role="img" aria-label="Abhinandana Infra Realty LLP" style={{ display: 'block', flex: 'none' }}>
        <g stroke={ink} strokeWidth={73} strokeLinecap="round">
          <path d={OUTER} />
          <path d={INNER} />
        </g>
        <path d={TRIANGLE} fill={ink} />
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', gap: Math.round(height * 0.09), whiteSpace: 'nowrap' }}>
        <span style={{ fontFamily: 'var(--font-heading)', fontSize: Math.round(height * 0.4), letterSpacing: '0.06em', fontWeight: 600, color: ink, textTransform: 'uppercase' }}>
          Abhinandana
        </span>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: Math.round(height * 0.24), letterSpacing: '0.15em', fontWeight: 700, color: gold, textTransform: 'uppercase' }}>
          Infra Realty LLP{compact ? '' : ' · Sunshine your dreams'}
        </span>
      </span>
    </span>
  );
}
