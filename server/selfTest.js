import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close(() => resolve(port));
    });
  });
}

async function waitForServer(baseUrl, timeoutMs = 20000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${baseUrl}/api/health`);
      if (res.ok) return;
    } catch {
      // retry until ready
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Next.js server did not become ready within ${timeoutMs}ms`);
}

const port = await getFreePort();
const baseUrl = `http://127.0.0.1:${port}`;
const tempFile = path.join(os.tmpdir(), `saanvi-selftest-${process.pid}-${Date.now()}.json`);
const nextBin = path.join(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next');

const child = spawn(process.execPath, [nextBin, 'start', '-p', String(port), '-H', '127.0.0.1'], {
  env: {
    ...process.env,
    SUBMISSIONS_DATA_FILE: tempFile,
  },
  stdio: ['ignore', 'pipe', 'pipe'],
});

let serverLogs = '';
child.stdout.on('data', (d) => {
  serverLogs += d.toString();
});
child.stderr.on('data', (d) => {
  serverLogs += d.toString();
});

try {
  await waitForServer(baseUrl);

  const healthRes = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthRes.status, 200);
  const health = await healthRes.json();
  assert.equal(health.status, 'ok');
  assert.equal(health.brand, 'Saanvi Infra Properties');
  assert.equal(health.framework, 'Next.js');
  assert.equal(health.pages, 6);

  const siteRes = await fetch(`${baseUrl}/api/site-data`);
  assert.equal(siteRes.status, 200);
  const siteData = await siteRes.json();
  assert.equal(siteData.company.name, 'Saanvi Infra Properties');
  assert.equal(siteData.company.email, 'saanviinfrasales@gmail.com');
  assert.equal(siteData.pages.length, 6);

  const badContactRes = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ firstName: 'A', consent: false }),
  });
  assert.equal(badContactRes.status, 400);

  const goodContactRes = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: 'Arjun',
      lastName: 'Nair',
      email: 'arjun@example.com',
      phone: '+1 415 555 0199',
      interest: 'Saanvi Altius — Kokapet / Narsingi',
      message: 'Looking for a 3 BHK apartment.',
      consent: true,
    }),
  });
  assert.equal(goodContactRes.status, 201);
  const contactJson = await goodContactRes.json();
  assert.equal(contactJson.ok, true);
  assert.ok(contactJson.id);

  const badPartnerRes = await fetch(`${baseUrl}/api/channel-partner`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ firstName: 'A', consent: true }),
  });
  assert.equal(badPartnerRes.status, 400);

  const goodPartnerRes = await fetch(`${baseUrl}/api/channel-partner`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: 'Ravi',
      lastName: 'Reddy',
      company: 'Reddy Realty',
      email: 'ravi@example.com',
      phone: '+91 90000 00000',
      city: 'Hyderabad',
      consent: true,
    }),
  });
  assert.equal(goodPartnerRes.status, 201);

  const badNewsRes = await fetch(`${baseUrl}/api/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'not-an-email' }),
  });
  assert.equal(badNewsRes.status, 400);

  const goodNewsRes = await fetch(`${baseUrl}/api/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'reader@example.com' }),
  });
  assert.equal(goodNewsRes.status, 201);
  const newsJson = await goodNewsRes.json();
  assert.equal(newsJson.ok, true);
  assert.ok(newsJson.id);

  const persisted = JSON.parse(fs.readFileSync(tempFile, 'utf8'));
  assert.equal(persisted.contacts.length, 2);
  assert.equal(persisted.contacts[0].email, 'arjun@example.com');
  assert.equal(persisted.contacts[1].company, 'Reddy Realty');
  assert.match(persisted.contacts[1].interest, /^Channel Partner Registration/);
  assert.equal(persisted.newsletter.length, 1);
  assert.equal(persisted.newsletter[0].email, 'reader@example.com');

  const routesToCheck = [
    '/',
    '/about-us',
    '/channel-partner',
    '/properties',
    '/projects',
    '/category/ongoing',
    '/category/upcoming',
    '/category/completed',
    '/property/saanvi-altius',
    '/property/saanvi-altis-lts',
    '/gallery',
    '/blogs',
    '/contact-us',
    '/disclaimer',
    '/privacy-policy',
  ];
  for (const route of routesToCheck) {
    const res = await fetch(`${baseUrl}${route}`);
    assert.equal(res.status, 200, `Expected 200 for ${route}`);
    const html = await res.text();
    assert.ok(html.includes('id="root"'), `${route} should render #root wrapper`);
    assert.ok(html.includes('.css'), `${route} should include compiled Tailwind CSS stylesheet`);
    assert.ok(!html.includes('veymont.webflow.shared'), `${route} should not reference legacy Webflow stylesheet`);
  }

  const removedPartnerRes = await fetch(`${baseUrl}/become-a-partner`, { redirect: 'manual' });
  assert.ok(
    removedPartnerRes.status === 307 || removedPartnerRes.status === 308 || removedPartnerRes.status === 302 || removedPartnerRes.status === 404,
    `Expected /become-a-partner to be removed or redirect, got ${removedPartnerRes.status}`,
  );

  const missingRoutes = ['/non-existent-route', '/property/nope', '/blogs/nope', '/style-guide'];
  for (const route of missingRoutes) {
    const res = await fetch(`${baseUrl}${route}`, { redirect: 'manual' });
    assert.equal(res.status, 404, `Expected 404 for ${route}`);
  }

  for (const route of ['/sitemap.xml', '/robots.txt']) {
    assert.equal((await fetch(`${baseUrl}${route}`)).status, 200, `Expected 200 for ${route}`);
  }

  const botRes = await fetch(`${baseUrl}/api/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'bot@example.com', website: 'spam' }),
  });
  assert.equal(botRes.status, 201);
  assert.equal(JSON.parse(fs.readFileSync(tempFile, 'utf8')).newsletter.length, 1);

  console.log('All Saanvi Infra Properties Next.js API and route self-tests passed.');
} catch (err) {
  console.error('Server logs:\n', serverLogs);
  throw err;
} finally {
  child.kill('SIGTERM');
  if (fs.existsSync(tempFile)) {
    fs.unlinkSync(tempFile);
  }
}
