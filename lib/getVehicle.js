import { cache } from 'react';
import { ConnectDB } from './config/db';
import Vehicle from './models/vehicle';
import { vehiclesData } from '../app/constants/vehiclesData/vehicles';

// Wrapped in React's cache() because generateMetadata() and the page
// component both call these with the same arguments during the same
// render (vehicle detail page, compare page) — without it, every view ran
// the Mongoose query twice. cache() only dedupes within a single request;
// export const revalidate on the pages that call these is what avoids
// re-querying on repeat visits across different requests.

// Reads a vehicle from MongoDB (the CMS-managed source of truth going
// forward). Falls back to the static catalog if the database is
// unreachable or the migration script hasn't been run yet — see
// scripts/seedVehicles.mjs.
export const getVehicleBySlug = cache(async (slug) => {
  try {
    await ConnectDB();
    const doc = await Vehicle.findOne({ slug, isPublished: true }).lean();
    if (doc) return JSON.parse(JSON.stringify(doc));
  } catch (error) {
    console.error('getVehicleBySlug: DB lookup failed, using static fallback —', error.message);
  }

  // The static catalog is keyed by slug and its entries don't repeat it,
  // so add it back — pages build canonical URLs from vehicle.slug.
  return vehiclesData[slug] ? { slug, ...vehiclesData[slug] } : null;
});

export const getAllVehicles = cache(async () => {
  try {
    await ConnectDB();
    const docs = await Vehicle.find({ isPublished: true }).sort({ createdAt: -1 }).lean();
    if (docs.length > 0) return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error('getAllVehicles: DB lookup failed, using static fallback —', error.message);
  }

  return Object.entries(vehiclesData).map(([slug, vehicle]) => ({ slug, ...vehicle }));
});
