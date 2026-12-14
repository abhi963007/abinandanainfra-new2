'use client';

import { useEffect, useState } from 'react';
import { useParams, usePathname } from 'next/navigation';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { PageBannerSection } from '../components/PageBannerSection';
import { findPropertyBySlug } from '../data/saanviProjects';
import { useWebflowPage } from '../hooks/useWebflowPage';
import { PropertiesListingSection } from '../sections/properties/PropertiesListingSection';
import { PAGE_META } from '../types/site';

const CATEGORY_BANNER_META: Record<string, { title: string; subtitle: string }> = {
  ongoing: {
    title: 'Ongoing Projects',
    subtitle:
      'Active 3 BHK gated & boutique communities led by flagship Saanvi Altius across Kokapet, Narsingi & Manchirevula.',
  },
  upcoming: {
    title: 'Upcoming Projects',
    subtitle:
      'Next-generation residential enclaves launching across Bandlaguda Jagir, Manchirevula & West Hyderabad.',
  },
  completed: {
    title: 'Completed Projects',
    subtitle:
      '20+ delivered and occupied residential projects crafted by Saanvi Infra Properties since 2012.',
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
      ? 'Saanvi Portfolio'
      : undefined;

  const bannerSubtitle = selectedProperty
    ? `${selectedProperty.scale} · ${selectedProperty.rera || selectedProperty.handover}`
    : categoryMeta?.subtitle;

  const bannerImage = selectedProperty
    ? selectedProperty.slides[0]?.src
    : categoryMeta
      ? '/images/saanvi/pages/projects-page-bg.webp'
      : undefined;

  const docTitle = selectedProperty
    ? `${selectedProperty.name} - Saanvi Infra Properties`
    : routeCategoryMeta
      ? `${routeCategoryMeta.title} - Saanvi Infra Properties`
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
