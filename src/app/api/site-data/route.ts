import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    company: {
      name: 'Saanvi Infra Properties',
      legalName: 'Saanvi Infra Properties',
      email: 'saanviinfrasales@gmail.com',
      supportEmail: 'saanviinfrasales@gmail.com',
      phone: '+91 99084 80222',
      altPhone: '+91 90001 11485',
      address: 'Flat No. 601, Saanvi Srinilayam, Beside Allu Studios, Kokapet, Ranga Reddy, Telangana – 500075',
      rera: ['P02400010511', 'P02400010399', 'P02400009258', 'P02400007820', 'P02400008864'],
    },
    pages: ['/', '/about-us', '/properties', '/gallery', '/blogs', '/contact-us'],
  });
}
