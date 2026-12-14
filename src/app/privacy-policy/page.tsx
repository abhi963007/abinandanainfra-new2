import type { Metadata } from 'next';
import { PrivacyPolicyPage } from '@/views/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  alternates: { canonical: '/privacy-policy' },
};

export default function Page() {
  return <PrivacyPolicyPage />;
}
