import { NextResponse } from 'next/server';
import { SESSION_COOKIE, verifySessionToken } from './lib/auth';

export async function middleware(req) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const isValid = await verifySessionToken(token);
  const isLoginPage = req.nextUrl.pathname === '/login';

  if (!isValid && !isLoginPage) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  if (isValid && isLoginPage) {
    return NextResponse.redirect(new URL('/admin/dashboard', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
};
