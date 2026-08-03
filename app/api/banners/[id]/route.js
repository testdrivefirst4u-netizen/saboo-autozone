import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { ConnectDB } from '../../../../lib/config/db';
import Banner from '../../../../lib/models/banner';
import { isAuthenticated } from '../../../../lib/auth';

// GET - admin only: fetch one banner by its Mongo _id (used to prefill the edit form).
export async function GET(req, { params }) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { id } = await params;
    const banner = await Banner.findById(id).lean();

    if (!banner) {
      return NextResponse.json({ error: 'Banner not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: banner });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT - admin only: update a banner.
export async function PUT(req, { params }) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { id } = await params;
    const body = await req.json();

    const banner = await Banner.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!banner) {
      return NextResponse.json({ error: 'Banner not found' }, { status: 404 });
    }

    revalidatePath('/');

    return NextResponse.json({ success: true, data: banner });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE - admin only.
export async function DELETE(req, { params }) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { id } = await params;
    const banner = await Banner.findByIdAndDelete(id);

    if (!banner) {
      return NextResponse.json({ error: 'Banner not found' }, { status: 404 });
    }

    revalidatePath('/');

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
