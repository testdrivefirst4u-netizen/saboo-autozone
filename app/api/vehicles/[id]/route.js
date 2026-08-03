import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { ConnectDB } from '../../../../lib/config/db';
import Vehicle from '../../../../lib/models/vehicle';
import { isAuthenticated } from '../../../../lib/auth';

function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// GET - admin only: fetch one vehicle by its Mongo _id (used to prefill the edit form).
export async function GET(req, { params }) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { id } = await params;
    const vehicle = await Vehicle.findById(id).lean();

    if (!vehicle) {
      return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: vehicle });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT - admin only: update a vehicle.
export async function PUT(req, { params }) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { id } = await params;
    const body = await req.json();

    if (body.slug) {
      const slug = slugify(body.slug);
      const existing = await Vehicle.findOne({ slug, _id: { $ne: id } }).lean();
      if (existing) {
        return NextResponse.json(
          { error: `A vehicle with the slug "${slug}" already exists` },
          { status: 409 }
        );
      }
      body.slug = slug;
    }

    const vehicle = await Vehicle.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!vehicle) {
      return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 });
    }

    revalidatePath('/vehicles');
    revalidatePath(`/${vehicle.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ success: true, data: vehicle });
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
    const vehicle = await Vehicle.findByIdAndDelete(id);

    if (!vehicle) {
      return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 });
    }

    revalidatePath('/vehicles');
    revalidatePath(`/${vehicle.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
