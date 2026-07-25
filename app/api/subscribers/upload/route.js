import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../../lib/config/db';
import Subscriber from '../../../../lib/models/subscriber';
import { isAuthenticated } from '../../../../lib/auth';
import { parseEmailsFromFile } from '../../../../lib/parseEmailFile';

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB — generous for a spreadsheet of emails

// POST - admin only: bulk-upload emails from an .xlsx/.xls/.csv file.
// Scans every cell for email-looking text (column layout agnostic), skips
// anything already in the list, and reports how many were actually added.
export async function POST(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();

    const formData = await req.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json({ error: 'File is too large (max 5MB)' }, { status: 400 });
    }
    if (!/\.(xlsx|xls|csv)$/i.test(file.name)) {
      return NextResponse.json(
        { error: 'Unsupported file type — upload an .xlsx, .xls, or .csv file' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const emails = await parseEmailsFromFile(buffer, file.name);

    if (emails.length === 0) {
      return NextResponse.json(
        { error: 'No valid email addresses found in that file' },
        { status: 400 }
      );
    }

    const existing = await Subscriber.find({ email: { $in: emails } }, 'email').lean();
    const existingSet = new Set(existing.map((d) => d.email));
    const newEmails = emails.filter((e) => !existingSet.has(e));

    if (newEmails.length > 0) {
      await Subscriber.insertMany(
        newEmails.map((email) => ({ email, source: 'upload' })),
        { ordered: false }
      );
    }

    return NextResponse.json({
      success: true,
      found: emails.length,
      added: newEmails.length,
      duplicates: emails.length - newEmails.length,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
