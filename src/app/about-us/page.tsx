import type { Metadata } from 'next';
import { AboutPage } from '@/views/AboutPage';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Saanvi Infra Properties has been building homes in Kokapet, Narsingi and Manchirevula since 2012.',
  alternates: { canonical: '/about-us' },
};

export default function Page() {
  return <AboutPage />;
}
