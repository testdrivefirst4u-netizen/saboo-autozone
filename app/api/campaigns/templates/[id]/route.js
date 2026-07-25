import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../../../lib/config/db';
import EmailTemplate from '../../../../../lib/models/emailTemplate';
import { isAuthenticated } from '../../../../../lib/auth';

// DELETE - admin only: remove a custom (admin-saved) template. Starter
// templates can be deleted too if the admin doesn't want them cluttering
// the picker — nothing here is protected.
export async function DELETE(req, { params }) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { id } = await params;
    await EmailTemplate.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
