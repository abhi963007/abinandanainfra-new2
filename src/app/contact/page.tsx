import type { Metadata } from 'next';
import { ContactPage } from '@/views/ContactPage';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Abhinandana Infra in Manikonda, Hyderabad to ask about our villas, apartments and commercial projects or book a site visit.',
  alternates: { canonical: '/contact-us' },
};

export default function Page() {
  return <ContactPage />;
}
