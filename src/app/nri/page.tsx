import type { Metadata } from 'next';
import { NriPage } from '@/views/NriPage';

export const metadata: Metadata = {
  title: 'NRI Services',
  description: 'Invest in Hyderabad real estate from abroad with Abhinandana Infra: virtual tours, legal support and a dedicated relationship manager.',
  alternates: { canonical: '/nri' },
};

export default function Page() {
  return <NriPage />;
}
