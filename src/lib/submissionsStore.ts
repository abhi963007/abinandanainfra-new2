import fs from 'node:fs';
import path from 'node:path';

export interface SubmissionsStore {
  contacts: Record<string, unknown>[];
  newsletter: Record<string, unknown>[];
  channelPartners: Record<string, unknown>[];
}

export const EMAIL_RE = /^\S+@\S+\.\S+$/;

function getDataFile(): string {
  return (
    process.env.SUBMISSIONS_DATA_FILE ||
    path.join(process.cwd(), 'server', 'data', 'submissions.json')
  );
}

export function readStore(dataFile = getDataFile()): SubmissionsStore {
  try {
    if (!fs.existsSync(/*turbopackIgnore: true*/ dataFile)) {
      return { contacts: [], newsletter: [], channelPartners: [] };
    }
    const parsed = JSON.parse(fs.readFileSync(/*turbopackIgnore: true*/ dataFile, 'utf8'));
    return {
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      newsletter: Array.isArray(parsed.newsletter) ? parsed.newsletter : [],
      channelPartners: Array.isArray(parsed.channelPartners) ? parsed.channelPartners : [],
    };
  } catch {
    return { contacts: [], newsletter: [], channelPartners: [] };
  }
}

export function writeStore(store: SubmissionsStore, dataFile = getDataFile()): void {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  const tmpFile = `${dataFile}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2) + '\n', 'utf8');
  fs.renameSync(tmpFile, dataFile);
}

export function appendSubmission<K extends keyof SubmissionsStore>(
  bucket: K,
  entry: Record<string, unknown>,
): void {
  const store = readStore();
  store[bucket].push(entry);
  writeStore(store);
}

export async function parseJsonBody(req: Request): Promise<Record<string, unknown>> {
  try {
    const body = await req.json();
    return body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
