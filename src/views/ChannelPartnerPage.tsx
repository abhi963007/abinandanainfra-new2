'use client';

import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PageBannerSection } from '../components/PageBannerSection';
import { useWebflowPage } from '../hooks/useWebflowPage';
import { ChannelPartnerFormSection } from '../sections/channel-partner/ChannelPartnerFormSection';
import { PAGE_META } from '../types/site';

export function ChannelPartnerPage() {
  useWebflowPage(PAGE_META.contact.wfPage, 'Channel Partner Registration - Saanvi Infra Properties');

  return (
    <>
      <Navbar />
      <PageBannerSection title="Channel Partner" />
      <ChannelPartnerFormSection />
      <Footer variant="base" wfPageId={PAGE_META.contact.wfPage} />
    </>
  );
}
