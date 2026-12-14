'use client';

import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PageBannerSection } from '../components/PageBannerSection';
import { useWebflowPage } from '../hooks/useWebflowPage';
import { NriSection } from '../sections/content/NriSection';
import { PAGE_META } from '../types/site';

export function NriPage() {
  useWebflowPage(PAGE_META.nri.wfPage, PAGE_META.nri.title);
  return (
    <>
      <Navbar />
      <PageBannerSection title="NRI" />
      <NriSection />
      <Footer variant="base" wfPageId={PAGE_META.nri.wfPage} />
    </>
  );
}
