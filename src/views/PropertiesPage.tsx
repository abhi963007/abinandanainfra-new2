'use client';

import { useEffect, useState } from 'react';
import { useParams, usePathname } from 'next/navigation';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PageBannerSection } from '../components/PageBannerSection';
import { findPropertyBySlug } from '../data/projects';
import { useWebflowPage } from '../hooks/useWebflowPage';
import { PropertiesListingSection } from '../sections/properties/PropertiesListingSection';
import { PAGE_META } from '../types/site';

const CATEGORY_BANNER_META: Record<string, { title: string; subtitle: string }> = {
  ongoing: {
    title: 'Ongoing Projects',
    subtitle: 'Vrinda Villas, Skylark-1 Apartments and Emerald Mall at Velimela, Kollur and Manikonda.',
  },
  completed: {
    title: 'Completed Projects',
    subtitle: '20 delivered communities crafted by Abhinandana Infra across Hyderabad.',
  },
};

export function PropertiesPage() {
  const pathname = usePathname() || '/';
  const params = useParams<{ slug?: string }>();
  const slug = typeof params?.slug === 'string' ? params.slug : undefined;

  const selectedProperty =
    pathname.startsWith('/property/') && slug ? findPropertyBySlug(slug) : undefined;

  const routeCategoryMeta =
    pathname.startsWith('/category/') && slug ? CATEGORY_BANNER_META[slug] : undefined;

  // The filter pills work in place (no route change), so the banner follows the chosen pill.
  const [pickedCategory, setPickedCategory] = useState<string | null>(null);
  useEffect(() => {
    setPickedCategory(null);
  }, [pathname]);
  const categoryMeta =
    pickedCategory === null
      ? routeCategoryMeta
      : pickedCategory === 'all'
        ? undefined
        : CATEGORY_BANNER_META[pickedCategory];

  const bannerTitle = selectedProperty
    ? selectedProperty.name
    : categoryMeta
      ? categoryMeta.title
      : 'Projects';

  const bannerEyebrow = selectedProperty
    ? [selectedProperty.location, selectedProperty.rooms].filter(Boolean).join(' · ')
    : categoryMeta
      ? 'Abhinandana Portfolio'
      : undefined;

  const bannerSubtitle = selectedProperty
    ? `${selectedProperty.scale} · ${selectedProperty.rera || selectedProperty.handover}`
    : categoryMeta?.subtitle;

  const bannerImage = selectedProperty
    ? selectedProperty.slides[0]?.src
    : categoryMeta
      ? '/images/heroes/projects-hero.webp'
      : undefined;

  const docTitle = selectedProperty
    ? `${selectedProperty.name} - Abhinandana Infra Realty LLP`
    : routeCategoryMeta
      ? `${routeCategoryMeta.title} - Abhinandana Infra Realty LLP`
      : PAGE_META.properties.title;

  useWebflowPage(PAGE_META.properties.wfPage, docTitle);

  return (
    <>
      <Navbar />
      <PageBannerSection
        title={bannerTitle}
        eyebrow={bannerEyebrow}
        subtitle={bannerSubtitle}
        image={bannerImage}
        singleLine={Boolean(selectedProperty || categoryMeta)}
      />
      <PropertiesListingSection onCategoryChange={setPickedCategory} />
      <Footer variant="base" wfPageId={PAGE_META.properties.wfPage} />
    </>
  );
}
