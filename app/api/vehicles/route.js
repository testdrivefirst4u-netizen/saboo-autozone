import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { ConnectDB } from '../../../lib/config/db';
import Vehicle from '../../../lib/models/vehicle';
import { isAuthenticated } from '../../../lib/auth';

function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// GET - public: list published vehicles. ?all=true (admin only) includes drafts.
export async function GET(req) {
  try {
    await ConnectDB();

    const { searchParams } = new URL(req.url);
    const wantsAll = searchParams.get('all') === 'true';
    const includeUnpublished = wantsAll && (await isAuthenticated(req));

    const filter = includeUnpublished ? {} : { isPublished: true };
    const vehicles = await Vehicle.find(filter).sort({ createdAt: -1 }).lean();

    const res = NextResponse.json({ success: true, data: vehicles });
    // The public (unauthenticated) list is identical for every visitor and
    // is fetched client-side on nearly every page (Navbar, homepage popup,
    // card slider) — CDN-cache it so repeat requests across visitors hit
    // Vercel's edge instead of invoking the function every time. Never
    // cache the admin ?all=true response, which includes drafts.
    if (!includeUnpublished) {
      res.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    }
    return res;
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - admin only: create a new vehicle.
export async function POST(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const body = await req.json();

    if (!body.title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }

    let slug = body.slug ? slugify(body.slug) : slugify(body.title);
    if (!slug) {
      return NextResponse.json({ error: 'Could not derive a URL slug from the title' }, { status: 400 });
    }

    const existing = await Vehicle.findOne({ slug }).lean();
    if (existing) {
      return NextResponse.json(
        { error: `A vehicle with the slug "${slug}" already exists` },
        { status: 409 }
      );
    }

    const vehicle = await Vehicle.create({ ...body, slug });

    revalidatePath('/vehicles');
    revalidatePath(`/${slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ success: true, data: vehicle }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
