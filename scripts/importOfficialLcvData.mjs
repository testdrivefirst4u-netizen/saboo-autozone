// One-time import: creates/updates the full current Ashok Leyland LCV
// lineup (22 models) with data and images sourced from the official
// ashokleyland.com product pages. Only fields that were actually confirmed
// on those pages are set — unverified specs (GVW, wheelbase, colors, etc.
// where not explicitly stated) are left blank rather than guessed.
//
// Downloads each official product image, re-uploads it to this project's
// own ImageKit account, then writes each vehicle through the real
// /api/vehicles REST API (not a raw DB write) so the existing
// revalidatePath logic fires and /vehicles + /sitemap.xml refresh.
//
// Requires a Next.js server already running at BASE_URL (default
// http://localhost:3100) and the admin credentials in .env.local.
//
// Usage: node scripts/importOfficialLcvData.mjs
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

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

function desc({ blurb, power, torque, payload }) {
  const facts = [];
  if (power) facts.push(`${power} of power`);
  if (torque) facts.push(`${torque} of torque`);
  let text = blurb.trim();
  if (facts.length) text += ` Delivers ${facts.join(' and ')}.`;
  if (payload) text += ` Payload capacity of ${payload}.`;
  return text;
}

// category/type match the official site's own SCV/LCV Goods Carrier /
// LCV Passenger grouping at ashokleyland.com/in/lightvehicles
const SCV = 'SCV Goods Carrier';
const LCV_GOODS = 'LCV Goods Carrier';
const LCV_PASS = 'LCV Passenger';

