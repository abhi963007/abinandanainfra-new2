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
  amenities?: string;
  areaIntro?: string;
  locationPoints?: string[];
  mapUrl?: string;
  slides: PropertySlide[];
  floorPlans?: PropertyFloorPlan[];
}

type RawProperty = Omit<PropertyItem, 'slides'> & { slides: string[] };

const RAW: RawProperty[] = [
  {
    "slug": "vrinda-villas",
    "categorySlug": "ongoing",
    "name": "Vrinda Villas",
    "overview": "Vrinda Luxury Villas Project stands as a symbol of prestige and luxury. Situated near Kollur, at Velimela, Hyderabad. Spanning across 16.5 acres of meticulously planned area, Vrinda offers an array of exquisitely crafted triplex villas equipped with top-notch amenities tailored to cater to the discerning tastes of modern families. With a total of 198 villas, each residence within Vrinda promises an unparalleled living experience. Strategic location and thoughtful amenities, Vrinda ensures residents a serene and luxurious lifestyle unmatched by any other. From its expansive grounds to its meticulously designed villas, Vrinda Luxury Villa Project sets a new standard for upscale living, offering residents an oasis of comfort and sophistication amidst the bustling city of Hyderabad.",
    "amenities": "Swimming Pool, Spa, Kids Play Area, Parks, Gym, Indoor Games, Multipurpose Hall, Yoga Hall, Clinic, Creche, Cafeteria, Saloon, Boutique, Reception & Lounge, Restaurant, Changing Room, Banquet Halls, Office/Maintenance Rooms",
    "locationPoints": [
      "Direct access to ORR (Outer Ring Road) ensures seamless travel to key areas of Hyderabad.",
      "Just 25 minutes from Financial District, Gachibowli & HITEC City – the heart of IT and business operations.",
      "Close proximity to Miyapur, Narsingi, Kokapet, and Tellapur.",
      "Easy access to the Rajiv Gandhi International Airport via ORR.",
      "Surrounded by top international schools like Samashti, Gaudium, and Rockwell International.",
      "Reputed colleges and educational hubs within a 10–15 km radius.",
      "Close to multi-specialty hospitals like Continental Hospital, Care Hospital, and AIG.",
      "Multiple shopping centers, supermarkets, and dining options within easy reach.",
      "Upcoming commercial and lifestyle projects are transforming Kollur into a vibrant, self-sustained neighborhood.",
      "Planned development ensures wide roads, parks, and civic amenities.",
      "Away from city noise and pollution, Kollur offers a peaceful residential setting.",
      "Ample greenery and open spaces contribute to a healthy and relaxed lifestyle.",
      "Fast-growing real estate market with excellent ROI prospects.",
      "Preferred location for gated communities, premium apartments, and villa projects.",
      "Backed by government infrastructure projects and HMDA layout development."
    ],
    "slides": [
      "/images/projects/vrinda-villas-hero.webp",
      "/images/projects/vrinda-villas.webp",
      "/images/projects/vrinda-site.webp",
      "/images/projects/vrinda-site-fields.webp"
    ],
    "badge": "Ongoing · RERA P01100010002",
    "isNewLaunch": false,
    "rooms": "4 BHK · Triplex Villas",
    "sqft": "3,200 – 5,200 Sft",
    "location": "Velimela, Kollur, Hyderabad",
    "price": "Kollur",
    "sublabel": "16.5 Acres · G+2 · 50,000 Sft Clubhouse",
    "scale": "16.5 acres of planned triplex villas",
    "handover": "Ongoing",
    "rera": "RERA: P01100010002",
    "highlights": [
      "RERA: P01100010002",
      "186 Villas · G+2",
      "3,200 – 5,200 Sft",
      "East, West & North facing",
      "50,000 Sft Clubhouse"
    ],
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Vrinda+Villas+Velimela+Kollur+Hyderabad"
  },
  {
    "slug": "skylark",
    "categorySlug": "ongoing",
    "name": "Skylark-1",
    "overview": "Skylark-1 Apartments offers unparalleled luxury in this meticulously designed builder floor, located in the heart of Velimela, Hyderabad, near Kollur. Just 10 minutes away from the Financial District and Skylark-1 Apartments, a premium gated community offering luxurious 3 BHK homes. Spread across 2.2 acres with 10 floors, Skylark-1 Apartments is designed to cater to all age groups with amenities such as a spacious clubhouse, supermarket, terrace swimming pool, fully equipped gym, children's gaming zone, and more. With east and west facings, this project prioritizes comfort, convenience, and healthy community engagement, making it the ideal space for joyful living.",
    "amenities": "Reception & Lounge, Office/Maintenance Rooms, Spa, Meditation Hall, Banquet Halls, Changing Room, Multipurpose Hall, Clinic, Gym, Creche, Indoor Games, Pharmacy, Yoga Hall, Restro Bar, Super Market, Guest Rooms, Restaurant, Cafeteria, Boutique, Saloon",
    "locationPoints": [
      "Direct access to ORR (Outer Ring Road) ensures seamless travel to key areas of Hyderabad.",
      "Just 25 minutes from Financial District, Gachibowli & HITEC City – the heart of IT and business operations.",
      "Close proximity to Miyapur, Narsingi, Kokapet, and Tellapur.",
      "Easy access to the Rajiv Gandhi International Airport via ORR.",
      "Surrounded by top international schools like Samashti, Gaudium, and Rockwell International.",
      "Reputed colleges and educational hubs within a 10–15 km radius.",
      "Close to multi-specialty hospitals like Continental Hospital, Care Hospital, and AIG.",
      "Multiple shopping centers, supermarkets, and dining options within easy reach.",
      "Upcoming commercial and lifestyle projects are transforming Kollur into a vibrant, self-sustained neighborhood.",
      "Planned development ensures wide roads, parks, and civic amenities.",
      "Away from city noise and pollution, Kollur offers a peaceful residential setting.",
      "Ample greenery and open spaces contribute to a healthy and relaxed lifestyle.",
      "Fast-growing real estate market with excellent ROI prospects.",
      "Preferred location for gated communities, premium apartments, and villa projects.",
      "Backed by government infrastructure projects and HMDA layout development."
    ],
    "slides": [
      "/images/projects/skylark-hero.webp",
      "/images/projects/skylark-site.webp"
    ],
    "badge": "Ongoing · RERA P01100007181",
    "rooms": "3 BHK · Apartments",
    "sqft": "1,420 – 2,485 Sft",
    "location": "Velimela, Hyderabad",
    "price": "Velimela",
    "sublabel": "2.325 Acres · C+S+10 · 28,600 Sft Clubhouse",
    "scale": "2.325 acres of gated builder-floor apartments",
    "handover": "Ongoing",
    "rera": "RERA: P01100007181",
    "highlights": [
      "RERA: P01100007181",
      "3 BHK · 1,420 – 2,485 Sft",
      "2.325 Acres · C+S+10",
      "28,600 Sft Clubhouse",
      "East & West facing"
    ],
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Skylark-1+Apartments+Velimela+Hyderabad"
  },
  {
    "slug": "emerald-mall",
    "categorySlug": "ongoing",
    "name": "Emerald Mall",
    "overview": "Abinandana Emerald, the first-ever mall in Manikonda, Hyderabad, is a landmark commercial venture spanning 1.5 acres. Just 3 km from the Outer Ring Road, its 8-floor structure offers unmatched accessibility. As a flagship project of ABHINANDANA INFRA REALTY LLP, the mall covers 7,000 sq. yards with a 320,000 sq. ft. construction area. Emerald Shopping Mall is more than a retail space—it's a destination blending aesthetics with functionality. With top-class amenities, diverse retail outlets, dining options, and entertainment venues, it promises a vibrant experience for shoppers, food enthusiasts, and businesses alike.",
    "amenities": "Swimming Pool, Spa, Gym, Kids Play Area, Parks",
    "locationPoints": [
      "Just 10–15 minutes from Financial District, Gachibowli, and Hitech City",
      "Easy access to Outer Ring Road (ORR) for seamless travel across the city",
      "Close proximity to Jubilee Hills, Banjara Hills, and Kondapur",
      "Delhi Public School (DPS)",
      "Oakridge International School",
      "Indian School of Business (ISB)",
      "University of Hyderabad",
      "Continental Hospitals",
      "AIG Hospitals",
      "Care Hospitals",
      "Sunshine Hospitals",
      "Supermarkets, shopping malls, and restaurants",
      "Multiplexes and entertainment zones",
      "Daily essentials within walking distance",
      "Manikonda still retains its natural charm with parks and greenery",
      "Ideal for families looking for a balanced lifestyle",
      "A well-developed infrastructure with water, roads, and amenities"
    ],
    "slides": [
      "/images/projects/emerald-mall-hero.webp",
      "/images/projects/emerald-mall-site.webp"
    ],
    "badge": "Ongoing · Commercial",
    "rooms": "Commercial · 8 Floors",
    "sqft": "3,20,000 Sq.Ft. built-up",
    "location": "Manikonda, Hyderabad",
    "price": "Manikonda",
    "sublabel": "1.5 Acres · B1+B2+G+8 · 80 ft road facing",
    "scale": "1.5 acres · 7,000 sq. yards of land",
    "handover": "Ongoing",
    "highlights": [
      "First mall in Manikonda",
      "1.5 Acres · 7,000 Yds",
      "3,20,000 Sq.Ft. construction",
      "B1+B2+G+8 floors",
      "80 ft road facing"
    ],
    "mapUrl": "https://www.google.com/maps/search/?api=1&query=Abinandana+Emerald+Mall+Manikonda+Hyderabad"
  },
  {
    "slug": "flora-apartments",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Puppalaguda, Hyderabad",
    "name": "Flora Apartments",
    "price": "Puppalaguda",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Flora 1, 2 & 3 stand right beside Sloka School in the heart of Puppalaguda. They are standalone developments with a distinctive lifestyle: thoughtfully designed spaces, quality construction and a strong sense of community that sets them apart in the locality. These are spacious 3 BHK apartments with premium finishes.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Puppalaguda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Close to IT hubs like Gachibowli and HITEC City, so commutes stay short.",
      "Well-developed social infrastructure: reputed schools, hospitals and shopping centres nearby.",
      "Puppalaguda Main Road connects towards Narsingi and the Outer Ring Road (ORR)."
    ],
    "areaIntro": "A fast-growing residential pocket close to Hyderabad's IT corridor.",
    "slides": [
      "/images/projects/cp-flora-apartments.webp"
    ]
  },
  {
    "slug": "aster-1",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Puppalaguda, Hyderabad",
    "name": "Aster 1",
    "price": "Puppalaguda",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Aster, our latest project, is located on Puppalaguda Main Road, adjacent to the proposed 100-feet road connecting to Narsingi and the ORR, offering excellent connectivity…. Aster is located on Puppalaguda Main Road, right next to the proposed 100-feet road that connects to Narsingi and the Outer Ring Road (ORR), which gives it exceptional connectivity. Public and private transport are within walking distance, and the area is established with international schools, reputed colleges and popular shopping malls.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Puppalaguda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Close to IT hubs like Gachibowli and HITEC City, so commutes stay short.",
      "Well-developed social infrastructure: reputed schools, hospitals and shopping centres nearby.",
      "Puppalaguda Main Road connects towards Narsingi and the Outer Ring Road (ORR)."
    ],
    "areaIntro": "A fast-growing residential pocket close to Hyderabad's IT corridor.",
    "slides": [
      "/images/projects/cp-aster-1.webp"
    ]
  },
  {
    "slug": "lotus",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Hyderabad",
    "name": "Lotus",
    "price": "Hyderabad",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Manikonda in Hyderabad lies in residential zone West Zone. Average resale price in Manikonda is around 5588 per square feet.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Hyderabad",
      "Delivered"
    ],
    "locationPoints": [],
    "areaIntro": "",
    "slides": [
      "/images/projects/cp-lotus.webp"
    ]
  },
  {
    "slug": "blue-height",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Hyderabad",
    "name": "Blue Height",
    "price": "Hyderabad",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Blue Heights is a modern residential development that offers elevated living with thoughtfully designed homes, premium amenities, and seamless connectivity.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Hyderabad",
      "Delivered"
    ],
    "locationPoints": [],
    "areaIntro": "",
    "slides": [
      "/images/projects/cp-blue-height.webp"
    ]
  },
  {
    "slug": "golden-orchid",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Hyderabad",
    "name": "Golden Orchid",
    "price": "Hyderabad",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Golden Orchid is a refined residential address offering beautifully designed homes, modern amenities, and a serene environment.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Hyderabad",
      "Delivered"
    ],
    "locationPoints": [],
    "areaIntro": "",
    "slides": [
      "/images/projects/cp-golden-orchid.webp"
    ]
  },
  {
    "slug": "prime-rose-1",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Hyderabad",
    "name": "Prime Rose-1",
    "price": "Hyderabad",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Prime Rose-1 is a thoughtfully planned residential project that combines smart design, quality construction, and modern comforts.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Hyderabad",
      "Delivered"
    ],
    "locationPoints": [],
    "areaIntro": "",
    "slides": [
      "/images/projects/cp-prime-rose-1.webp"
    ]
  },
  {
    "slug": "prime-rose-3",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Hyderabad",
    "name": "Prime Rose-3",
    "price": "Hyderabad",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Prime Rose-3 offers a perfect blend of contemporary living and everyday convenience. Prime Rose-3 offers spacious 3 BHK apartments with luxury amenities and excellent connectivity to city centres and airport bus stops.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Hyderabad",
      "Delivered"
    ],
    "locationPoints": [],
    "areaIntro": "",
    "slides": [
      "/images/projects/cp-prime-rose-3.webp"
    ]
  },
  {
    "slug": "abinandana-kuter",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "2 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Abinandana Kuter",
    "price": "Manikonda",
    "sublabel": "Residential · 2 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Abinandana Kuter is a thoughtfully designed residential community offering well-crafted homes, essential amenities, and a peaceful atmosphere.",
    "highlights": [
      "2 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/developments.webp"
    ]
  },
  {
    "slug": "abinandana-jewel",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "2 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Abinandana Jewel",
    "price": "Manikonda",
    "sublabel": "Residential · 2 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Abinandana Jewel is a spectacular residential project in Manikonda, Hyderabad, and what sets it apart is its unique location.",
    "highlights": [
      "2 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/cp-abinandana-jewel.webp"
    ]
  },
  {
    "slug": "abinandana-exotica",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Abinandana Exotica",
    "price": "Manikonda",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Abinandana Exotica is a spectacular residential project in Manikonda, Hyderabad, and what sets it apart is its unique location.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/developments.webp"
    ]
  },
  {
    "slug": "abinandana-vivanties",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "2 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Abinandana Vivanties",
    "price": "Manikonda",
    "sublabel": "Residential · 2 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Abinandana Vivantis is a spectacular residential project in Manikonda, Hyderabad, and what sets it apart is its unique location.",
    "highlights": [
      "2 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/cp-abinandana-vivanties.webp"
    ]
  },
  {
    "slug": "abinandana-residence",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "2 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Abinandana Residence",
    "price": "Manikonda",
    "sublabel": "Residential · 2 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Abinandana Residence is a spectacular residential project in Manikonda, Hyderabad, and what sets it apart is its unique location.",
    "highlights": [
      "2 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/cp-abinandana-residence.webp"
    ]
  },
  {
    "slug": "abinandana-pride",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "2 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Abinandana Pride",
    "price": "Manikonda",
    "sublabel": "Residential · 2 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Abinandana Pride is a spectacular residential project in Manikonda, Hyderabad, and what sets it apart is its unique location.",
    "highlights": [
      "2 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/cp-abinandana-pride.webp"
    ]
  },
  {
    "slug": "abinandana-enclave",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Abinandana Enclave",
    "price": "Manikonda",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Abinandana Enclave is a well-planned residential community offering thoughtfully designed homes, essential amenities, and a tranquil living environment.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/cp-abinandana-enclave.webp"
    ]
  },
  {
    "slug": "abinandana-meadows-1",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Abinandana Meadows-1",
    "price": "Manikonda",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Abinandana Meadows1 is a spectacular residential project in Manikonda, Hyderabad, and what sets it apart is its unique location.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/cp-abinandana-meadows-1.webp"
    ]
  },
  {
    "slug": "abinandana-meadows-2",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "Residential",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Abinandana Meadows-2",
    "price": "Manikonda",
    "sublabel": "Residential",
    "scale": "",
    "handover": "Delivered",
    "overview": "Abinandana Meadows-2 is a completed Abhinandana Infra project in Hyderabad.",
    "highlights": [
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/developments.webp"
    ]
  },
  {
    "slug": "sri-sai-srinivasa-towers",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "2 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Sri Sai Srinivasa Towers",
    "price": "Manikonda",
    "sublabel": "Residential · 2 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Sri Sai Srinivasa Towers is a spectacular residential project in Manikonda, Hyderabad, and what sets it apart is its unique location.",
    "highlights": [
      "2 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/cp-sri-sai-srinivasa-towers.webp"
    ]
  },
  {
    "slug": "golden-heights",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "3 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Golden Heights",
    "price": "Manikonda",
    "sublabel": "Residential · 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Abinandana Golden Height is a spectacular residential project in Manikonda, Hyderabad, and what sets it apart is its unique location.",
    "highlights": [
      "3 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/cp-golden-heights.webp"
    ]
  },
  {
    "slug": "abinandana-sliver-crista",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "2 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Abinandana Sliver Crista",
    "price": "Manikonda",
    "sublabel": "Residential · 2 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Siliver Crysta is a spectacular commercial project in Manikonda, Hyderabad, and what sets it apart is its unique location.",
    "highlights": [
      "2 BHK",
      "Residential",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/cp-abinandana-sliver-crista.webp"
    ]
  },
  {
    "slug": "crystal-spring-villa",
    "categorySlug": "completed",
    "badge": "Delivered",
    "rooms": "2 & 3 BHK",
    "sqft": "",
    "location": "Manikonda, Hyderabad",
    "name": "Crystal Spring Villa",
    "price": "Manikonda",
    "sublabel": "Villas · 2 & 3 BHK",
    "scale": "",
    "handover": "Delivered",
    "overview": "Each villa at Abinandana Crystal Springs comes with its own sanctuary – a private courtyard.",
    "highlights": [
      "2 & 3 BHK",
      "Villas",
      "Manikonda, Hyderabad",
      "Delivered"
    ],
    "locationPoints": [
      "Sits between Gachibowli, HITEC City and the Financial District, Hyderabad's main employment clusters.",
      "Easy access to the Outer Ring Road and major arterial roads.",
      "Strong social infrastructure: schools such as Delhi School of Excellence and Oakridge International, and hospitals such as Care and Continental."
    ],
    "areaIntro": "A well-connected residential locality on Hyderabad's western corridor.",
    "slides": [
      "/images/projects/cp-crystal-spring-villa.webp"
    ]
  }
];

export const PROPERTIES_DATA: PropertyItem[] = RAW.map((p) => ({
  ...p,
  slides: p.slides.map((src) => ({ src, srcSet: `${src} 1600w` })),
}));

export function findPropertyBySlug(slug?: string): PropertyItem | undefined {
  if (!slug) return undefined;
  return PROPERTIES_DATA.find((p) => p.slug === slug || p.aliases?.includes(slug));
}
