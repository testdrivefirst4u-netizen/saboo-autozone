import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { ConnectDB } from '../../../lib/config/db';
import Banner from '../../../lib/models/banner';
import { isAuthenticated } from '../../../lib/auth';

// GET - public: list published banners, sorted for the carousel.
// ?all=true (admin only) includes drafts, for the admin list page.
export async function GET(req) {
  try {
    await ConnectDB();

    const { searchParams } = new URL(req.url);
    const wantsAll = searchParams.get('all') === 'true';
    const includeUnpublished = wantsAll && (await isAuthenticated(req));

    const filter = includeUnpublished ? {} : { isPublished: true };
    const banners = await Banner.find(filter).sort({ order: 1, createdAt: 1 }).lean();

    const res = NextResponse.json({ success: true, data: banners });
    // The public (unauthenticated) list is identical for every visitor —
    // CDN-cache it so repeat requests hit Vercel's edge instead of
    // invoking the function every time. Never cache the admin ?all=true
    // response, which includes drafts.
    if (!includeUnpublished) {
      res.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    }
    return res;
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - admin only: create a new banner.
export async function POST(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const body = await req.json();

    if (!body.desktopImage) {
      return NextResponse.json({ error: 'Desktop image is required' }, { status: 400 });
    }

    const banner = await Banner.create(body);
    revalidatePath('/');
    return NextResponse.json({ success: true, data: banner }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