const VEHICLES = [
  {
    slug: 'dost-xl-cng-on-road-price-in-hyderabad', // existing doc — update in place
    title: 'DOST + XL CNG',
    type: SCV,
    price: '₹ 8.65 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2025/03/DostXL-CNG-2.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2025/03/DostXL-CNG.jpg',
    ],
    values: { power: '58 HP', payload: '1400 kg', fuel: 'CNG' },
    colors: [{ name: 'Casablanca White', hex: '#ffffff' }],
    desc: desc({
      blurb:
        'An environmentally conscious commercial vehicle offering high payload and high torque capability with a spacious cabin.',
      power: '58 HP',
      torque: '160 Nm',
      payload: '1400 kg',
    }),
  },
  {
    slug: 'saathi-on-road-price-in-hyderabad',
    title: 'SAATHI',
    type: SCV,
    price: '₹ 6.45 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2025/01/backend_wp-content_uploads_2025_01_Saathi-4.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2025/01/backend_wp-content_uploads_2025_01_Saathi-3.jpg',
    ],
    values: { power: '45 HP', payload: '1120 kg' },
    desc: desc({
      blurb:
        'A versatile small commercial vehicle designed for logistics, FMCG, agricultural and fisheries use, backed by a 5-year warranty.',
      power: '45 HP',
      torque: '110 Nm',
      payload: '1120 kg',
    }),
  },
  {
    slug: 'dost-i3-with-lnt-on-road-price-in-hyderabad', // existing doc — update in place
    title: 'BADA DOST i3+ with LNT',
    type: SCV,
    price: '₹ 9.80 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/05/Bada-Dost-i4-with-LNT.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/05/Bada-Dost-i4-with-LNT-1.jpg',
    ],
    values: { power: '80 HP', payload: '1400 kg' },
    desc: desc({
      blurb:
        'Delivers strong load-and-tow capability for delivery, material supply and logistics applications, seating 1+2.',
      power: '80 HP',
      torque: '190 Nm',
      payload: '1400 kg',
    }),
  },
  {
    slug: 'dost-xl-twin-fuel-on-road-price-in-hyderabad',
    title: 'Dost + XL Twin Fuel',
    type: SCV,
    price: '₹ 8.75 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2026/04/Dost-XL-Twin-Fuel-KV_With-Load-2.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2026/04/Dost-XL-Twin-Fuel-KV_With-Load-2-1.jpg',
    ],
    values: { power: '58 HP', payload: '1410 kg', fuel: 'Twin Fuel (CNG/Petrol)' },
    desc: desc({
      blurb:
        'Switches seamlessly between CNG and petrol, with a 2,805 mm load body and 5-year warranty for superior mileage efficiency.',
      power: '58 HP',
      payload: '1410 kg',
    }),
  },
  {
    slug: 'dost-twin-fuel-on-road-price-in-hyderabad',
    title: 'Dost Twin Fuel',
    type: SCV,
    price: '₹ 8.20 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2026/04/Dost-Twin-Fuel-KV-2_Without-Load.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2026/04/Dost-Twin-Fuel-KV-2_Without-Load-3.jpg',
    ],
    values: { power: '45 HP', payload: '1218 kg', fuel: 'Twin Fuel (CNG/Petrol)' },
    desc: desc({
      blurb:
        'Flexible dual-fuel operation with a 2,500 mm load body and 5-year warranty coverage.',
      power: '45 HP',
      payload: '1218 kg',
    }),
  },
  {
    slug: 'dost-xl-on-road-price-in-hyderabad',
    title: 'DOST XL',
    type: SCV,
    price: '₹ 7.90 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/05/Dost-XL-New.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/05/Dost-XL-New-1.jpg',
    ],
    values: { power: '70 HP', payload: '1400 kg' },
    desc: desc({
      blurb:
        'Built for delivery, material supply and logistics operations, with an 18.01 kmpl rated mileage and 4.28 sq m loading area.',
      power: '70 HP',
      payload: '1400 kg',
    }),
  },
  {
    slug: 'bada-dost-i3-plus-xl-on-road-price-in-hyderabad',
    title: 'Bada Dost i3+XL',
    type: SCV,
    price: '₹ 10.10 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2025/09/BD-i3XL.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2025/09/BD-i3XL-1.jpg',
    ],
    values: { power: '80 HP', payload: '1298 kg' },
    desc: desc({
      blurb:
        'Big on comfort, performance and savings, with superior ground clearance and strong fuel efficiency. Seats 1+2.',
      power: '80 HP',
      torque: '190 Nm',
      payload: '1298 kg',
    }),
  },
  {
    slug: 'bada-dost-i3-plus-on-road-price-in-hyderabad',
    title: 'BADA DOST i3+',
    type: SCV,
    price: '₹ 9.80 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/Vehicle-for-Various-Use-1440x620px.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/03/Navigation-179x162px.jpg',
    ],
    values: { power: '80 HP', payload: '1325 kg' },
    desc: desc({
      blurb:
        'Designed for delivery, material supply and logistics with excellent fuel efficiency and ground clearance. Seats 1+2.',
      power: '80 HP',
      payload: '1325 kg',
    }),
  },
  {
    slug: 'dost-plus-xl-on-road-price-in-hyderabad',
    title: 'DOST + XL',
    type: SCV,
    price: '₹ 8.20 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2025/02/backend_wp-content_uploads_2025_01_Dost-XL.jpg',
    ],
    values: { power: '70 HP', payload: '1600 kg' },
    desc: desc({
      blurb:
        'An SCV Goods Carrier for logistics, agricultural, FMCG and fisheries applications, backed by a 5-year warranty.',
      power: '70 HP',
      payload: '1600 kg',
    }),
  },
  {
    slug: 'bada-dost-i5-xl-on-road-price-in-hyderabad',
    title: 'Bada Dost i5 XL',
    type: SCV,
    price: '₹ 10.22 Lakh* onwards',
    images: ['https://www.ashokleyland.com/backend/wp-content/uploads/2025/09/Bada-Dost-i5-XL-1-1.jpg'],
    values: { power: '80 HP', payload: '1758 kg' },
    desc: desc({
      blurb: 'Superior payload capacity, fuel efficiency and earnings potential, backed by a 5-year warranty.',
      power: '80 HP',
      torque: '190 Nm',
      payload: '1758 kg',
    }),
  },
  {
    slug: 'bada-dost-i5-plus-on-road-price-in-hyderabad',
    title: 'BADA DOST i5+',
    type: SCV,
    price: '₹ 10.40 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2025/09/backend_wp-content_uploads_2025_08_Bada-Dost-i5-3-1.jpg',
    ],
    values: { power: '80 HP', payload: '2114 kg' },
    desc: desc({
      blurb:
        'Superior mileage, ground clearance and load-carrying capacity for small business and logistics operators. 5-year warranty.',
      power: '80 HP',
      torque: '190 Nm',
      payload: '2114 kg',
    }),
  },
  {
    slug: 'bada-dost-i6-on-road-price-in-hyderabad',
    title: 'BADA DOST i6',
    type: SCV,
    price: '₹ 10.99 Lakh* onwards',
    images: ['https://www.ashokleyland.com/backend/wp-content/uploads/2025/11/Bada-Dost-i6-1.jpg'],
    values: { power: '80 HP' },
    desc: desc({
      blurb:
        'Super mileage and super payload for commercial goods carrying, with a 3,250 mm load body and 5-year warranty.',
      power: '80 HP',
      torque: '190 Nm',
    }),
  },
  {
    slug: 'bada-dost-i5-on-road-price-in-hyderabad',
    title: 'BADA DOST i5',
    type: SCV,
    price: '₹ 9.81 Lakh* onwards',
    images: ['https://www.ashokleyland.com/backend/wp-content/uploads/2024/08/Bada-Dost-i5-1-2.jpg'],
    values: { power: '80 HP', payload: '1815 kg' },
    desc: desc({
      blurb: 'Best-in-industry mileage among super payload vehicles, suited for commercial logistics operations.',
      power: '80 HP',
      torque: '190 Nm',
      payload: '1815 kg',
    }),
  },
  {
    slug: 'bada-dost-i4-on-road-price-in-hyderabad',
    title: 'BADA DOST i4',
    type: SCV,
    price: '₹ 9.80 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/Bada-Dost-i4-Ultra-Blue-1.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/05/Bada-Dost-i4-with-LNT.jpg',
    ],
    values: { power: '80 HP', payload: '1825 kg' },
    desc: desc({
      blurb: 'High load-carrying capacity for delivery, logistics and material supply operations.',
      power: '80 HP',
      torque: '190 Nm',
      payload: '1825 kg',
    }),
  },
  {
    slug: 'dost-cng-on-road-price-in-hyderabad',
    title: 'DOST CNG',
    type: SCV,
    price: '₹ 8.15 Lakh* onwards',
    images: ['https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/Dost-CNG-3.jpg'],
    values: { power: '45 HP', payload: '1208 kg', fuel: 'CNG' },
    desc: desc({
      blurb: 'Efficient CNG-powered LCV with a long range of 320 km for delivery, material supply and logistics.',
      power: '45 HP',
      torque: '105 Nm',
      payload: '1208 kg',
    }),
  },
  {
    slug: 'bada-dost-cng-on-road-price-in-hyderabad',
    title: 'BADA DOST CNG',
    type: SCV,
    price: '₹ 9.00 Lakh* onwards',
    images: ['https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/Bada-Dost-CNG.jpg'],
    values: { power: '58 HP', payload: '1246 kg', fuel: 'CNG' },
    desc: desc({
      blurb:
        'Compact CNG-powered footprint suited for urban and commercial delivery, material supply and logistics use. Seats 1+2.',
      power: '58 HP',
      payload: '1246 kg',
    }),
  },
  {
    slug: 'bada-dost-i2-on-road-price-in-hyderabad',
    title: 'BADA DOST i2',
    type: SCV,
    price: '₹ 8.85 Lakh* onwards',
    images: ['https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/Vehicle-for-Various-Use-1440x620px.jpg'],
    values: { power: '70 HP', payload: '1425 kg' },
    desc: desc({
      blurb: 'A light commercial vehicle for delivery, material supply and logistics. Seats 1+2.',
      power: '70 HP',
      payload: '1425 kg',
    }),
  },
  {
    slug: 'partner-4-tyre-on-road-price-in-hyderabad',
    title: 'Partner 4 Tyre',
    type: LCV_GOODS,
    price: '₹ 15.95 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/04/Partner-4T_HSD-2.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/04/Partner-4T_HSD-1-2.jpg',
    ],
    values: { power: '140 HP', payload: '3760 / 4565 kg', fuel: 'Diesel (HSD)' },
    desc: desc({
      blurb:
        'Superior load carrying capacity with rated payload up to 4,885 kg and 10% more mileage, for goods transport operations.',
      power: '140 HP',
      torque: '360 Nm',
      payload: '3760 / 4565 kg',
    }),
  },
  {
    slug: 'partner-6-tyre-on-road-price-in-hyderabad',
    title: 'Partner 6 Tyre',
    type: LCV_GOODS,
    price: '₹ 16.18 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/03/Partner_6T_HSD.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/Partner_6T_HSD-1.jpg',
    ],
    values: { power: '140 HP', engine: '2953 cc', fuel: 'Diesel (HSD)' },
    desc: desc({
      blurb: 'Built for delivery, material supplying and logistics with a 3,415 mm load body length.',
      power: '140 HP',
    }),
  },
  {
    slug: 'mitr-ambulance-on-road-price-in-hyderabad',
    title: 'MiTR Ambulance',
    type: LCV_PASS,
    price: '',
    images: ['https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/MiTR-Ambulance.jpg'],
    values: { power: '140 HP', gvw: '6650 kg' },
    desc: desc({
      blurb:
        'Purpose-built for emergency medical transport, hospitals and hazard protection scenarios, with a 7.2m minimum turning radius.',
      power: '140 HP',
      torque: '360 Nm',
    }),
  },
  {
    slug: 'mitr-staff-bus-on-road-price-in-hyderabad',
    title: 'MiTR Staff Bus',
    type: LCV_PASS,
    price: '₹ 25.19 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/MiTR-Staff-Bus.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/MiTR-Staff-Bus-1.jpg',
    ],
    values: { power: '140 HP', gvw: '6650 kg' },
    desc: desc({
      blurb:
        'A 23+D seater staff and daily-commute bus that is 100% rollover compliant.',
      power: '140 HP',
      torque: '360 Nm',
    }),
  },
  {
    slug: 'mitr-school-bus-on-road-price-in-hyderabad',
    title: 'MiTR School Bus',
    type: LCV_PASS,
    price: '₹ 22.32 Lakh* onwards',
    images: [
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/MiTR-School-Bus.jpg',
      'https://www.ashokleyland.com/backend/wp-content/uploads/2024/02/MiTR-School-Bus-2.jpg',
    ],
    values: { power: '140 HP', gvw: '6650 kg' },
    desc: desc({
      blurb:
        'Seats 22+A+D, with a first-in-class large rear opening and side emergency door for student safety.',
      power: '140 HP',
      torque: '360 Nm',
    }),
  },
];

