import type { Metadata } from 'next';
import { GalleryPage } from '@/views/GalleryPage';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Photos and renders of Saanvi Infra Properties residential projects in West Hyderabad.',
  alternates: { canonical: '/gallery' },
};

export default function Page() {
  return <GalleryPage />;
}
