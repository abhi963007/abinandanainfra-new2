import type { Metadata } from 'next';
import { InsightsPage } from '@/views/InsightsPage';

export const metadata: Metadata = {
  title: 'Blogs & Real Estate Articles',
  description:
    'Articles on Kokapet and Narsingi real estate, TG-RERA checks and Saanvi projects.',
  alternates: { canonical: '/blogs' },
};

export default function Page() {
  return <InsightsPage />;
}
