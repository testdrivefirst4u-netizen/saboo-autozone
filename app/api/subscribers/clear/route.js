import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../../lib/config/db';
import Subscriber from '../../../../lib/models/subscriber';
import { isAuthenticated } from '../../../../lib/auth';

// DELETE - admin only: wipe the entire subscriber list.
export async function DELETE(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const result = await Subscriber.deleteMany({});
    return NextResponse.json({ success: true, deletedCount: result.deletedCount });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
