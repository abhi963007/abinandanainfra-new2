export type BlogCategory = 'All' | 'Market Trends' | 'Buyer Guide' | 'Architecture & Specs' | 'Delivered Landmarks';

export interface InsightArticle {
  slug: string;
  readTime: string;
  date: string;
  category: Exclude<BlogCategory, 'All'>;
  title: string;
  summary: string;
  body: string[];
  image: string;
  srcSet: string;
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'kokapet-narsingi-west-hyderabad-growth-corridor',
    readTime: '5 min read',
    date: '2026',
    category: 'Market Trends',
    title: 'Why Kokapet & Narsingi Lead West Hyderabad Luxury Living',
    summary:
      'From 5-minute ORR connectivity and Neopolis IT hubs to premier international schools, discover why Kokapet–Narsingi commands long-term value.',
    body: [
      'Positioned beside Neopolis, the Outer Ring Road, and the Financial District, Kokapet and Narsingi have emerged as Hyderabad’s most sought-after residential destinations for families and professionals.',
      'Since 2012, Saanvi Infra Properties has delivered 15 residential projects across Kokapet, Narsingi, Manchirevula, and Alkapur Township—totaling over 600,000+ sq. ft. of completed space.',
      'With flagship launches like Saanvi Altius (TG-RERA: P02400010511) alongside Avigna, Altrix, Anvaya, and Antalya, homeowners enjoy low-density neighborhood serenity paired with rapid workplace and airport connectivity.',
    ],
    image: '/images/saanvi/projects/saanvi-altius/elevation-view_1.webp',
    srcSet: '/images/saanvi/projects/saanvi-altius/elevation-view_1.webp 1200w',
  },
  {
    slug: 'saanvi-altius-signature-living-kokapet-narsingi',
    readTime: '6 min read',
    date: '2026',
    category: 'Architecture & Specs',
    title: 'Inside Saanvi Altius: 11-Floor Signature 3 BHK Living',
    summary:
      'Explore the corner-plot architecture, clubhouse leisure decks, and 2,440–2,800 Sft floor plans behind Saanvi Infra Properties’ flagship residential launch.',
    body: [
      'Planned along 40 ft and 60 ft corner avenues in the Kokapet / Narsingi corridor, Saanvi Altius rises 11 floors with 88 exclusive 3 BHK residences ranging from 2,440 to 2,800 sq. ft.',
      'Every home is engineered for cross-ventilation, Vaastu alignment, expansive sit-out balconies, and zero wasted corridor space, complemented by swimming pool, gym, indoor games, and landscaped open greens.',
      'Backed by TG-RERA registration (P02400010511) and structural design by Udbhava Architects & Design G Engineers, Altius embodies our founding promise: Trust, It’s What We Build.',
    ],
    image: '/images/saanvi/projects/saanvi-altius/swimming-pool.webp',
    srcSet: '/images/saanvi/projects/saanvi-altius/swimming-pool.webp 1200w',
  },
  {
    slug: 'definitive-homebuyer-checklist-tg-rera-communities',
    readTime: '5 min read',
    date: '2026',
    category: 'Buyer Guide',
    title: 'The Homebuyer Checklist for TG-RERA Approved Communities',
    summary:
      'Every statutory verification step—from active TG-RERA registration IDs and HMDA sanctions to clean title documentation across West Hyderabad.',
    body: [
      'Confirming statutory compliance is essential before reserving an under-construction residence. Buyers should verify HMDA building sanctions alongside official Telangana RERA registration numbers.',
      'Saanvi Infra Properties maintains transparent TG-RERA disclosures across our ongoing portfolio—including Saanvi Altius (P02400010511), Saanvi Altrix Homes (P02400010399 / P02400010435), Saanvi Anvaya Homes (P02400009258), Saanvi Antalya Homes (P02400007820 / P02400007869), and Saanvi Arena Homes (P02400008864).',
      'Visit our headquarters at Saanvi Sri Nilayam beside Allu Studios, Kokapet to review full approval dockets, floor plans, and clear legal titles with our advisory team.',
    ],
    image: '/images/saanvi/pages/get-a-quote.jpg',
    srcSet: '/images/saanvi/pages/get-a-quote.jpg 1200w',
  },
  {
    slug: 'material-quality-associated-brands-saanvi-homes',
    readTime: '4 min read',
    date: '2026',
    category: 'Architecture & Specs',
    title: 'Built to Endure: The 15 Material Brands Inside Every Saanvi Home',
    summary:
      'Why Saanvi Infra Properties partners with UltraTech, Finolex, Grohe, Duravit, Schindler, Legrand, and Asian Paints across every square foot.',
    body: [
      'A lasting home starts with uncompromising structural and finishing partners. From UltraTech, Bharathi, and Penna cement with Shree and Radha TMT steel at the structural core, durability is engineered from foundation to terrace.',
      'Inside each residence, residents experience Varmora & Qutone flooring, Grohe & Duravit bathroom fittings, Finolex wiring, Legrand modular switches, Schindler high-speed elevators, and Birla White & Asian Paints finishes.',
      'Combined with experienced in-house supervision led by Founder Madhu Saddukuti and Partner Madhavi Saddikuti, our material standards ensure lasting value well beyond handover.',
    ],
    image: '/images/saanvi/pages/construction_hat_materials.jpg',
    srcSet: '/images/saanvi/pages/construction_hat_materials.jpg 1200w',
  },
  {
    slug: 'manchirevula-osman-sagar-boutique-living',
    readTime: '4 min read',
    date: '2026',
    category: 'Market Trends',
    title: 'Osman Sagar Road & Manchirevula: Boutique Calm Meets Urban Speed',
    summary:
      'Why families seeking low-density 20-unit communities like Saanvi Altrix Homes and Arena Homes are choosing Osman Sagar Road and Puppalaguda.',
    body: [
      'While mega high-rise clusters continue expanding, discerning families increasingly value low-density boutique apartments with fewer neighbors, generous light, and peaceful surroundings.',
      'Projects such as Saanvi Altrix Homes (20 units, 1,977 Sft) and Saanvi Arena Homes (20 units, 2,025–2,030 Sft) pair private-floor layouts with modern club amenities right along Osman Sagar Road and Narsingi.',
      'Residents reach the Outer Ring Road, Financial District, and Gachibowli in under 15 minutes while returning home to breezy greenery.',
    ],
    image: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-homes-feature.webp',
    srcSet: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-homes-feature.webp 1200w',
  },
  {
    slug: 'thirteen-years-fifteen-delivered-landmarks',
    readTime: '5 min read',
    date: '2026',
    category: 'Delivered Landmarks',
    title: '14+ Years & 20+ Delivered Projects: A Record of On-Time Delivery',
    summary:
      'From Saanvi Sri Nilayam in Kokapet and Saanvi Aurelia in Narsingi to Saanvi Avasa in Alkapuri, look back at the communities entrusted to 500+ happy families.',
    body: [
      'Since 2012, Saanvi Infra Properties has built its reputation on a straightforward principle: honor commitments on schedule and stand behind every brick laid.',
      'Across 20+ delivered projects—including Saanvi Aurelia, Saanvi Sri Nilayam, Saanvi Athena, Saanvi Auroville, and Saanvi Avasa—over 500 families now call our developments home.',
      'With 600K+ sq. ft. delivered and 150K+ sq. ft. under active development, we invite you to meet existing residents and inspect our completed craftsmanship firsthand.',
    ],
    image: '/images/saanvi/projects/saanvi-aurelia/saanvi-aurelia-aerial-view.webp',
    srcSet: '/images/saanvi/projects/saanvi-aurelia/saanvi-aurelia-aerial-view.webp 1200w',
  },
];
