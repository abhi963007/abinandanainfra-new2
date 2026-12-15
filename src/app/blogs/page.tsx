import type { Metadata } from 'next';
import { InsightsPage } from '@/views/InsightsPage';

export const metadata: Metadata = {
  title: 'Blogs & Real Estate Articles',
  description:
    'Hyderabad real estate insights, locality guides and buying advice from Abhinandana Infra.',
  alternates: { canonical: '/blogs' },
};

export default function Page() {
  return <InsightsPage />;
}
