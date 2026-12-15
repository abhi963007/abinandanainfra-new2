import type { Metadata } from 'next';
import { CareersPage } from '@/views/CareersPage';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Open positions at Abhinandana Infra, a Hyderabad real estate developer building since 2005.',
  alternates: { canonical: '/careers' },
};

export default function Page() {
  return <CareersPage />;
}
