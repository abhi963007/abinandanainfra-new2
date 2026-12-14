import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { field, isRateLimited, LEAD_ERROR, saveLead } from '@/lib/leads';
import { EMAIL_RE, parseJsonBody } from '@/lib/submissionsStore';

export const dynamic = 'force-dynamic';

/**
 * Channel partner registrations. Saved through the same lead webhook as the
 * contact form, in the same columns, with "Channel Partner" in `interest`, so
 * the existing Google Sheet script keeps working without a redeploy.
 */
export async function POST(req: Request) {
  if (isRateLimited(req)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please try again in a few minutes.' },
      { status: 429 },
    );
  }

  const body = await parseJsonBody(req);
  if (field(body.website)) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const firstName = field(body.firstName);
  const lastName = field(body.lastName);
  const company = field(body.company);
  const email = field(body.email);
  const phone = field(body.phone);
  const city = field(body.city);
  const reraNumber = field(body.reraNumber);
  const message = field(body.message, true);
  const consent = body.consent === true;

  if (!firstName || !lastName || !company || !EMAIL_RE.test(email) || !phone || !city || !consent) {
    return NextResponse.json(
      { ok: false, error: 'Name, firm, email, phone, city and consent are required.' },
      { status: 400 },
    );
  }

  const details = [`Firm: ${company}`, `City: ${city}`, reraNumber ? `RERA Agent No: ${reraNumber}` : '']
    .filter(Boolean)
    .join(' · ');

  const entry = {
    id: crypto.randomUUID(),
    firstName,
    lastName,
    email,
    phone,
    interest: `Channel Partner Registration — ${details}`,
    message: message || '(no message)',
    company,
    city,
    reraNumber,
    consent: true,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveLead('contacts', entry);
  } catch (err) {
    console.error('Channel partner lead not saved:', err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: LEAD_ERROR }, { status: 503 });
  }

  return NextResponse.json({ ok: true, id: entry.id, createdAt: entry.createdAt }, { status: 201 });
}
