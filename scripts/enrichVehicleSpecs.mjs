// Follow-up enrichment for scripts/importOfficialLcvData.mjs and
// importSwitchElectricData.mjs — adds the full technical specification
// tables (engine, clutch, steering, suspension, dimensions, weight),
// corrects/fills the `values` spec-card fields, and adds extra gallery /
// interior images that were found but not used in the first pass.
//
// Only ever sets fields that were explicitly confirmed on an official
// ashokleyland.com or switchmobilityev.com page — "BADA DOST i3+" is
// intentionally left with partial data because its /specification
// sub-page did not return a table on two attempts.
//
// PUT-only, partial update (existing title/desc/image/etc. fields are left
// untouched — Mongoose applies plain-object updates as $set).
//
// Requires a Next.js server already running at BASE_URL (default
// http://localhost:3100) and the admin credentials in .env.local.
//
// Usage: node scripts/enrichVehicleSpecs.mjs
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
const AL_IMG = 'https://www.ashokleyland.com/backend/wp-content/uploads';
const SW_IMG = 'https://www.switchmobilityev.com/themes/custom/switchmobility/resources/images';

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

// Small helper so each vehicle definition below reads like the source table.
function specs(groups) {
  return Object.entries(groups).map(([title, rows]) => ({
    title,
    rows: rows.map(([label, value]) => ({ label, value: String(value) })),
  }));
}