const imageCache = new Map(); // sourceUrl -> imagekit URL

async function downloadAndUpload(sourceUrl, folder) {
  if (imageCache.has(sourceUrl)) return imageCache.get(sourceUrl);

  const res = await fetch(sourceUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SabooAutoZoneImport/1.0)' },
  });
  if (!res.ok) throw new Error(`Failed to download ${sourceUrl}: ${res.status}`);
  const arrayBuffer = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const fileName = path.basename(new URL(sourceUrl).pathname);

  const upload = await imagekit.upload({
    file: buffer,
    fileName,
    folder,
    useUniqueFileName: true,
  });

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
  console.log(`Importing ${VEHICLES.length} vehicles against ${BASE_URL} ...`);
  const cookie = await login();
  console.log('Logged in as admin.');

  let created = 0;
  let updated = 0;
  let failed = 0;

  for (const v of VEHICLES) {
    try {
      const [image, banner] = await Promise.all([
        downloadAndUpload(v.images[0], 'vehicles'),
        v.images[1] ? downloadAndUpload(v.images[1], 'vehicles') : Promise.resolve(v.images[0] ? undefined : undefined),
      ]);
      const bannerUrl = banner || image;

      const payload = {
        slug: v.slug,
        title: v.title,
        category: 'LCV',
        type: v.type,
        price: v.price,
        desc: v.desc,
        banner: bannerUrl,
        image,
        alt: `${v.title} - Ashok Leyland`,
        breadcrumb: v.title,
        colors: v.colors || [],
        values: {
          power: v.values.power || '',
          gvw: v.values.gvw || '',
          wheelbase: v.values.wheelbase || '',
          engine: v.values.engine || '',
          fuel: v.values.fuel || '',
          payload: v.values.payload || '',
        },
        seo: {
          title: `${v.title} On Road Price in Hyderabad | Saboo AutoZone`,
          description: v.desc,
          keywords: `${v.title}, Ashok Leyland ${v.title}, ${v.title} price in Hyderabad`,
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
