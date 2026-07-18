// Fix-up: VehicleExteriorInterior.jsx renders nothing at all when
// exteriorImages is empty. The LCV import only ever set `image`/`banner`
// (single hero shots), leaving the Gallery tab blank for most vehicles.
// This backfills exteriorImages from the vehicle's own already-uploaded
// image + banner (no re-download — reuses the existing ImageKit URLs) for
// any vehicle that doesn't already have a gallery.
//
// Requires a Next.js server already running at BASE_URL (default
// http://localhost:3100) and the admin credentials in .env.local.
//
// Usage: node scripts/backfillExteriorGallery.mjs
import fs from 'fs';
import path from 'path';

const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}

const BASE_URL = process.env.IMPORT_BASE_URL || 'http://localhost:3100';

async function login() {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }),
  });
  if (!res.ok) throw new Error('Login failed');
  return res.headers.get('set-cookie').split(';')[0];
}

async function run() {
  const cookie = await login();
  console.log('Logged in as admin.');

  const res = await fetch(`${BASE_URL}/api/vehicles?all=true`, { headers: { Cookie: cookie } });
  const { data: vehicles } = await res.json();

  let updated = 0;
  let skipped = 0;

  for (const v of vehicles) {
    if ((v.exteriorImages || []).length > 0) {
      skipped += 1;
      continue;
    }

    const gallery = [...new Set([v.image, v.banner].filter(Boolean))];
    if (gallery.length === 0) {
      console.warn(`SKIPPED  — ${v.title} (no image/banner to backfill from)`);
      skipped += 1;
      continue;
    }

    const putRes = await fetch(`${BASE_URL}/api/vehicles/${v._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ exteriorImages: gallery }),
    });

    if (!putRes.ok) {
      const err = await putRes.json().catch(() => ({}));
      console.error(`FAILED   — ${v.title}: ${err.error || putRes.status}`);
      continue;
    }

    updated += 1;
    console.log(`Backfilled — ${v.title} (${gallery.length} image${gallery.length > 1 ? 's' : ''})`);
  }

  console.log(`\nDone — ${updated} backfilled, ${skipped} already had a gallery or no image.`);
}

run().catch((err) => {
  console.error('Backfill failed:', err);
  process.exit(1);
});
