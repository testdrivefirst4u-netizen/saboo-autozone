import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { ConnectDB } from '../../../../lib/config/db';
import User from '../../../../lib/models/user';
import { getSession } from '../../../../lib/auth';

const ROLES = ['admin', 'leads'];

// PUT - admin only: update a staff account's name/role, and optionally reset their password.
export async function PUT(req, { params }) {
  const session = await getSession(req);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { id } = await params;
    const body = await req.json();

    if (id === session.id && body.role && body.role !== 'admin') {
      return NextResponse.json({ error: "You can't remove your own admin access" }, { status: 400 });
    }

    const update = {};
    if (body.name?.trim()) update.name = body.name.trim();
    if (ROLES.includes(body.role)) update.role = body.role;
    if (body.password) {
      if (body.password.length < 6) {
        return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
      }
      update.passwordHash = await bcrypt.hash(body.password, 10);
    }

    const user = await User.findByIdAndUpdate(id, update, { new: true }).select('-passwordHash');

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: user });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE - admin only.
export async function DELETE(req, { params }) {
  const session = await getSession(req);
  if (!session || session.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;

    if (id === session.id) {
      return NextResponse.json({ error: "You can't remove your own account" }, { status: 400 });
    }

    await ConnectDB();
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
