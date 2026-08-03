import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../lib/config/db';
import Subscriber from '../../../lib/models/subscriber';
import { isAuthenticated } from '../../../lib/auth';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// GET - admin only: paginated list + total count, most recent first.
export async function GET(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = 100;

    const [count, data] = await Promise.all([
      Subscriber.countDocuments(),
      Subscriber.find()
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
    ]);

    return NextResponse.json({ success: true, count, page, data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - admin only: add a single email to the list manually.
export async function POST(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { email } = await req.json();
    const cleaned = email?.trim().toLowerCase();

    if (!cleaned || !EMAIL_RE.test(cleaned)) {
      return NextResponse.json({ error: 'Enter a valid email address' }, { status: 400 });
    }

    const existing = await Subscriber.findOne({ email: cleaned });
    if (existing) {
      return NextResponse.json({ error: 'That email is already in the list' }, { status: 409 });
    }

    const subscriber = await Subscriber.create({ email: cleaned, source: 'manual' });
    return NextResponse.json({ success: true, data: subscriber }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
