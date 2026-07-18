import { NextResponse } from 'next/server';
import { SESSION_COOKIE, verifySession } from './lib/auth';

// 'leads' role accounts only ever see these pages — everything else under
// /admin (Dashboard, Banners, Vehicles, Blogs, Popup, Users) is admin-only.
const LEADS_HOME = '/admin/on-road-price';
const LEADS_ALLOWED_PREFIXES = [
  '/admin/on-road-price',
  '/admin/service',
  '/admin/insurance',
  '/admin/finance',
  '/admin/contact',
];

export async function middleware(req) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySession(token);
  const isLoginPage = req.nextUrl.pathname === '/login';

  if (!session && !isLoginPage) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (session && isLoginPage) {
    return NextResponse.redirect(
      new URL(session.role === 'leads' ? LEADS_HOME : '/admin/dashboard', req.url)
    );
  }

  if (session && session.role === 'leads' && req.nextUrl.pathname.startsWith('/admin')) {
    const allowed = LEADS_ALLOWED_PREFIXES.some((p) => req.nextUrl.pathname.startsWith(p));
    if (!allowed) {
      return NextResponse.redirect(new URL(LEADS_HOME, req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
};
