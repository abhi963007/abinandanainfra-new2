import type { Metadata } from 'next';
import { AboutPage } from '@/views/AboutPage';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Abhinandana Infra has been building villas, apartments and commercial spaces in Hyderabad since 2005.',
  alternates: { canonical: '/about-us' },
};

export default function Page() {
  return <AboutPage />;
}
