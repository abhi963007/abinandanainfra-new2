import { NextResponse } from 'next/server';
import { SITE_CONTACT } from '@/types/site';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    company: {
      name: SITE_CONTACT.brandName,
      legalName: SITE_CONTACT.legalName,
      email: SITE_CONTACT.email,
      phone: SITE_CONTACT.phonePrimary,
      altPhone: SITE_CONTACT.phoneSecondary,
      address: SITE_CONTACT.hqAddress,
      rera: ['P01100010002', 'P01100007181'],
    },
    pages: ['/', '/about-us', '/properties', '/careers', '/blogs', '/nri', '/contact-us'],
  });
}
