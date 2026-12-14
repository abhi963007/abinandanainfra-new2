'use client';

import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PageBannerSection } from '../components/PageBannerSection';
import { useWebflowPage } from '../hooks/useWebflowPage';
import { CareersSection } from '../sections/content/CareersSection';
import { PAGE_META } from '../types/site';

export function CareersPage() {
  useWebflowPage(PAGE_META.careers.wfPage, PAGE_META.careers.title);
  return (
    <>
      <Navbar />
      <PageBannerSection title="Careers" />
      <CareersSection />
      <Footer variant="base" wfPageId={PAGE_META.careers.wfPage} />
    </>
  );
}
