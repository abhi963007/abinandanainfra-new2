import type { Metadata } from 'next';
import { DisclaimerPage } from '@/views/LegalPage';

export const metadata: Metadata = {
  title: 'Disclaimer',
  alternates: { canonical: '/disclaimer' },
};

export default function Page() {
  return <DisclaimerPage />;
}
