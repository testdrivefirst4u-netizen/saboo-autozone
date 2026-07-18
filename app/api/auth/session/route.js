import { NextResponse } from 'next/server';
import { getSession } from '../../../../lib/auth';

// Who-am-i — lets client components (Sidebar, admin header) render
// role-aware UI without duplicating the token-parsing logic.
export async function GET(req) {
  const session = await getSession(req);

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return NextResponse.json({
    success: true,
    data: { id: session.id, email: session.email, role: session.role },
  });
}
