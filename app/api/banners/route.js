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

    return NextResponse.json({ success: true, data: banners });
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
