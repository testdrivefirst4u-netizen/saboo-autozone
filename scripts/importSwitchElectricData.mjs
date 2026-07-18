// One-time import: adds Switch Mobility's (Ashok Leyland's EV subsidiary)
// current India-market electric lineup, sourced from switchmobilityev.com.
//
// Deliberately excludes "Switch E1" — its own product page states it is
// "designed specifically for the European market", so it isn't something
// this Hyderabad dealer would actually sell.
//
// Same pipeline as scripts/importOfficialLcvData.mjs: downloads the
// official images, re-hosts them on this project's ImageKit account, and
// writes each vehicle through the real /api/vehicles REST API so
// revalidatePath fires for /vehicles and /sitemap.xml.
//
// Requires a Next.js server already running at BASE_URL (default
// http://localhost:3100) and the admin credentials in .env.local.
//
// Usage: node scripts/importSwitchElectricData.mjs
import fs from 'fs';
import path from 'path';
import ImageKit from 'imagekit';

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
const IMG_BASE = 'https://www.switchmobilityev.com';

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

const VEHICLES = [
  {
    slug: 'switch-iev3-on-road-price-in-hyderabad',
    title: 'Switch IeV3',
    images: [
      `${IMG_BASE}/themes/custom/switchmobility/resources/images/switch-EieV3-banner.webp`,
      `${IMG_BASE}/themes/custom/switchmobility/resources/images/IeV3-parcel.jpg`,
    ],
    values: { power: '40 kW', payload: '1.25 tons', fuel: 'Electric' },
    desc: 'An electric light commercial vehicle designed for sustainable last-mile logistics. Delivers a 1.25-ton payload with a 140 km range on a 25.6 kWh lithium-ion battery, 190 Nm of torque, and a 256V high-voltage EV architecture with regenerative braking. Charges to full in under an hour.',
  },
  {
    slug: 'switch-iev4-on-road-price-in-hyderabad',
    title: 'Switch IeV4',
    images: [
      `${IMG_BASE}/themes/custom/switchmobility/resources/images/switch-EieV4-banner.webp`,
      `${IMG_BASE}/themes/custom/switchmobility/resources/images/IeV4-parcel.jpg`,
    ],
    values: { power: '60 kW', payload: '1.75 tons', fuel: 'Electric' },
    desc: 'An electric light commercial vehicle built for urban distribution and last-mile delivery. Delivers a 1.75-ton payload with a 130 km range on a 32.2 kWh lithium-ion battery, 230 Nm of torque, and a 310V high-voltage architecture with intelligent telematics and regenerative braking. Charges to full in under an hour.',
  },
  {
    slug: 'switch-eiv12-on-road-price-in-hyderabad',
    title: 'Switch EiV12',
    images: [
      `${IMG_BASE}/themes/custom/switchmobility/resources/images/switch-EiV12-banner.webp`,
      `${IMG_BASE}/themes/custom/switchmobility/resources/images/eiV12-1.webp`,
    ],
    values: { fuel: 'Electric' },
    desc: "Switch Mobility's first fully electric bus designed specifically for the Indian market, built around passenger comfort and SWITCH iON remote diagnostics with world-class digital battery management. Charges fully in under two hours with a dual-gun CCS2 charger.",
  },
  {
    slug: 'switch-eiv22-on-road-price-in-hyderabad',
    title: 'Switch EiV22',
    images: [
      `${IMG_BASE}/themes/custom/switchmobility/resources/images/eiV22-banner-desktop.webp`,
      `${IMG_BASE}/themes/custom/switchmobility/resources/images/eiV22-1.webp`,
    ],
    values: { fuel: 'Electric' },
    desc: "India's first fully electric double-decker bus, combining zero-emission operation with modern design, high safety standards and best-in-class passenger comfort for urban public transit. Charges fully in under two hours with a dual-gun CCS2 charger.",
  },
];

const imageCache = new Map();

async function downloadAndUpload(sourceUrl, folder) {
  if (imageCache.has(sourceUrl)) return imageCache.get(sourceUrl);

  const res = await fetch(sourceUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SabooAutoZoneImport/1.0)' },
  });
  if (!res.ok) throw new Error(`Failed to download ${sourceUrl}: ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  const fileName = path.basename(new URL(sourceUrl).pathname);

  const upload = await imagekit.upload({ file: buffer, fileName, folder, useUniqueFileName: true });
  imageCache.set(sourceUrl, upload.url);
  return upload.url;
}

async function login() {
  const res = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }),
  });
  if (!res.ok) throw new Error('Login failed — check ADMIN_EMAIL/ADMIN_PASSWORD in .env.local');
  const cookie = res.headers.get('set-cookie');
  if (!cookie) throw new Error('No session cookie returned from login');
  return cookie.split(';')[0];
}

async function findExisting(cookie, slug) {
  const res = await fetch(`${BASE_URL}/api/vehicles?all=true`, { headers: { Cookie: cookie } });
  const data = await res.json();
  return (data.data || []).find((v) => v.slug === slug);
}

async function run() {
  console.log(`Importing ${VEHICLES.length} Switch Mobility EVs against ${BASE_URL} ...`);
  const cookie = await login();
  console.log('Logged in as admin.');

  let created = 0;
  let updated = 0;
  let failed = 0;

  for (const v of VEHICLES) {
    try {
      const [image, banner] = await Promise.all([
        downloadAndUpload(v.images[0], 'vehicles'),
        v.images[1] ? downloadAndUpload(v.images[1], 'vehicles') : Promise.resolve(undefined),
      ]);

      const payload = {
        slug: v.slug,
        title: v.title,
        category: 'Electric',
        price: '',
        desc: v.desc,
        banner: banner || image,
        image,
        alt: `${v.title} - Switch Mobility (Ashok Leyland)`,
        breadcrumb: v.title,
        colors: [],
        values: {
          power: v.values.power || '',
          gvw: '',
          wheelbase: '',
          engine: '',
          fuel: v.values.fuel || '',
          payload: v.values.payload || '',
        },
        seo: {
          title: `${v.title} Price in Hyderabad | Saboo AutoZone`,
          description: v.desc,
          keywords: `${v.title}, Switch Mobility, Ashok Leyland electric vehicle, ${v.title} price in Hyderabad`,
        },
        isPublished: true,
      };

      const existing = await findExisting(cookie, v.slug);

      const res = await fetch(
        existing ? `${BASE_URL}/api/vehicles/${existing._id}` : `${BASE_URL}/api/vehicles`,
        {
          method: existing ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json', Cookie: cookie },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `HTTP ${res.status}`);
      }

      if (existing) {
        updated += 1;
        console.log(`Updated  — ${v.title}`);
      } else {
        created += 1;
        console.log(`Created  — ${v.title}`);
      }
    } catch (err) {
      failed += 1;
      console.error(`FAILED   — ${v.title}: ${err.message}`);
    }
  }

  console.log(`\nDone — ${created} created, ${updated} updated, ${failed} failed.`);
}

run().catch((err) => {
  console.error('Import failed:', err);
  process.exit(1);
});