const ENRICHMENT = [
  {
    slug: 'dost-xl-cng-on-road-price-in-hyderabad',
    values: { power: '58 HP', gvw: '2905 kg', wheelbase: '2510 mm', engine: '1.5L 3-Cyl CNG, 1478cc', fuel: 'CNG', payload: '1400 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder CNG, Turbo Charged Intercooled'], ['Max Power', '43.2 kW (58 hp) @ 3300 rpm'], ['Max Torque', '160 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', 'Single Plate, Dry Type, Mechanical Actuation']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'Parabolic Leaf Spring, Double Acting Shock Absorber'], ['Rear', 'Parabolic Leaf Spring, Double Acting Shock Absorber']],
      Dimensions: [['Wheelbase', '2510 mm'], ['Overall Length', '4770 mm'], ['Overall Height', '1930 mm'], ['Load Body (LxBxH)', '2805 x 1620 x 440 mm']],
      Weight: [['GVW', '2905 kg'], ['Rated Payload', '1400 kg']],
    }),
  },
  {
    slug: 'saathi-on-road-price-in-hyderabad',
    values: { power: '45 HP', gvw: '2288 kg', wheelbase: '2250 mm', engine: '1.5L 3-Cyl Diesel, 1478cc', fuel: 'Diesel', payload: '1120 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, Turbo Charged, 3 Cylinder Diesel'], ['Max Power', '45 HP @ 3300 rpm'], ['Max Torque', '110 Nm @ 1000-2400 rpm']],
      Clutch: [['Type', '215 mm, Dry Type, Single Plate, Mechanical Actuation']],
      Transmission: [['Type', '5F+1R Manual Gearbox'], ['Gear Shifting', 'Cable Shift']],
      Brakes: [['Type', 'Vacuum Assisted Hydraulic with LSPV'], ['Front / Rear', 'Disc / Drum']],
      Suspension: [['Front', 'Parabolic Leaf Spring (2L), Double Acting Shock Absorber'], ['Rear', 'Parabolic Leaf Spring (3L), Double Acting Shock Absorber']],
      Tyre: [['Size', '165 R14 LT, 8PR']],
      Dimensions: [['Wheelbase', '2250 mm'], ['Overall Length', '4406 mm'], ['Overall Width', '1663 mm'], ['Overall Height', '1833 mm'], ['Load Body', '2500 x 1620 x 380 mm']],
      Weight: [['GVW', '2288 kg'], ['Rated Payload', '1120 kg']],
      Other: [['Seating', 'Driver + 1'], ['Fuel Tank', '40 litres'], ['Max Speed', '80 kmph']],
    }),
  },
  {
    slug: 'dost-i3-with-lnt-on-road-price-in-hyderabad',
    values: { power: '80 HP', gvw: '2990 kg', wheelbase: '2590 mm', engine: '1.5L 3-Cyl Diesel Turbo Intercooled', fuel: 'Diesel', payload: '1350 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder Diesel, Turbo Charged Intercooled'], ['Max Power', '59 kW (80 hp) @ 3300 rpm'], ['Max Torque', '190 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', '240 mm, Single, Diaphragm Push Type, Cable Operated']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'Overslung Parabolic (3 Leaves)'], ['Rear', 'Overslung Semi Elliptic (3+3 Leaves) - 2 Stage']],
      Dimensions: [['Wheelbase', '2590 mm'], ['Overall Length', '5025 mm'], ['Overall Width', '1842 mm'], ['Overall Height', '2061 mm'], ['Cargo Area', '2951 x 1750 x 490 mm']],
      Weight: [['GVW', '2990 kg'], ['Payload (FSD LS)', '1350 kg']],
    }),
  },
  {
    slug: 'dost-xl-twin-fuel-on-road-price-in-hyderabad',
    values: { power: '45 HP (CNG) / 40 HP (Petrol)', gvw: '2915 kg', wheelbase: '2510 mm', engine: '1.5L 3-Cyl Twin Fuel, 1478cc', fuel: 'Twin Fuel (CNG/Petrol)', payload: '1410 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder, CNG (BS VI), Turbocharged'], ['Max Power', 'CNG 45 hp / Petrol 40 hp @ 3300 rpm'], ['Max Torque', 'CNG 105 Nm / Petrol 100 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', 'Single Plate, Dry Type, Mechanical Actuation']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'Parabolic Leaf, Double Acting Shock Absorber'], ['Rear', 'Parabolic Leaf, Double Acting Shock Absorber']],
      Dimensions: [['Wheelbase', '2510 mm'], ['Overall Length', '4770 mm'], ['Overall Width', '1670 mm'], ['Overall Height', '1930 mm'], ['Load Body (FSD)', '2805 x 1620 x 440 mm']],
      Weight: [['GVW', '2915 kg'], ['Payload (FSD LS)', '1410 kg'], ['Payload (CBC LS)', '1570 kg']],
    }),
  },
  {
    slug: 'dost-twin-fuel-on-road-price-in-hyderabad',
    values: { power: '45 HP (CNG) / 40 HP (Petrol)', gvw: '2555 kg', wheelbase: '2350 mm', engine: '1.5L 3-Cyl Twin Fuel, 1478cc', fuel: 'Twin Fuel (CNG/Petrol)', payload: '1218 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder, CNG (BS VI), Turbocharged'], ['Max Power', 'CNG 45 hp / Petrol 40 hp @ 3300 rpm'], ['Max Torque', 'CNG 105 Nm / Petrol 100 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', 'Diaphragm, Single Dry Plate, Pot Type, Mechanical Cable Operated']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'Parabolic Leaf, Double Acting Shock Absorber'], ['Rear', 'Parabolic Leaf, Double Acting Shock Absorber']],
      Dimensions: [['Wheelbase', '2350 mm'], ['Overall Length', '4485 mm'], ['Overall Width', '1670 mm'], ['Overall Height', '1845 mm'], ['Load Body (FSD)', '2500 x 1620 x 440 mm']],
      Weight: [['GVW', '2555 kg'], ['Payload (FSD LS)', '1218 kg'], ['Payload (CBC LS)', '1353 kg']],
    }),
  },
  {
    slug: 'dost-xl-on-road-price-in-hyderabad',
    values: { power: '70 HP', gvw: '2625 kg', wheelbase: '2350 mm', engine: '1.5L 3-Cyl Diesel BS VI', fuel: 'Diesel', payload: '1400 kg' },
    colors: [
      { name: 'Stable Grey', hex: '#8a8c8e' },
      { name: 'Irish Cream', hex: '#f1ddb7' },
    ],
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder Diesel (BS VI)'], ['Max Power', '70 hp @ 3300 rpm'], ['Max Torque', '170 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', '240 mm Diaphragm, Single Dry Plate, Mechanical Cable Operated']],
      Steering: [['Type', 'Manual and Power Steering (both available)']],
      Suspension: [['Front', 'Parabolic Leaf Spring, Rigid Axle'], ['Rear', 'Parabolic Leaf Spring, Rigid Axle']],
      Dimensions: [['Wheelbase', '2350 mm'], ['Overall Length', '4630 mm'], ['Overall Height', '1860 mm'], ['Load Body', "8ft 8in x 5ft 4in x 1ft 5in"]],
      Weight: [['GVW', '2625 kg'], ['Rated Payload', '1400 kg']],
      Other: [['Loading Area', '4.28 sq m'], ['Mileage', '18.01 kmpl']],
    }),
  },
  {
    slug: 'bada-dost-i3-plus-xl-on-road-price-in-hyderabad',
    values: { power: '80 HP', gvw: '2990 kg', wheelbase: '2740 mm', engine: '1.5L 3-Cyl Diesel Turbo Intercooled, 1478cc', fuel: 'Diesel', payload: '1298 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder Diesel, Turbo Charged Intercooled'], ['Max Power', '59 kW (80 hp) @ 3300 rpm'], ['Max Torque', '190 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', 'Single Dry Type, Diaphragm, Mechanical Cable Operated']],
      Steering: [['Type', 'Power Assisted']],
      Suspension: [['Front', 'Parabolic (5 Leaf) with Anti-Roll Bar'], ['Rear', 'Semi Elliptic Leaf (8 Leaf)']],
      Dimensions: [['Wheelbase', '2740 mm'], ['Overall Length', '5325 mm'], ['Overall Width', '1842 mm'], ['Overall Height', '2048 mm'], ['Load Body', '3250 x 1750 x 490 mm']],
      Tyre: [['Size', '7.00 R15 LT 12PR']],
      Weight: [['GVW', '2990 kg'], ['Payload', '1298 kg']],
    }),
  },
  {
    slug: 'bada-dost-i3-plus-on-road-price-in-hyderabad',
    // Official /specification sub-page did not return a table after two
    // attempts — only the landing-page facts below are confirmed.
    values: { power: '80 HP', payload: '1325 kg' },
    specsData: specs({
      Performance: [['Max Speed', '80 kmph'], ['Seating', '1+2']],
    }),
  },
  {
    slug: 'dost-plus-xl-on-road-price-in-hyderabad',
    values: { power: '70 HP', wheelbase: '2510 mm', engine: '1.5L 3-Cyl Diesel Turbo Intercooled, 1478cc', fuel: 'Diesel', payload: '1600 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder Diesel, Turbo Charged Intercooled'], ['Max Power', '52 kW (70 hp) @ 3300 rpm'], ['Max Torque', '190 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', '240 mm Diaphragm, Single Dry Plate, Mechanical Cable Operated']],
      Steering: [['Type', 'Manual and Power Steering (both available)']],
      Suspension: [['Front', 'Parabolic Leaf Spring, Rigid Axle'], ['Rear', 'Parabolic Leaf Spring, Rigid Axle']],
      Dimensions: [['Wheelbase', '2510 mm'], ['Overall Length', '4785 mm'], ['Overall Height', '1930 mm'], ['Load Body', '2805 x 1620 x 440 mm']],
    }),
  },
  {
    slug: 'bada-dost-i5-xl-on-road-price-in-hyderabad',
    values: { power: '80 HP', gvw: '3490 kg', wheelbase: '2740 mm', engine: '1.5L 3-Cyl Diesel Turbo Intercooler, 1478cc', fuel: 'Diesel', payload: '1758 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder Diesel, Turbo Charged with Intercooler'], ['Max Power', '59 kW (80 hp) @ 3300 rpm'], ['Max Torque', '190 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', '240 mm Diaphragm, Single Dry Plate, Mechanical Cable Operated']],
      Steering: [['Type', 'Power Assisted, Tiltable Column']],
      Suspension: [['Front', 'Rigid (5 Leaf) with Anti-Roll Bar'], ['Rear', 'Semi Elliptic Leaf (8 Leaf)']],
      Dimensions: [['Wheelbase', '2740 mm'], ['Overall Length', '5325 mm'], ['Overall Width', '1842 mm'], ['Overall Height', '2048 mm'], ['Load Body (FSD)', '3250 x 1750 x 490 mm']],
      Weight: [['GVW', '3490 kg'], ['Payload (FSD LS)', '1758 kg']],
    }),
  },
  {
    slug: 'bada-dost-i5-plus-on-road-price-in-hyderabad',
    values: { power: '80 HP', gvw: '3800 kg', wheelbase: '2590 mm', engine: '1.5L 3-Cyl Diesel Turbo Intercooler, 1478cc', fuel: 'Diesel', payload: '2114 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder Diesel, Turbo Charged with Intercooler'], ['Max Power', '59 kW (80 hp) @ 3300 rpm'], ['Max Torque', '190 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', '240 mm Diaphragm, Single Dry Plate, Mechanical Cable Operated']],
      Steering: [['Type', 'Power Assisted, Tiltable Column']],
      Suspension: [['Front', 'Overslung Parabolic (3 Leaves) - 2 Stage'], ['Rear', 'Overslung Semi Elliptic (3+3 Leaves) - 2 Stage']],
      Dimensions: [['Wheelbase', '2590 mm'], ['Overall Length', '5025 mm'], ['Overall Width', '1842 mm'], ['Overall Height', '2061 mm'], ['Load Body (FSD)', '2951 x 1750 x 490 mm']],
      Weight: [['GVW', '3800 kg'], ['Payload (FSD LS)', '2114 kg']],
    }),
  },
  {
    slug: 'bada-dost-i6-on-road-price-in-hyderabad',
    values: { power: '80 HP', gvw: '4100 kg', wheelbase: '2740 mm', engine: '1.5L 3-Cyl Diesel Turbo Intercooled, 1478cc', fuel: 'Diesel', payload: '2357 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder Diesel (BS VI), Turbo Charged Intercooled'], ['Max Power', '59 kW (80 hp) @ 3300 rpm'], ['Max Torque', '190 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', '240 mm Diaphragm, Single Dry Plate, Mechanical Cable Operated']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'Rigid (5 Leaf) with Anti-Roll Bar'], ['Rear', 'Semi Elliptic Leaf (8 Leaf)']],
      Dimensions: [['Wheelbase', '2740 mm'], ['Overall Length', '5325 mm'], ['Overall Width', '1842 mm'], ['Overall Height', '2048 mm'], ['Load Body', '3250 x 1750 x 490 mm']],
      Tyre: [['Size', '7.00 R15 LT 12PR']],
      Weight: [['GVW', '4100 kg'], ['Payload (FSD LX)', '2357 kg'], ['Payload (CBC LX)', '2567 kg']],
    }),
  },
  {
    slug: 'bada-dost-i5-on-road-price-in-hyderabad',
    values: { power: '80 HP', gvw: '3490 kg', wheelbase: '2590 mm', engine: '1.5L 3-Cyl Diesel Turbo Intercooler, 1478cc', fuel: 'Diesel', payload: '1817 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder Diesel, Turbo Charged with Intercooler'], ['Max Power', '59 kW (80 hp) @ 3300 rpm'], ['Max Torque', '190 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', '240 mm Diaphragm, Single Dry Plate, Mechanical Cable Operated']],
      Steering: [['Type', 'Power Assisted, Tiltable Column']],
      Suspension: [['Front', 'Overslung Parabolic (3 Leaves) - 2 Stage'], ['Rear', 'Overslung Semi Elliptic (3+3 Leaves) - 2 Stage']],
      Dimensions: [['Wheelbase', '2590 mm'], ['Overall Length', '5025 mm'], ['Overall Width', '1842 mm'], ['Overall Height', '2061 mm'], ['Load Body', '2951 x 1750 x 490 mm']],
      Weight: [['GVW', '3490 kg'], ['Payload (FSD LS)', '1817 kg']],
    }),
  },
  {
    slug: 'bada-dost-i4-on-road-price-in-hyderabad',
    values: { power: '80 HP', gvw: '3490 kg', wheelbase: '2590 mm', engine: '1.5L 3-Cyl Diesel, 1478cc', fuel: 'Diesel', payload: '1825 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder Diesel'], ['Max Power', '80 hp'], ['Max Torque', '190 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', '240 mm, Single, Diaphragm Push Type, Cable Operated']],
      Steering: [['Type', 'Power Assisted, Tiltable Column']],
      Suspension: [['Front', 'Overslung Parabolic (3 Leaves) - 2 Stage'], ['Rear', 'Overslung Semi Elliptic (3+3 Leaves) - 2 Stage']],
      Dimensions: [['Wheelbase', '2590 mm'], ['Overall Length', '5025 mm'], ['Overall Width', '1842 mm'], ['Overall Height', '2061 mm'], ['Load Body', '2951 x 1750 x 490 mm']],
      Weight: [['GVW', '3490 kg'], ['Payload', '1825 kg']],
    }),
  },
  {
    slug: 'dost-cng-on-road-price-in-hyderabad',
    values: { power: '45 HP', gvw: '2545 kg', wheelbase: '2350 mm', engine: '1.5L 3-Cyl CNG BS VI, 1478cc', fuel: 'CNG', payload: '1208 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder CNG (BS VI)'], ['Max Power', '33 kW (45 hp) @ 3300 rpm'], ['Max Torque', '105 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', 'Diaphragm, Single Dry Plate, Pot Type, Mechanical Cable Operated']],
      Steering: [['Type', 'Manual and Power Steering (both available)']],
      Suspension: [['Front', 'RFS — Rigid Suspension with Parabolic Leaf, Double Acting Shock Absorber'], ['Rear', 'Semi Elliptic Overslung Suspension']],
      Dimensions: [['Wheelbase', '2350 mm'], ['Overall Length', '4485 mm'], ['Overall Width', '1620 mm'], ['Overall Height', '1845 mm'], ['Load Body (FSD)', '2500 x 1620 x 380 mm']],
      Weight: [['GVW', '2545 kg'], ['Payload', '1208 kg']],
    }),
  },
  {
    slug: 'bada-dost-cng-on-road-price-in-hyderabad',
    values: { power: '58 HP', gvw: '2880 kg', wheelbase: '2510 mm', engine: '1.5L 3-Cyl CNG Turbo BS VI, 1478cc', fuel: 'CNG', payload: '1246 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder CNG (BS VI), Turbocharged'], ['Max Power', '58 hp'], ['Max Torque', '160 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', 'Diaphragm, Single Dry Plate, Mechanical Cable Operated']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'RFS with Parabolic Leaf, Double Acting Shock Absorber'], ['Rear', 'RFS with Parabolic Leaf, Double Acting Shock Absorber']],
      Dimensions: [['Wheelbase', '2510 mm'], ['Overall Length', '4868 mm'], ['Overall Width', '1842 mm'], ['Overall Height', '2056 mm'], ['Ground Clearance', '195 mm'], ['Load Body (FSD)', '2745 x 1750 x 440 mm']],
      Weight: [['GVW', '2880 kg'], ['Payload', '1246 kg']],
      Other: [['Warranty', '2 years or 75,000 km, whichever is earlier']],
    }),
  },
  {
    slug: 'bada-dost-i2-on-road-price-in-hyderabad',
    values: { power: '70 HP', gvw: '2880 kg', wheelbase: '2510 mm', engine: '1.5L 3-Cyl Diesel Turbo Intercooled, 1478cc', fuel: 'Diesel', payload: '1425 kg' },
    specsData: specs({
      Engine: [['Type', '1.5L, 3 Cylinder Diesel, Turbo Charged Intercooled'], ['Max Power', '51.45 kW (70 hp) @ 3300 rpm'], ['Max Torque', '190 Nm @ 1600-2400 rpm']],
      Clutch: [['Type', '240 mm, Single Dry Plate, Mechanical Cable Operated']],
      Steering: [['Type', 'Power Assisted, Tiltable Column']],
      Suspension: [['Front', 'Parabolic, Double Acting Shock Absorber'], ['Rear', 'Parabolic Leaf, Double Acting Shock Absorber']],
      Dimensions: [['Wheelbase', '2510 mm'], ['Overall Length', '4818 mm'], ['Overall Width', '1842 mm'], ['Overall Height', '2056 mm'], ['Load Body (FSD)', '2745 x 1750 x 440 mm']],
      Weight: [['GVW', '2880 kg'], ['Payload', '1425 kg']],
      Other: [['Warranty', '5 years or 200,000 km']],
    }),
  },
  {
    slug: 'partner-4-tyre-on-road-price-in-hyderabad',
    values: { power: '140 HP', gvw: '6250 / 7200 kg', engine: 'ZD30 DDTi Diesel, Turbo Intercooled', fuel: 'Diesel', payload: '3760 / 4565 kg' },
    specsData: specs({
      Engine: [['Type', 'ZD30 Diesel with DDTi — DOHC, Common Rail, Direct Injection, Turbo Intercooled'], ['Max Power', '103 kW (140 hp) @ 2750 rpm'], ['Max Torque', '360 Nm @ 1350-2750 rpm']],
      Clutch: [['Type', '310 mm, Diaphragm, Push Type, Single Dry Plate, Hydraulic Actuated']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'Parabolic, Overslung, Double Acting Shock Absorbers'], ['Rear', 'Semi-Elliptic (main), Overslung, Double Acting Shock Absorbers']],
      Weight: [['GVW', '6250 / 7200 kg'], ['Payload (FSD)', '3760 / 4565 kg']],
      Dimensions: [['Load Body Length', '3160 / 4230 mm']],
    }),
  },
  {
    slug: 'partner-6-tyre-on-road-price-in-hyderabad',
    values: { power: '140 HP', gvw: '7490 kg', wheelbase: '3955 mm', engine: 'ZD30 DDTi Diesel, Turbo Intercooled, 2953 cc', fuel: 'Diesel', payload: '4885 kg' },
    specsData: specs({
      Engine: [['Type', 'ZD30 Diesel with DDTi — DOHC, Common Rail, Direct Injection, Turbo Intercooled'], ['Max Power', '103 kW (140 hp) @ 2750 rpm'], ['Max Torque', '360 Nm @ 1350-2750 rpm']],
      Clutch: [['Type', '310 mm, Diaphragm Push Type, Single Dry Plate, Hydraulic Actuated']],
      Brakes: [['Type', 'Air Brakes / Vacuum Assisted Hydraulic Brakes']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'Parabolic, Overslung, Double Acting Shock Absorbers'], ['Rear', 'Semi-Elliptic (main), Overslung, Double Acting Shock Absorbers']],
      Dimensions: [['Wheelbase', '3955 mm (max)'], ['Overall Length', '6950 mm (max)'], ['Overall Height', '2870 mm (max)'], ['Cargo Deck', '5261 x 2200 x 1845 mm (max)']],
      Weight: [['GVW', '7490 kg'], ['Rated Payload', '4885 kg (max)']],
    }),
  },
  {
    slug: 'mitr-ambulance-on-road-price-in-hyderabad',
    values: { power: '140 HP', gvw: '6650 kg', wheelbase: '3700 mm', engine: 'ZD30 DDTi CRDi Diesel BS VI', fuel: 'Diesel' },
    specsData: specs({
      Engine: [['Type', 'ZD30 DDTi CRDi (BS VI)'], ['Max Power', '103 kW (140 hp) @ 2750 rpm'], ['Max Torque', '360 Nm @ 1350-2750 rpm']],
      Clutch: [['Type', '310 mm']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'Parabolic, Double Acting Shock Absorbers'], ['Rear', 'Parabolic, Double Acting Shock Absorbers']],
      Dimensions: [['Wheelbase', '3700 mm'], ['Overall Length', '7060 mm'], ['Overall Width', '2200 mm'], ['Overall Height', '2690 mm'], ['Passenger Compartment (Internal)', '5070 x 2050 x 1735 mm'], ['Minimum Turning Radius', '7.2 m'], ['Ground Clearance', '198 mm']],
      Weight: [['GVW', '6650 kg']],
    }),
  },
  {
    slug: 'mitr-staff-bus-on-road-price-in-hyderabad',
    values: { power: '140 HP', gvw: '6650 kg', wheelbase: '3700 mm', engine: 'ZD30 DDTi CRDi Diesel BS VI', fuel: 'Diesel' },
    specsData: specs({
      Engine: [['Type', 'ZD30 DDTi CRDi (BS VI)'], ['Max Power', '104.3 kW (140 hp) @ 2750 rpm'], ['Max Torque', '360 Nm @ 1350-2750 rpm']],
      Clutch: [['Type', '310 mm']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'Parabolic, Overslung, Double Acting Shock Absorbers'], ['Rear', 'Parabolic, Overslung, Double Acting Shock Absorbers']],
      Dimensions: [['Wheelbase', '3700 mm'], ['Overall Length', '7060 mm'], ['Overall Width', '2200 mm'], ['Overall Height', '2850 mm'], ['Minimum Turning Radius', '7.2 m'], ['Ground Clearance', '198 mm']],
      Weight: [['GVW', '6650 kg']],
      Other: [['Seating', '23 + Driver']],
    }),
  },
  {
    slug: 'mitr-school-bus-on-road-price-in-hyderabad',
    values: { power: '140 HP', gvw: '7490 kg', wheelbase: '4270 mm', engine: 'ZD30 DDTi Common Rail Diesel', fuel: 'Diesel' },
    specsData: specs({
      Engine: [['Type', 'ZD30 DDTi Common Rail Diesel'], ['Max Power', '103 kW (140 hp) @ 2750 rpm'], ['Max Torque', '360 Nm @ 1350-2750 rpm']],
      Clutch: [['Type', '310 mm']],
      Steering: [['Type', 'Power Steering']],
      Suspension: [['Front', 'Parabolic, Double Acting Shock Absorbers'], ['Rear', 'Parabolic, Double Acting Shock Absorbers']],
      Dimensions: [['Wheelbase', '4270 mm'], ['Overall Length', '7060 mm'], ['Overall Width', '2200 mm'], ['Overall Height (Non-AC / AC)', '2630 mm / 2850 mm'], ['Turning Radius', '8.3 m (min)'], ['Ground Clearance', '210 mm (min)'], ['Passenger Platform Height', '1000 mm']],
      Weight: [['GVW', '7490 kg']],
      Other: [['Seating', '22 + Attendant + Driver']],
    }),
    // No interior photos are published on the official page (checked directly).
  },
  {
    slug: 'switch-iev3-on-road-price-in-hyderabad',
    specsData: specs({
      Battery: [['Capacity', '25.6 kWh, Lithium-ion'], ['Architecture', '256V high-voltage']],
      Motor: [['Power', '40 kW'], ['Torque', '190 Nm']],
      Performance: [['Range', '140 km (standard duty cycle)'], ['Charging Time', 'Under 1 hour (conditions vary)']],
      Weight: [['Payload', '1.25 tons']],
      Features: [['Braking', 'Regenerative braking'], ['Steering', 'Electric power steering']],
    }),
    extraExteriorImages: [
      `${SW_IMG}/IeV3-white-goods.jpg`,
      `${SW_IMG}/IeV3-ecommerce.jpg`,
      `${SW_IMG}/IeV3-organized-retail.jpg`,
      `${SW_IMG}/IeV3-fmgc.jpg`,
    ],
  },
  {
    slug: 'switch-iev4-on-road-price-in-hyderabad',
    specsData: specs({
      Battery: [['Capacity', '32.2 kWh, Lithium-ion'], ['Architecture', '310V high-voltage']],
      Motor: [['Power', '60 kW'], ['Torque', '230 Nm']],
      Performance: [['Range', '130 km (standard duty cycle)'], ['Charging Time', 'Under 1 hour (conditions vary)']],
      Weight: [['Payload', '1.75 tons']],
      Features: [['Braking', 'Regenerative braking'], ['Telematics', 'Intelligent telematics']],
    }),
    extraExteriorImages: [
      `${SW_IMG}/IeV4-white-goods.jpg`,
      `${SW_IMG}/IeV4-organized-retail.jpg`,
      `${SW_IMG}/IeV4-fmgc.jpg`,
      `${SW_IMG}/IeV4-e-commerce.jpg`,
    ],
  },
  {
    slug: 'switch-eiv12-on-road-price-in-hyderabad',
    specsData: specs({
      Charging: [['Time', 'Under 2 hours (full charge, dual-gun CCS2 charger)']],
      Technology: [['Diagnostics', 'SWITCH iON remote diagnostics'], ['Battery Management', 'Digital EV battery management tools']],
    }),
    extraExteriorImages: [
      `${SW_IMG}/eiV12-2.webp`,
      `${SW_IMG}/eiV12-3.webp`,
      `${SW_IMG}/eiV12-4.webp`,
      `${SW_IMG}/eiV12-5.webp`,
    ],
    interiorImages: [`${SW_IMG}/EiV12-passenger-comfort.webp`],
  },
  {
    slug: 'switch-eiv22-on-road-price-in-hyderabad',
    specsData: specs({
      Charging: [['Time', 'Under 2 hours (full charge, dual-gun CCS2 charger)']],
      Body: [['Configuration', "India's first fully electric double-decker bus"]],
    }),
    extraExteriorImages: [
      `${SW_IMG}/eiV22-2.webp`,
      `${SW_IMG}/eiV22-3.webp`,
      `${SW_IMG}/eiV22-4.webp`,
      `${SW_IMG}/eiV22-5.webp`,
      `${SW_IMG}/eiV22-6.webp`,
    ],
    interiorImages: [`${SW_IMG}/EiV22-passenger-comfort.webp`],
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
  if (!res.ok) throw new Error('Login failed');
  const cookie = res.headers.get('set-cookie');
  return cookie.split(';')[0];
}

