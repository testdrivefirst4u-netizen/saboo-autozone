import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../../lib/config/db';
import Subscriber from '../../../../lib/models/subscriber';
import { isAuthenticated } from '../../../../lib/auth';

// DELETE - admin only: remove a single subscriber email.
export async function DELETE(req, { params }) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { id } = await params;
    await Subscriber.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
