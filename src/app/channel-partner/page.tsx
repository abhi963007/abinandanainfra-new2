import type { Metadata } from 'next';
import { ChannelPartnerPage } from '@/views/ChannelPartnerPage';

export const metadata: Metadata = {
  title: 'Channel Partner Registration',
  description:
    'Register as a channel partner with Saanvi Infra Properties for Saanvi Altius and other projects in Kokapet, Narsingi & Manchirevula.',
  alternates: { canonical: '/channel-partner' },
};

export default function Page() {
  return <ChannelPartnerPage />;
}
