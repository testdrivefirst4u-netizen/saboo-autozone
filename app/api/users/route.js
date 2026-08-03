import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { ConnectDB } from '../../../lib/config/db';
import User from '../../../lib/models/user';
import { getSession } from '../../../lib/auth';

const ROLES = ['admin', 'leads'];

// GET - admin only: list all staff accounts (never returns passwordHash).
export async function GET(req) {
  const session = await getSession(req);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const users = await User.find().select('-passwordHash').sort({ createdAt: 1 }).lean();
    return NextResponse.json({ success: true, data: users, currentUserId: session.id });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - admin only: create a new staff account.
export async function POST(req) {
  const session = await getSession(req);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const body = await req.json();
    const name = body.name?.trim();
    const email = body.email?.toLowerCase().trim();
    const password = body.password;
    const role = ROLES.includes(body.role) ? body.role : 'leads';

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email and password are required' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return NextResponse.json({ error: `A user with email "${email}" already exists` }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash, role });

    const { passwordHash: _omit, ...safeUser } = user.toObject();
    return NextResponse.json({ success: true, data: safeUser }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
