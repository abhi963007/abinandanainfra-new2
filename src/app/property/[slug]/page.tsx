import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findPropertyBySlug } from '@/data/saanviProjects';
import { PropertiesPage } from '@/views/PropertiesPage';

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => findPropertyBySlug(slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = find(slug);
  if (!item) notFound();
  return {
    title: `${item.name} — ${item.location}`,
    description: item.overview.slice(0, 160),
    alternates: { canonical: `/property/${item.slug}` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!find(slug)) notFound();
  return <PropertiesPage />;
}
