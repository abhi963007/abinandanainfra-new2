export type PageKey =
  | 'home'
  | 'about'
  | 'properties'
  | 'gallery'
  | 'insights'
  | 'contact'
  | 'disclaimer'
  | 'privacy';

export interface PageMeta {
  key: PageKey;
  path: string;
  label: string;
  title: string;
  wfPage: string;
}

export const PAGE_META: Record<PageKey, PageMeta> = {
  home: {
    key: 'home',
    path: '/',
    label: 'Home',
    title: 'Saanvi Infra Properties — Luxury 3 BHK Apartments in Kokapet & Narsingi',
    wfPage: '69e231c0aededb9fade4ee77',
  },
  about: {
    key: 'about',
    path: '/about-us',
    label: 'About Us',
    title: 'About Us - Saanvi Infra Properties - Building Inspiring Spaces Since 2012',
    wfPage: '69e9f117401297ec309073a9',
  },
  properties: {
    key: 'properties',
    path: '/properties',
    label: 'Projects',
    title: 'Projects in Kokapet, Narsingi & Manchirevula - Saanvi Infra Properties',
    wfPage: '69e9f808e78c220e0b094809',
  },
  gallery: {
    key: 'gallery',
    path: '/gallery',
    label: 'Gallery',
    title: 'Gallery - Saanvi Altius, Avigna, Altrix & Completed Communities',
    wfPage: '69e9f808e78c220e0b094809',
  },
  insights: {
    key: 'insights',
    path: '/blogs',
    label: 'Blogs',
    title: 'Blogs - West Hyderabad Real Estate & RERA Insights - Saanvi Infra Properties',
    wfPage: '69eb11f7835e1712deb99121',
  },
  contact: {
    key: 'contact',
    path: '/contact-us',
    label: 'Contact Us',
    title: 'Contact Us - Saanvi Infra Properties - Kokapet, Hyderabad',
    wfPage: '69e231c0aededb9fade4ee7e',
  },
  disclaimer: {
    key: 'disclaimer',
    path: '/disclaimer',
    label: 'Disclaimer',
    title: 'Disclaimer - Saanvi Infra Properties',
    wfPage: '69e9f117401297ec309073a9',
  },
  privacy: {
    key: 'privacy',
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy - Saanvi Infra Properties',
    wfPage: '69e9f117401297ec309073a9',
  },
};

export interface NavLinkItem {
  label: string;
  to: string;
  itemClass: string;
  hasDropdown?: boolean;
}

export interface ProjectDropdownLink {
  label: string;
  to: string;
  badge?: string;
  hideArrow?: boolean;
}

export interface ProjectDropdownGroup {
  category: string;
  items: ProjectDropdownLink[];
}

export const PROJECTS_DROPDOWN_GROUPS: ProjectDropdownGroup[] = [
  {
    category: 'Our Portfolio',
    items: [
      { label: 'Ongoing', to: '/category/ongoing', badge: 'Flagship' },
      { label: 'Upcoming', to: '/category/upcoming' },
      { label: 'Completed', to: '/category/completed' },
    ],
  },
];

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/', itemClass: '_1' },
  { label: 'About Us', to: '/about-us', itemClass: '_2' },
  { label: 'Projects', to: '/properties', itemClass: '_3', hasDropdown: true },
  { label: 'Gallery', to: '/gallery', itemClass: '_4' },
  { label: 'Blogs', to: '/blogs', itemClass: '_5' },
  { label: 'Contact Us', to: '/contact-us', itemClass: '_6' },
];

export const FOOTER_LINKS: { label: string; to: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Projects', to: '/properties' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Contact Us', to: '/contact-us' },
  { label: 'Channel Partner', to: '/channel-partner' },
];

export const FOOTER_CATEGORY_LINKS: { label: string; to: string }[] = [
  { label: 'Ongoing Projects', to: '/category/ongoing' },
  { label: 'Upcoming Projects', to: '/category/upcoming' },
  { label: 'Completed Projects', to: '/category/completed' },
];

export const CATEGORY_LINKS: { label: string; to: string }[] = [
  { label: 'Ongoing Projects', to: '/category/ongoing' },
  { label: 'Upcoming Projects', to: '/category/upcoming' },
  { label: 'Completed Projects', to: '/category/completed' },
];

export const SAANVI_CONTACT = {
  brandName: 'Saanvi Infra Properties',
  shortName: 'Saanvi Properties',
  tagline: "Trust, It's What We Build",
  hqAddress:
    'Flat No. 601, Saanvi Srinilayam, Beside Allu Studios, Kokapet, Ranga Reddy, Telangana – 500075',
  phonePrimary: '+91 99084 80222',
  phonePrimaryHref: 'tel:+919908480222',
  phoneSecondary: '+91 90001 11485',
  phoneSecondaryHref: 'tel:+919000111485',
  phoneProfile: '+91 99591 56093',
  phoneProfileHref: 'tel:+919959156093',
  email: 'saanviinfrasales@gmail.com',
  salesEmail: 'saanviinfrasales@gmail.com',
  hours: 'Mon – Sun · 9:30 AM – 7:00 PM',
  whatsappPrimary: 'https://wa.link/c321dg',
  whatsappSecondary: 'https://wa.link/iqpim7',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Saanvi+Srinilayam+Beside+Allu+Studios+Kokapet+Hyderabad+500075',
  social: {
    facebook: 'https://www.facebook.com/people/Saanvi-Infra/pfbid02LKiiYLbG4uASHJ6c5X26UaHRAayUQxBDXCJx9k2Mdzmm3b3M77dxeD6wEwUN1FUtl/',
    instagram: 'https://www.instagram.com/saanviinfraproperties/',
    youtube: 'https://www.youtube.com/channel/UC7qLePssN3XKv4-Jhn8nVWA',
  },
};

export function isRouteActive(pathname: string, to: string): boolean {
  const norm = pathname.replace(/\/+$/, '') || '/';
  if (to === '/') {
    return (
      norm === '/' ||
      norm === '/home' ||
      norm === '/licenses' ||
      norm === '/changelog' ||
      norm === '/style-guide' ||
      norm === '/instructions'
    );
  }
  if (to === '/about-us') {
    return norm === '/about-us' || norm === '/about' || norm.startsWith('/advisers/');
  }
  if (to === '/properties') {
    return (
      norm === '/properties' ||
      norm === '/projects' ||
      norm.startsWith('/category/') ||
      norm.startsWith('/property/')
    );
  }
  if (to === '/insights' || to === '/blogs') {
    return (
      norm === '/insights' ||
      norm.startsWith('/insights/') ||
      norm === '/blogs' ||
      norm.startsWith('/blogs/')
    );
  }
  if (to === '/contact-us') {
    return norm === '/contact-us' || norm === '/contact';
  }
  return norm === to;
}
