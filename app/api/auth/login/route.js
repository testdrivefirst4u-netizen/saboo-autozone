import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { createSessionToken, SESSION_COOKIE } from '../../../../lib/auth';
import { ConnectDB } from '../../../../lib/config/db';
import User from '../../../../lib/models/user';

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    let session = null;

    try {
      await ConnectDB();
      const user = await User.findOne({ email: String(email).toLowerCase().trim() }).lean();
      if (user && (await bcrypt.compare(password, user.passwordHash))) {
        session = { id: String(user._id), email: user.email, role: user.role };
      }
    } catch (dbErr) {
      console.error('login: DB lookup failed, falling back to env admin —', dbErr.message);
    }

    // Fallback: the original single env-based admin — keeps working even if
    // the DB is unreachable or scripts/seedAdmin.mjs hasn't been run yet.
    if (!session && email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      session = { id: 'env-admin', email, role: 'admin' };
    }

    if (!session) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const token = await createSessionToken(session);
    const res = NextResponse.json({ success: true, role: session.role });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 8 * 60 * 60,
    });
    return res;
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
