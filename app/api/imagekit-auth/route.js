import { NextResponse } from 'next/server';
import { getImageKit } from '../../../lib/config/imagekit';
import { isAuthenticated } from '../../../lib/auth';

// Issues short-lived upload credentials for the ImageKit client SDK.
// Admin-only: anyone holding these params can upload to our ImageKit account.
export async function GET(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const authParams = getImageKit().getAuthenticationParameters();
    return NextResponse.json(authParams);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
