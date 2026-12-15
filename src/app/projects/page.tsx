import type { Metadata } from 'next';
import { PropertiesPage } from '@/views/PropertiesPage';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Ongoing and completed villas, apartments and commercial projects by Abhinandana Infra in Hyderabad.',
  alternates: { canonical: '/properties' },
};

export default function Page() {
  return <PropertiesPage />;
}
