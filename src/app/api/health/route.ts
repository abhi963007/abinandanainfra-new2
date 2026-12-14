import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    brand: 'Saanvi Infra Properties',
    framework: 'Next.js',
    pages: 6,
  });
}
