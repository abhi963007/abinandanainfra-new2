import { appendSubmission } from './submissionsStore';

type Bucket = 'contacts' | 'newsletter';

export const LEAD_ERROR =
  'We could not save your request. Please call +91 99084 80222 or email saanviinfrasales@gmail.com.';

const MAX_FIELD = 200;
const MAX_MESSAGE = 2000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

/** Best-effort limit. Each server instance keeps its own count. */
export function isRateLimited(req: Request): boolean {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (!ip) return false;
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export function field(value: unknown, isMessage = false): string {
  return String(value ?? '').trim().slice(0, isMessage ? MAX_MESSAGE : MAX_FIELD);
}

/**
 * Saves a lead. Uses the Google Sheet webhook when configured. The local JSON
 * file is only for development: hosted file systems do not keep it.
 * Throws if the lead was not stored, so visitors never see a false success.
 */
export async function saveLead(bucket: Bucket, entry: Record<string, unknown>): Promise<void> {
  const url = process.env.LEADS_WEBHOOK_URL;
  if (url) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: process.env.LEADS_WEBHOOK_SECRET || '', type: bucket, entry }),
      signal: AbortSignal.timeout(15000),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || data?.ok !== true) throw new Error(`Lead webhook failed (HTTP ${res.status})`);
    return;
  }
  if (process.env.VERCEL) throw new Error('LEADS_WEBHOOK_URL is not configured');
  appendSubmission(bucket, entry);
}
