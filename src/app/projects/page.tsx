import type { Metadata } from 'next';
import { PropertiesPage } from '@/views/PropertiesPage';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Ongoing, upcoming and completed residential projects by Saanvi Infra Properties in West Hyderabad.',
  alternates: { canonical: '/properties' },
};

export default function Page() {
  return <PropertiesPage />;
}