async function findExisting(cookie, slug) {
  const res = await fetch(`${BASE_URL}/api/vehicles?all=true`, { headers: { Cookie: cookie } });
  const data = await res.json();
  return (data.data || []).find((v) => v.slug === slug);
}

async function run() {
  console.log(`Enriching ${ENRICHMENT.length} vehicles against ${BASE_URL} ...`);
  const cookie = await login();
  console.log('Logged in as admin.');

  let updated = 0;
  let failed = 0;
  let skipped = 0;

  for (const e of ENRICHMENT) {
    try {
      const existing = await findExisting(cookie, e.slug);
      if (!existing) {
        console.warn(`SKIPPED  — ${e.slug} (not found — run the base import script first)`);
        skipped += 1;
        continue;
      }

      const payload = {};
      if (e.values) payload.values = { ...existing.values, ...e.values };
      if (e.specsData) payload.specsData = e.specsData;
      if (e.colors) payload.colors = e.colors;

      if (e.extraExteriorImages) {
        const uploaded = [];
        for (const url of e.extraExteriorImages) {
          uploaded.push(await downloadAndUpload(url, 'vehicles'));
        }
        payload.exteriorImages = [...(existing.exteriorImages || []), ...uploaded];
      }

      if (e.interiorImages) {
        const uploaded = [];
        for (const url of e.interiorImages) {
          uploaded.push(await downloadAndUpload(url, 'vehicles'));
        }
        payload.interiorImages = [...(existing.interiorImages || []), ...uploaded];
      }

      const res = await fetch(`${BASE_URL}/api/vehicles/${existing._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `HTTP ${res.status}`);
      }

      updated += 1;
      console.log(`Enriched — ${existing.title}`);
    } catch (err) {
      failed += 1;
      console.error(`FAILED   — ${e.slug}: ${err.message}`);
    }
  }

  console.log(`\nDone — ${updated} enriched, ${skipped} skipped, ${failed} failed.`);
}

run().catch((err) => {
  console.error('Enrichment failed:', err);
  process.exit(1);
});
