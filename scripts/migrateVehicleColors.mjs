// One-time migration: the vehicle `colors` field used to be a plain array
// of hex strings (["#fff", "#a8a8a8"]); it's now an array of
// { name, hex } objects so admins can set a real color name instead of the
// site guessing one. This converts any old-format documents in place.
// Safe to re-run — already-migrated docs (object entries) are skipped.
// Usage: node scripts/migrateVehicleColors.mjs
import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';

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

// Same best-effort guess table the frontend used to rely on — used here
// only to give migrated colors a sensible starting name; admins can
// rename them for real in the CMS afterwards.
const COLOR_NAMES = {
  '#fff': 'White',
  '#ffffff': 'White',
  '#a8a8a8': 'Silver',
  '#e7d9c9': 'Beige',
  '#f1ddb7': 'Beige',
  '#1a4797': 'Blue',
  '#8a8c8e': 'Grey',
  '#00ffff': 'Cyan',
};

async function run() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI is not set in .env.local');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  const db = mongoose.connection.db;
  const collection = db.collection('vehicleCatalog');

  const docs = await collection.find({ colors: { $exists: true, $not: { $size: 0 } } }).toArray();

  let migrated = 0;
  for (const doc of docs) {
    const needsMigration = doc.colors.some((c) => typeof c === 'string');
    if (!needsMigration) continue;

    const newColors = doc.colors.map((c) => {
      if (typeof c !== 'string') return c;
      return { name: COLOR_NAMES[c.toLowerCase()] || 'Custom', hex: c };
    });

    await collection.updateOne({ _id: doc._id }, { $set: { colors: newColors } });
    migrated += 1;
    console.log(`Migrated "${doc.title || doc.slug}" — ${newColors.length} color(s)`);
  }

  console.log(`Migration complete — ${migrated} vehicle(s) updated, ${docs.length - migrated} already in the new format.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
