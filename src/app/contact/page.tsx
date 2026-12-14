import type { Metadata } from 'next';
import { ContactPage } from '@/views/ContactPage';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Saanvi Infra Properties in Kokapet to ask about 3 BHK homes or book a site visit.',
  alternates: { canonical: '/contact-us' },
};

export default function Page() {
  return <ContactPage />;
}
