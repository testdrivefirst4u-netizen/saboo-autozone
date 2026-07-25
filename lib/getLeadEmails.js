import { ConnectDB } from './config/db';
import Home from './models/home';
import FinanceModel from './models/finance';
import Insurance from './models/Insurance';
import Service from './models/service';
import OnRoadPriceLead from './models/getOnRoadPrice';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Every real customer email across all 5 lead-capturing collections
 * (Contact/Request-a-Call-Back, Finance, Insurance, Service, On-Road
 * Price), deduplicated and validated. This is the combined campaign
 * recipient list — no manual list-building required.
 */
export async function getAllLeadEmails() {
  await ConnectDB();

  const [home, finance, insurance, service, onRoadPrice] = await Promise.all([
    Home.find({ email: { $exists: true, $ne: '' } }, 'email').lean(),
    FinanceModel.find({ email: { $exists: true, $ne: '' } }, 'email').lean(),
    Insurance.find({ email: { $exists: true, $ne: '' } }, 'email').lean(),
    Service.find({ email: { $exists: true, $ne: '' } }, 'email').lean(),
    OnRoadPriceLead.find({ email: { $exists: true, $ne: '' } }, 'email').lean(),
  ]);

  const all = [...home, ...finance, ...insurance, ...service, ...onRoadPrice]
    .map((doc) => String(doc.email || '').trim().toLowerCase())
    .filter((email) => EMAIL_RE.test(email));

  return [...new Set(all)];
}
