'use client';

import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PartnerLogosSection } from '../components/PartnerLogosSection';
import { useWebflowPage } from '../hooks/useWebflowPage';
import { HomeCoreValuesSection } from '../sections/home/HomeCoreValuesSection';
import { HomeHeroAndCategoriesSection } from '../sections/home/HomeHeroAndCategoriesSection';
import { HomeInsightsAndFooterSection } from '../sections/home/HomeInsightsAndFooterSection';
import { HomeLocationAdvantageSection } from '../sections/home/HomeLocationAdvantageSection';
import { HomePropertiesSection } from '../sections/home/HomePropertiesSection';
import { HomeTrackRecordSection } from '../sections/home/HomeTrackRecordSection';
import { HomeWhyChooseSection } from '../sections/home/HomeWhyChooseSection';
import { PAGE_META } from '../types/site';

export function HomePage() {
  useWebflowPage(PAGE_META.home.wfPage, PAGE_META.home.title);

  return (
    <>
      <Navbar />
      {/* 1. Hero Section: Saanvi Altius (cloud-reveal video opening) */}
      <HomeHeroAndCategoriesSection />
      {/* 2. Why Choose Us Section */}
      <HomeWhyChooseSection />
      {/* 3. Projects Showcase Section (before Statistics) */}
      <HomePropertiesSection />
      {/* 4. Statistics Section */}
      <HomeTrackRecordSection />
      {/* 5. Core Values (4-Portion Motion Graphic) & Kokapet Highlight */}
      <HomeCoreValuesSection />
      <HomeLocationAdvantageSection />
      {/* 6. Associated Brands Section */}
      <PartnerLogosSection pZero={false} />
      {/* 7. Blogs Section (directly before FAQs) */}
      <HomeInsightsAndFooterSection showFooter={false} />
      {/* 8. FAQs Section (final section above Footer) */}
      <FaqSection variant="home" ptZero={false} />
      <Footer variant="base" wfPageId={PAGE_META.home.wfPage} />
    </>
  );
}
