import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../lib/config/db';
import PopupSettings from '../../../lib/models/popupSettings';
import { isAuthenticated } from '../../../lib/auth';

// GET - public: current promo popup settings (creates the default
// singleton document on first read if none exists yet).
export async function GET() {
  try {
    await ConnectDB();
    let settings = await PopupSettings.findOne().lean();
    if (!settings) {
      settings = (await PopupSettings.create({})).toObject();
    }
    const res = NextResponse.json({ success: true, data: settings });
    // Same response for every visitor, fetched on every homepage load —
    // CDN-cache it so repeat requests hit Vercel's edge instead of
    // invoking the function every time.
    res.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res;
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT - admin only: update the singleton settings document.
export async function PUT(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const body = await req.json();

    let settings = await PopupSettings.findOne();
    if (!settings) {
      settings = await PopupSettings.create(body);
    } else {
      Object.assign(settings, body);
      await settings.save();
    }

    return NextResponse.json({ success: true, data: settings });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
