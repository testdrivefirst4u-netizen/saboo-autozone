import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../../lib/config/db';
import { isAuthenticated } from '../../../../lib/auth';
import Home from '../../../../lib/models/home';
import Finance from '../../../../lib/models/finance';
import Insurance from '../../../../lib/models/Insurance';
import Service from '../../../../lib/models/service';
import OnRoadPrice from '../../../../lib/models/getOnRoadPrice';
import Vehicle from '../../../../lib/models/vehicle';

const LEAD_SOURCES = [
  { key: 'contact', label: 'Contact', model: Home, contact: (d) => d.email || d.number },
  { key: 'finance', label: 'Finance', model: Finance, contact: (d) => d.number },
  { key: 'insurance', label: 'Insurance', model: Insurance, contact: (d) => d.phone },
  { key: 'service', label: 'Service', model: Service, contact: (d) => d.number },
  { key: 'onRoadPrice', label: 'On-Road Price', model: OnRoadPrice, contact: (d) => d.number },
];

const CHART_DAYS = 14;

export async function GET(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();

    const windowStart = new Date();
    windowStart.setHours(0, 0, 0, 0);
    windowStart.setDate(windowStart.getDate() - (CHART_DAYS - 1));

    const counts = {};
    const dayBuckets = {};
    const recentLeads = [];

    await Promise.all(
      LEAD_SOURCES.map(async (source) => {
        const [total, recentDocs, windowDocs] = await Promise.all([
          source.model.countDocuments(),
          source.model.find().sort({ createdAt: -1 }).limit(8).lean(),
          source.model
            .find({ createdAt: { $gte: windowStart } })
            .select('createdAt')
            .lean(),
        ]);

        counts[source.key] = total;

        windowDocs.forEach((doc) => {
          const day = new Date(doc.createdAt).toISOString().slice(0, 10);
          if (!dayBuckets[day]) dayBuckets[day] = {};
          dayBuckets[day][source.key] = (dayBuckets[day][source.key] || 0) + 1;
        });

        recentDocs.forEach((doc) => {
          recentLeads.push({
            type: source.label,
            name: doc.name || '—',
            contact: source.contact(doc) || '—',
            createdAt: doc.createdAt,
          });
        });
      })
    );

    const chartData = [];
    for (let i = 0; i < CHART_DAYS; i++) {
      const d = new Date(windowStart);
      d.setDate(d.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      const bucket = dayBuckets[key] || {};
      chartData.push({
        date: key,
        label: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
        contact: bucket.contact || 0,
        finance: bucket.finance || 0,
        insurance: bucket.insurance || 0,
        service: bucket.service || 0,
        onRoadPrice: bucket.onRoadPrice || 0,
      });
    }

    recentLeads.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const totalLeads = Object.values(counts).reduce((sum, n) => sum + n, 0);
    const totalVehicles = await Vehicle.countDocuments();

    return NextResponse.json({
      success: true,
      totalLeads,
      totalVehicles,
      counts,
      chartData,
      recentLeads: recentLeads.slice(0, 12),
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
