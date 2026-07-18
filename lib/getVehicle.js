import { ConnectDB } from './config/db';
import Vehicle from './models/vehicle';
import { vehiclesData } from '../app/constants/vehiclesData/vehicles';

// Reads a vehicle from MongoDB (the CMS-managed source of truth going
// forward). Falls back to the static catalog if the database is
// unreachable or the migration script hasn't been run yet — see
// scripts/seedVehicles.mjs.
export async function getVehicleBySlug(slug) {
  try {
    await ConnectDB();
    const doc = await Vehicle.findOne({ slug, isPublished: true }).lean();
    if (doc) return JSON.parse(JSON.stringify(doc));
  } catch (error) {
    console.error('getVehicleBySlug: DB lookup failed, using static fallback —', error.message);
  }

  return vehiclesData[slug] || null;
}

export async function getAllVehicles() {
  try {
    await ConnectDB();
    const docs = await Vehicle.find({ isPublished: true }).sort({ createdAt: -1 }).lean();
    if (docs.length > 0) return JSON.parse(JSON.stringify(docs));
  } catch (error) {
    console.error('getAllVehicles: DB lookup failed, using static fallback —', error.message);
  }

  return Object.entries(vehiclesData).map(([slug, vehicle]) => ({ slug, ...vehicle }));
}
