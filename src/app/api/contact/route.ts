import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { field, isRateLimited, LEAD_ERROR, saveLead } from '@/lib/leads';
import { EMAIL_RE, parseJsonBody } from '@/lib/submissionsStore';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  if (isRateLimited(req)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please try again in a few minutes.' },
      { status: 429 },
    );
  }

  const body = await parseJsonBody(req);

  // Honeypot: people never see this field, so only bots fill it in.
  if (field(body.website)) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }
  const firstName = field(body.firstName);
  const lastName = field(body.lastName);
  const email = field(body.email);
  const phone = field(body.phone);
  const interest = field(body.interest);
  const message = field(body.message, true);
  const consent = body.consent === true;

  if (!firstName || !lastName || !EMAIL_RE.test(email) || !phone || !interest || !message || !consent) {
    return NextResponse.json(
      {
        ok: false,
        error: 'All contact fields, valid email, and consent are required.',
      },
      { status: 400 },
    );
  }

  const entry = {
    id: crypto.randomUUID(),
    firstName,
    lastName,
    email,
    phone,
    interest,
    message,
    consent: true,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveLead('contacts', entry);
  } catch (err) {
    console.error('Lead not saved:', err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: LEAD_ERROR }, { status: 503 });
  }

  return NextResponse.json(
    {
      ok: true,
      id: entry.id,
      createdAt: entry.createdAt,
    },
    { status: 201 },
  );
}
