export interface PropertySlide {
  src: string;
  srcSet: string;
}

export interface PropertyFloorPlan {
  label: string;
  src: string;
}

export interface PropertyItem {
  slug: string;
  aliases?: string[];
  categorySlug: 'ongoing' | 'upcoming' | 'completed';
  badge: string;
  isNewLaunch?: boolean;
  rooms: string;
  sqft: string;
  location: string;
  name: string;
  price: string;
  sublabel: string;
  scale: string;
  handover: string;
  rera?: string;
  overview: string;
  highlights: string[];
  mapUrl?: string;
  slides: PropertySlide[];
  floorPlans?: PropertyFloorPlan[];
}

const s = (path: string): PropertySlide => ({
  src: path,
  srcSet: `${path} 1200w`,
});

export const PROPERTIES_DATA: PropertyItem[] = [
  {
    slug: 'saanvi-altius',
    aliases: ['saanvi-altis-lts'],
    categorySlug: 'ongoing',
    badge: 'New Launch',
    isNewLaunch: true,
    rooms: '3 BHK · 88 Flats',
    sqft: '2,440 – 2,800 Sft',
    location: 'Kokapet, West Hyderabad',
    name: 'Saanvi Altius',
    price: 'Kokapet',
    sublabel: '11 Floors · 4,547 Sq.Yds',
    scale: '4,547 Sq. Yards · 88 Gated 3 BHK Residences',
    handover: 'Ongoing (New Launch)',
    rera: 'TG-RERA: P02400010511',
    overview:
      'Saanvi Altius is our flagship gated residential community in Kokapet, Hyderabad. Spread across 4,547 sq. yards and rising 11 Floors, it offers 88 spacious East & West-facing 3 BHK luxury apartments (2,440 – 2,800 Sft) designed by Design G Architects—complete with swimming pool, party lawn, covered deck, and rapid access to the Financial District & Neopolis.',
    highlights: [
      'TG-RERA: P02400010511',
      '2,440 – 2,800 Sft 3 BHK',
      'Swimming Pool & Party Lawn',
      '100% Vaastu · East & West',
      'Kokapet Prime Corridor',
    ],
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Saanvi+Altius+Kokapet+Hyderabad',
    slides: [
      s('/images/saanvi/projects/saanvi-altius/elevation-view_1.webp'),
      s('/images/saanvi/projects/saanvi-altius/landscape-aerial-view.webp'),
      s('/images/saanvi/projects/saanvi-altius/swimming-pool.webp'),
      s('/images/saanvi/projects/saanvi-altius/entrance-night-view.webp'),
      s('/images/saanvi/projects/saanvi-altius/lobby-entrance.webp'),
      s('/images/saanvi/projects/saanvi-altius/balcony-view.webp'),
    ],
  },
  {
    slug: 'saanvi-avigna-homes',
    categorySlug: 'ongoing',
    badge: 'Ongoing · RERA P02400010424',
    rooms: '3 BHK · 10 Flats',
    sqft: '1,682 Sft',
    location: 'Manchirevula / Narsingi',
    name: 'Saanvi Avigna Homes',
    price: 'Manchirevula',
    sublabel: '5 Floors · 500 Sq.Yds · 50 ft Approach Road',
    scale: 'Standalone Boutique Enclave · 10 Exclusive 3 BHK Homes',
    handover: 'Ongoing · Possession 2027–2029',
    rera: 'TG-RERA: P02400010424',
    overview:
      'An exclusive low-density boutique residential enclave of just 10 spacious 3 BHK apartments across 5 floors (1,682 Sft each) in Manchirevula, Narsingi. Designed by Udbhava Architects along a 50-ft approach road with East & West facing options, zero shared walls, and seamless connectivity to Financial District and Gachibowli.',
    highlights: [
      'TG-RERA: P02400010424',
      '10 Boutique 3 BHK Homes · 5 Floors',
      '50 ft Wide Road Approach',
      '100% Vaastu & Cross-Ventilation',
      'Solar Fencing & Power Backup',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-homes-feature.webp'),
      s('/images/saanvi/projects/saanvi-avigna-homes/avigna.jpeg'),
      s('/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-homes.webp'),
      s('/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-web-banner.webp'),
    ],
    floorPlans: [
      { label: 'Saanvi Avigna — Typical Floor Plan', src: '/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-floor-plan.webp' },
      { label: 'Saanvi Avigna — Car Parking Layout', src: '/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-car-parking-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-altrix-homes',
    categorySlug: 'ongoing',
    badge: 'Ongoing · 2 Blocks',
    rooms: '3 BHK · 20 Units',
    sqft: '1,977 Sft',
    location: 'Osman Sagar Rd, Manchirevula',
    name: 'Saanvi Altrix Homes',
    price: 'Manchirevula',
    sublabel: '2 Blocks · Gym & Multipurpose Hall',
    scale: '1,311 Sq. Yards · 20 Luxury 3 BHK Homes',
    handover: 'Ongoing · Block A & B',
    rera: 'TG-RERA: P02400010399 / P02400010435',
    overview:
      'Thoughtfully crafted 2-block boutique community on Osman Sagar Road, Manchirevula, featuring 20 spacious 1,977 Sft 3 BHK residences (East & West facing). Equipped with gymnasium, multipurpose hall, walking track, Varmora vitrified flooring, and Grohe/Jaquar sanitaryware.',
    highlights: [
      'TG-RERA: P02400010399 / 10435',
      '20 Homes · 2 Flats/Floor/Block',
      'Gymnasium & Multipurpose Hall',
      'Udbhava Architects Design',
      'Minutes to Narsingi & ORR',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-homes-feature.webp'),
      s('/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-img.webp'),
      s('/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-banner.webp'),
    ],
    floorPlans: [
      { label: 'Saanvi Altrix — Floor Plan (1,977 Sft)', src: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-floor-plan.webp' },
      { label: 'Saanvi Altrix — Parking Plan', src: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-parking-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-anvaya-homes',
    categorySlug: 'ongoing',
    badge: 'Ongoing · RERA P02400009258',
    rooms: '3 BHK · 15 Units',
    sqft: '1,881 – 2,400 Sft',
    location: 'Kokapet / Narsingi',
    name: 'Saanvi Anvaya Homes',
    price: 'Kokapet',
    sublabel: '1,125 Sq.Yds · 60 ft & 40 ft Roads',
    scale: '15 Limited-Edition 3 BHK Residences in Kokapet',
    handover: 'Ongoing · Kokapet',
    rera: 'TG-RERA: P02400009258',
    overview:
      'A limited-edition boutique project of 15 luxury 3 BHK apartments (1,881, 2,360 & 2,400 Sft) positioned at the junction of 60 ft and 40 ft wide roads in Kokapet. Featuring East, North & West facings, Tot-Lot play zone, and rapid access to Financial District.',
    highlights: [
      'TG-RERA: P02400009258',
      '1,881 – 2,400 Sft 3 BHK',
      '60 ft & 40 ft Wide Corner Roads',
      '15 Exclusive Units',
      'Prime Kokapet Address',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-anvaya-homes/saanvi-anvaya-front-elevation-scaled.webp'),
      s('/images/saanvi/projects/saanvi-anvaya-homes/saanvi-anvaya-homes-feature.webp'),
      s('/images/saanvi/projects/saanvi-anvaya-homes/saanvi-anvaya-homes-banner.webp'),
    ],
    floorPlans: [
      { label: 'Saanvi Anvaya — Master Floor Plan', src: '/images/saanvi/projects/saanvi-anvaya-homes/saanvi-anvaya-floor-plan-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-antalya-homes',
    categorySlug: 'ongoing',
    badge: 'Ongoing · RERA P02400007820',
    rooms: '3 BHK · 20 Flats',
    sqft: '2,540 – 2,556 Sft',
    location: 'Kokapet / Narsingi',
    name: 'Saanvi Antalya Homes',
    price: 'Kokapet',
    sublabel: '5 Floors · 2 Blocks',
    scale: '2-Block Community · 20 Spacious 3 BHK Apartments',
    handover: 'Ongoing · Near Completion',
    rera: 'TG-RERA: P02400007820 / P02400007869',
    overview:
      'Expansive 3 BHK luxury residences across Block A and Block B in Kokapet / Narsingi, offering generous 2,540 & 2,556 Sft floor plans across 5 floors with 7-ft wide corridors, 6-ft wide balconies, and full security & power backup.',
    highlights: [
      'TG-RERA: P02400007820',
      '2,540 & 2,556 Sft 3 BHK',
      '6 ft Wide Balconies & 7 ft Corridors',
      '20 Residences · 5 Floors',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-antalya-homes/saanvi-antalya-homes-feature.webp'),
      s('/images/saanvi/projects/saanvi-antalya-homes/saanvi-antalya-homes-feature-img.webp'),
      s('/images/saanvi/projects/saanvi-antalya-homes/saanvi-antalya-banner.webp'),
    ],
    floorPlans: [
      { label: 'East Facing — 2,540 Sft Plan', src: '/images/saanvi/projects/saanvi-antalya-homes/saanvi-antalya-homes-east-facing-2540-scaled.webp' },
      { label: 'North Facing — 2,556 Sft Plan', src: '/images/saanvi/projects/saanvi-antalya-homes/saanvi-antalya-homes-north-facing-2556-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-arena-homes',
    categorySlug: 'ongoing',
    badge: 'Ongoing · RERA P02400008864',
    rooms: '3 BHK · 20 Units',
    sqft: '2,025 – 2,030 Sft',
    location: 'Snehita Hills, Appa Junction',
    name: 'Saanvi Arena Homes',
    price: 'Appa Junction',
    sublabel: '2 Blocks · Ready-Near Handover',
    scale: '2-Block Community · 20 East-Facing 3 BHK Homes',
    handover: 'Ready / Near Handover',
    rera: 'TG-RERA: P02400008864 / P02400008820',
    overview:
      'Well-connected 3 BHK East-facing residences at Snehita Hills, Peeramcheru (Appa Junction), designed by Design G Architects. Features landscaped central play area, 10 minutes to Gachibowli Financial District, and 15 minutes to Rajiv Gandhi International Airport.',
    highlights: [
      'TG-RERA: P02400008864 / 08820',
      '2,025 & 2,030 Sft East Facing',
      'Design G Architects',
      '10 Min to Financial District',
    ],
    slides: [
      s('/images/saanvi/projects/saanvi-arena-homes/saanvi-arena-homes-elevation.webp'),
      s('/images/saanvi/projects/saanvi-arena-homes/saanvi-arena-homes-feature-img.webp'),
      s('/images/saanvi/projects/saanvi-arena-homes/saanvi-arena-homes-banner.webp'),
    ],
    floorPlans: [
      { label: 'East Facing — 2,025 Sft Plan', src: '/images/saanvi/projects/saanvi-arena-homes/saanvi-arena-homes-3bhk-east-facing-2025-floor-plan-scaled.webp' },
      { label: 'East Facing — 2,030 Sft Plan', src: '/images/saanvi/projects/saanvi-arena-homes/saanvi-arena-homes-3bhk-east-facing-2030-floor-plan.jpg-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-the-niravana',
    categorySlug: 'upcoming',
    badge: 'Upcoming',
    rooms: '',
    sqft: '',
    location: 'Bandlaguda Jagir / Gandipet',
    name: 'Saanvi Bandlaguda Enclave',
    price: 'Bandlaguda Jagir',
    sublabel: '',
    scale: 'Upcoming Residential Community in Bandlaguda Jagir',
    handover: 'Upcoming (Pre-Launch)',
    rera: 'TG-RERA: P02400010797',
    overview:
      'Upcoming boutique residential development in Bandlaguda Jagir, Gandipet corridor, with swift access to ORR and Financial District. Project details will be shared soon.',
    highlights: [
      'Upcoming Launch · Bandlaguda',
      'Seamless ORR & Gandipet Access',
    ],
    slides: [],
  },
  {
    slug: 'saanvi-manchirevula-upcoming',
    categorySlug: 'upcoming',
    badge: 'Upcoming',
    rooms: '',
    sqft: '',
    location: 'Manchirevula, West Hyderabad',
    name: 'Saanvi Manchirevula Residences',
    price: 'Manchirevula',
    sublabel: '',
    scale: 'Upcoming Boutique Community along Manchirevula Corridor',
    handover: 'Upcoming (Pre-Launch)',
    rera: 'HMDA & TG-RERA Under Filing',
    overview:
      'Following the success of Saanvi Avigna and Saanvi Altrix in Manchirevula, our upcoming enclave brings Vaastu-compliant 3 BHK residences with modern clubhouse conveniences minutes from Kokapet, Narsingi, and ORR Exit 2.',
    highlights: [
      'Upcoming · Manchirevula Belt',
      '100% Vaastu Compliant',
      'High-Growth Narsingi Corridor',
    ],
    slides: [],
  },
  {
    slug: 'saanvi-sri-nilayam',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '3 BHK · 10 Units',
    sqft: '2,394 – 2,430 Sft',
    location: 'Kokapet, Hyderabad',
    name: 'Saanvi Sri Nilayam',
    price: 'Kokapet',
    sublabel: 'Delivered · Saanvi HQ Landmark',
    scale: '10 Exclusive 3 BHK Apartments Beside Allu Studios',
    handover: 'Delivered',
    rera: 'TG-RERA: P02400007308',
    overview:
      'Landmark Kokapet residential project beside Allu Studios that also houses Saanvi Infra Properties headquarters—featuring expansive 2,394 & 2,430 Sft 3 BHK homes.',
    highlights: ['Delivered · Kokapet', '2,394 – 2,430 Sft 3 BHK', 'Beside Allu Studios', 'TG-RERA: P02400007308'],
    slides: [
      s('/images/saanvi/projects/saanvi-sri-nilayam/saanvi-sri-nilayam-elevation-scaled.webp'),
      s('/images/saanvi/projects/saanvi-sri-nilayam/saanvi-sri-nilayam.webp'),
      s('/images/saanvi/projects/saanvi-sri-nilayam/saanvi-sri-nilayam-banner.webp'),
    ],
    floorPlans: [
      { label: 'Saanvi Sri Nilayam — Floor Plan 1', src: '/images/saanvi/projects/saanvi-sri-nilayam/Saanvi_Sri_Nilayam_floor_plan-scaled.webp' },
      { label: 'Saanvi Sri Nilayam — Floor Plan 2', src: '/images/saanvi/projects/saanvi-sri-nilayam/Saanvi_Sri_Nilayam_floor_plan-1-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-ambience-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '3 BHK · 20 Units',
    sqft: '1,755 – 2,000 Sft',
    location: 'Manikonda / Puppalguda',
    name: 'Saanvi Ambience Homes',
    price: 'Manikonda',
    sublabel: 'Design G Architects · 20 Flats',
    scale: '20 Luxury 3 BHK Residences in Manikonda',
    handover: 'Delivered',
    rera: 'TG-RERA: P02400008789',
    overview:
      'Crafted by Design G Architects, Saanvi Ambience Homes offers 1,755, 1,890, and 2,000 Sft 3 BHK homes in Manikonda / Puppalguda with quick connectivity to Jubilee Hills and Financial District.',
    highlights: ['TG-RERA: P02400008789', '1,755 – 2,000 Sft 3 BHK', 'Design G Architects', '20 Exclusive Flats'],
    slides: [
      s('/images/saanvi/projects/saanvi-ambience-homes/saanvi-ambience-feature-img.webp'),
      s('/images/saanvi/projects/saanvi-ambience-homes/ambience-banner.webp'),
    ],
    floorPlans: [
      { label: '1,755 Sft Plan', src: '/images/saanvi/projects/saanvi-ambience-homes/saanvi-ambience-homes-1755-scaled.webp' },
      { label: '1,890 Sft Plan', src: '/images/saanvi/projects/saanvi-ambience-homes/saanvi-ambience-homes-1890-scaled.webp' },
      { label: '2,000 Sft Plan', src: '/images/saanvi/projects/saanvi-ambience-homes/saanvi-ambience-homes-2000-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-ayla-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '3 BHK · 10 Units',
    sqft: '1,490 – 1,615 Sft',
    location: 'Puppalguda / Narsingi',
    name: 'Saanvi Ayla Homes',
    price: 'Puppalguda',
    sublabel: 'Boutique 10-Unit Community',
    scale: '10 Spacious 3 BHK Apartments in Puppalguda',
    handover: 'Delivered',
    rera: 'TG-RERA: P02400008144',
    overview:
      'Boutique 10-unit residential apartment community in Puppalguda offering well-ventilated 1,490 and 1,615 Sft 3 BHK layouts close to Narsingi & Financial District.',
    highlights: ['TG-RERA: P02400008144', '1,490 & 1,615 Sft 3 BHK', '10 Boutique Residences', 'Prime Puppalguda Locale'],
    slides: [
      s('/images/saanvi/projects/saanvi-ayla-homes/saanvi-ayla-homes-feature-img.webp'),
      s('/images/saanvi/projects/saanvi-ayla-homes/ayla-banner.webp'),
    ],
    floorPlans: [
      { label: '1,490 Sft Floor Plan', src: '/images/saanvi/projects/saanvi-ayla-homes/saanvi-ayla-homes-1490-scaled.webp' },
      { label: '1,615 Sft Floor Plan', src: '/images/saanvi/projects/saanvi-ayla-homes/saanvi-ayla-homes-1615-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-aurora-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '2 & 3 BHK · 15 Units',
    sqft: '1,308 – 1,663 Sft',
    location: 'Manchirevula / Narsingi',
    name: 'Saanvi Aurora Homes',
    price: 'Manchirevula',
    sublabel: 'Delivered Sep 2025 · 15 Units',
    scale: 'Ready-to-Move 2 & 3 BHK Residences in Manchirevula',
    handover: 'Delivered (September 2025)',
    rera: 'TG-RERA: P02400008186',
    overview:
      'Delivered residential enclave in Manchirevula featuring 15 thoughtfully planned 2 & 3 BHK apartments (1,308 & 1,663 Sft) minutes from ORR and Financial District.',
    highlights: ['Delivered Sep 2025', 'TG-RERA: P02400008186', '1,308 & 1,663 Sft', 'Manchirevula / Narsingi'],
    slides: [
      s('/images/saanvi/projects/saanvi-aurora-homes/saanvi-arora-homes-feature-img.webp'),
      s('/images/saanvi/projects/saanvi-aurora-homes/aurora-banner.webp'),
    ],
    floorPlans: [
      { label: 'Aurora Homes Floor Plan', src: '/images/saanvi/projects/saanvi-aurora-homes/saanvi-arora-homes-floor-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-aranya-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '3 BHK · 10 Units',
    sqft: '1,575 – 1,590 Sft',
    location: 'Alkapur Township, Manikonda',
    name: 'Saanvi Aranya Homes',
    price: 'Alkapur Township',
    sublabel: 'Delivered Mar 2025 · 10 Units',
    scale: '10 Exclusive 3 BHK Homes in Alkapur Township',
    handover: 'Delivered (March 2025)',
    rera: 'TG-RERA: P02400007511',
    overview:
      'Completed boutique 3 BHK residential building in Alkapur Township, Manikonda with 1,575 and 1,590 Sft layouts, solar fencing, and lift backup.',
    highlights: ['Delivered Mar 2025', 'TG-RERA: P02400007511', '1,575 & 1,590 Sft 3 BHK', 'Alkapur Township'],
    slides: [
      s('/images/saanvi/projects/saanvi-aranya-homes/Aranya-Homes-Elevation.webp'),
      s('/images/saanvi/projects/saanvi-aranya-homes/saanvi-aranya-homes-banner.jpg'),
    ],
    floorPlans: [
      { label: 'Aranya Homes Floor Plan', src: '/images/saanvi/projects/saanvi-aranya-homes/Aranya-Homes-Floor-Plan-scaled.webp' },
    ],
  },
  {
    slug: 'saanvi-athena-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '2 & 3 BHK · 25 Units',
    sqft: '1,230 – 2,085 Sft',
    location: 'Alkapur Township, Manikonda',
    name: 'Saanvi Athena Homes',
    price: 'Alkapur Township',
    sublabel: 'Delivered Dec 2024 · 2 Blocks',
    scale: '25 Homes across 2 Blocks in Alkapur Township',
    handover: 'Delivered (December 2024)',
    rera: 'TG-RERA: P02400007112 / P02400007659',
    overview:
      'Delivered 2-block community offering 2 & 3 BHK apartments (1,230 – 2,085 Sft) in Alkapur Township, Neknampur / Manikonda.',
    highlights: ['Delivered Dec 2024', '25 Residences · 2 Blocks', '1,230 – 2,085 Sft', 'TG-RERA: P02400007112'],
    slides: [
      s('/images/saanvi/projects/saanvi-athena-homes/saanvi-athena-elevation-view.webp'),
      s('/images/saanvi/projects/saanvi-athena-homes/saanvi-athena-3d-view.webp'),
      s('/images/saanvi/projects/saanvi-athena-homes/saanvi-anthena-homes-banner.webp'),
    ],
    floorPlans: [
      { label: 'Athena Floor Plan', src: '/images/saanvi/projects/saanvi-athena-homes/saanvi-athena-floor-plan.webp' },
    ],
  },
  {
    slug: 'saanvi-auroville-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '2 & 3 BHK · 40 Units',
    sqft: '1,360 – 1,605 Sft',
    location: 'Manikonda, Hyderabad',
    name: 'Saanvi Auroville Homes',
    price: 'Manikonda',
    sublabel: 'Delivered Jun 2024 · 2 Blocks',
    scale: '40 Residences across 2 Blocks in Manikonda',
    handover: 'Delivered (June 2024)',
    rera: 'TG-RERA: P02400006216 / P02400006399',
    overview:
      'Completed and occupied 2-block apartment project in Manikonda with 40 well-proportioned 2 & 3 BHK homes.',
    highlights: ['Delivered Jun 2024', '40 Homes · 2 Blocks', '1,360 – 1,605 Sft', 'TG-RERA: P02400006216 / 06399'],
    slides: [
      s('/images/saanvi/projects/saanvi-auroville-homes/saanvi-auroville-homes-3d-view.webp'),
      s('/images/saanvi/projects/saanvi-auroville-homes/saanvi-auroville-homes-top-view.webp'),
      s('/images/saanvi/projects/saanvi-auroville-homes/saanvi-auroville-homes-banner.jpg'),
    ],
    floorPlans: [
      { label: 'Auroville Floor Plans', src: '/images/saanvi/projects/saanvi-auroville-homes/saanvi-auroville-homes-floor-plans.jpg' },
    ],
  },
  {
    slug: 'saanvi-aura-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '2 & 3 BHK · 10 Units',
    sqft: '1,290 – 1,600 Sft',
    location: 'Narsingi, Hyderabad',
    name: 'Saanvi Aura Homes',
    price: 'Narsingi',
    sublabel: 'Delivered Jul 2024 · 10 Units',
    scale: '10 Boutique 2 & 3 BHK Apartments in Narsingi',
    handover: 'Delivered (July 2024)',
    rera: 'TG-RERA: P02400006410',
    overview:
      'Completed boutique residential building in Narsingi featuring 10 apartments (1,290 – 1,600 Sft) with Vaastu-compliant planning.',
    highlights: ['Delivered Jul 2024', 'TG-RERA: P02400006410', '1,290 – 1,600 Sft', 'Narsingi Locale'],
    slides: [
      s('/images/saanvi/projects/saanvi-aura-homes/saanvi-aura-homes-1.jpg'),
      s('/images/saanvi/projects/saanvi-aura-homes/saanvi-aura-homes-2.jpg'),
      s('/images/saanvi/projects/saanvi-aura-homes/saanvi-aura-homes-pg-banner.jpg'),
    ],
  },
  {
    slug: 'saanvi-advaitha-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '2 & 2.5 BHK · 15 Units',
    sqft: '1,255 – 1,485 Sft',
    location: 'Alkapur Township, Manikonda',
    name: 'Saanvi Advaitha Homes',
    price: 'Alkapur Township',
    sublabel: 'Delivered May 2024 · 15 Units',
    scale: '15 Residences in Alkapur Township',
    handover: 'Delivered (May 2024)',
    rera: 'TG-RERA: P02400005848',
    overview:
      'Delivered residential enclave of 15 well-crafted 2 & 2.5 BHK apartments (1,255 – 1,485 Sft) in Alkapur Township, Neknampur.',
    highlights: ['Delivered May 2024', 'TG-RERA: P02400005848', '1,255 – 1,485 Sft', '15 Families Occupied'],
    slides: [
      s('/images/saanvi/projects/saanvi-advaitha/saanvi-advaitha-homes-feature-image.jpg'),
      s('/images/saanvi/projects/saanvi-advaitha/saanvi-advaitha-homes-g-1.jpg'),
      s('/images/saanvi/projects/saanvi-advaitha/saanvi-advaitha-homes-g-2.jpg'),
    ],
  },
  {
    slug: 'saanvi-aurelia-homes',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '2 & 3 BHK · 40 Units',
    sqft: '1,204 – 1,400 Sft',
    location: 'Narsingi, Hyderabad',
    name: 'Saanvi Aurelia Homes',
    price: 'Narsingi',
    sublabel: 'Delivered Mar 2023 · 2 Phases',
    scale: '40 Residences across 2 Phases in Narsingi',
    handover: 'Delivered (March 2023)',
    rera: 'TG-RERA: P02400004944 / P02400004924',
    overview:
      'Established 2-phase residential community in Narsingi delivered in March 2023 with 40 families enjoying peaceful living minutes from Financial District.',
    highlights: ['Delivered Mar 2023', '40 Homes · 2 Phases', '1,204 – 1,400 Sft', 'Narsingi'],
    slides: [
      s('/images/saanvi/projects/saanvi-aurelia/saanvi-aurelia-front-view.webp'),
      s('/images/saanvi/projects/saanvi-aurelia/saanvi-aurelia-aerial-view.webp'),
      s('/images/saanvi/projects/saanvi-aurelia/saanvi-aurelia-night-view-scaled.webp'),
    ],
  },
  {
    slug: 'saanvi-aastha',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '2 & 3 BHK · 15 Units',
    sqft: '1,275 – 1,652 Sft',
    location: 'Marva Township, Narsingi',
    name: 'Saanvi Aastha',
    price: 'Narsingi',
    sublabel: 'Delivered Jun 2022 · 15 Units',
    scale: '15 Occupied Residences in Narsingi',
    handover: 'Delivered (June 2022)',
    rera: 'TG-RERA: P02400004330',
    overview:
      'Completed 15-unit residential project in Marva Township, Narsingi delivered in June 2022.',
    highlights: ['Delivered Jun 2022', 'TG-RERA: P02400004330', '1,275 – 1,652 Sft', 'Marva Township, Narsingi'],
    slides: [
      s('/images/saanvi/projects/saanvi-aastha/aastha-project-feature.webp'),
    ],
    floorPlans: [
      { label: 'Aastha Floor Plan', src: '/images/saanvi/projects/saanvi-aastha/saanvi-aastha-floor-plan.jpg' },
      { label: 'Aastha Parking Plan', src: '/images/saanvi/projects/saanvi-aastha/saanvi-aastha-parking-plan.jpg' },
    ],
  },
  {
    slug: 'saanvi-avasa',
    categorySlug: 'completed',
    badge: 'Delivered',
    rooms: '2 & 3 BHK · 15 Units',
    sqft: '1,216 – 1,603 Sft',
    location: 'Alkapuri, Hyderabad',
    name: 'Saanvi Avasa',
    price: 'Alkapuri',
    sublabel: 'Delivered Feb 2021 · 15 Units',
    scale: '15 Occupied Homes in Alkapuri',
    handover: 'Delivered (February 2021)',
    overview:
      'Completed boutique residential project in Alkapuri, handed over on schedule in February 2021.',
    highlights: ['Delivered Feb 2021', '1,216 – 1,603 Sft', '15 Residences', 'Alkapuri'],
    slides: [
      s('/images/saanvi/projects/saanvi-avasa/avasa-elevation.webp'),
      s('/images/saanvi/projects/saanvi-avasa/aavasa-main-page-bg.webp'),
    ],
    floorPlans: [
      { label: 'Avasa Floor Plan', src: '/images/saanvi/projects/saanvi-avasa/saanvi-aavasa-floor-plan.jpg' },
    ],
  },
];

export function findPropertyBySlug(slug?: string): PropertyItem | undefined {
  if (!slug) return undefined;
  return PROPERTIES_DATA.find((p) => p.slug === slug || p.aliases?.includes(slug));
}
