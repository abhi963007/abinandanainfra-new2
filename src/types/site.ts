export type PageKey =
  | 'home'
  | 'about'
  | 'properties'
  | 'careers'
  | 'nri'
  | 'insights'
  | 'contact';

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
    title: 'Abhinandana Infra Realty LLP | Top Builders in Hyderabad',
    wfPage: '69e231c0aededb9fade4ee77',
  },
  about: {
    key: 'about',
    path: '/about-us',
    label: 'About Us',
    title: 'About Us - Abhinandana Infra Realty LLP - Building Better Lives Since 2005',
    wfPage: '69e9f117401297ec309073a9',
  },
  properties: {
    key: 'properties',
    path: '/properties',
    label: 'Projects',
    title: 'Projects - Villas, Apartments & Commercial in Hyderabad - Abhinandana Infra Realty LLP',
    wfPage: '69e9f808e78c220e0b094809',
  },
  careers: {
    key: 'careers',
    path: '/careers',
    label: 'Careers',
    title: 'Careers - Join the Abhinandana Infra Realty LLP team',
    wfPage: '69e9f808e78c220e0b094809',
  },
  nri: {
    key: 'nri',
    path: '/nri',
    label: 'NRI',
    title: 'NRI Investors - Abhinandana Infra Realty LLP',
    wfPage: '69e9f117401297ec309073a9',
  },
  insights: {
    key: 'insights',
    path: '/blogs',
    label: 'Blogs',
    title: 'Blogs - Hyderabad Real Estate Insights - Abhinandana Infra Realty LLP',
    wfPage: '69eb11f7835e1712deb99121',
  },
  contact: {
    key: 'contact',
    path: '/contact-us',
    label: 'Contact Us',
    title: 'Contact Us - Abhinandana Infra Realty LLP - Manikonda, Hyderabad',
    wfPage: '69e231c0aededb9fade4ee7e',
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
      { label: 'Ongoing', to: '/category/ongoing', badge: 'Now selling' },
      { label: 'Completed', to: '/category/completed' },
    ],
  },
];

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/', itemClass: '_1' },
  { label: 'About Us', to: '/about-us', itemClass: '_2' },
  { label: 'Projects', to: '/properties', itemClass: '_3', hasDropdown: true },
  { label: 'Careers', to: '/careers', itemClass: '_4' },
  { label: 'Blogs', to: '/blogs', itemClass: '_5' },
  { label: 'Contact Us', to: '/contact-us', itemClass: '_6' },
];

export const FOOTER_LINKS: { label: string; to: string }[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Projects', to: '/properties' },
  { label: 'Careers', to: '/careers' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'NRI', to: '/nri' },
  { label: 'Contact Us', to: '/contact-us' },
];

export const FOOTER_CATEGORY_LINKS: { label: string; to: string }[] = [
  { label: 'Ongoing Projects', to: '/category/ongoing' },
  { label: 'Completed Projects', to: '/category/completed' },
];

export const CATEGORY_LINKS: { label: string; to: string }[] = [
  { label: 'Ongoing Projects', to: '/category/ongoing' },
  { label: 'Completed Projects', to: '/category/completed' },
];

export const SITE_CONTACT = {
  brandName: 'Abhinandana Infra Realty LLP',
  legalName: 'Abhinandana Infra Realty LLP',
  shortName: 'Abhinandana Infra',
  tagline: 'Sunshine your dreams',
  hqAddress:
    'Above Alanati Restaurant, 4th Floor, Sai Gowtham Colony, Puppalaguda, Manikonda, Hyderabad 500089',
  addressShort: 'Puppalaguda, Manikonda, Hyderabad',
  phonePrimary: '+91 91541 56848',
  phonePrimaryHref: 'tel:+919154156848',
  phoneSecondary: '+91 91541 56849',
  phoneSecondaryHref: 'tel:+919154156849',
  email: 'info@abinandanainfra.com',
  salesEmail: 'info@abinandanainfra.com',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Abinandana+Infra+Puppalaguda+Manikonda+Hyderabad+500089',
  social: {
    facebook: 'https://www.facebook.com/AbinandanaInfraReality/',
    instagram: 'https://www.instagram.com/abinandana_infra/',
    youtube: 'https://www.youtube.com/@AbhinandanaInfraReality/',
    linkedin: 'https://www.linkedin.com/company/abinandana-infra-official',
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
  if (to === '/careers') {
    return norm === '/careers';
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
