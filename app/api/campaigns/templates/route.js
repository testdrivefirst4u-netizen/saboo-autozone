import { NextResponse } from 'next/server';
import { ConnectDB } from '../../../../lib/config/db';
import EmailTemplate from '../../../../lib/models/emailTemplate';
import { isAuthenticated } from '../../../../lib/auth';
import { DEFAULT_EMAIL_TEMPLATES } from '../../../../lib/defaultEmailTemplates';

// GET - admin only: list templates. Backfills any starter templates from
// DEFAULT_EMAIL_TEMPLATES that aren't in the DB yet (matched by name) —
// not just on first-ever use, so adding a new starter template to the code
// later still reaches existing installs instead of silently never appearing.
export async function GET(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();

    const existingDefaults = await EmailTemplate.find({ isDefault: true }, 'name').lean();
    const existingNames = new Set(existingDefaults.map((t) => t.name));
    const missing = DEFAULT_EMAIL_TEMPLATES.filter((t) => !existingNames.has(t.name));
    if (missing.length > 0) {
      await EmailTemplate.insertMany(missing.map((t) => ({ ...t, isDefault: true })));
    }

    const templates = await EmailTemplate.find().sort({ isDefault: -1, createdAt: 1 }).lean();
    return NextResponse.json({ success: true, data: templates });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - admin only: save the current compose form as a new reusable
// template (used by the "Save as Template" action on the Campaigns page).
export async function POST(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ConnectDB();
    const { name, subject, message, isHtml } = await req.json();

    if (!name?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: 'Name, subject and message are required' },
        { status: 400 }
      );
    }

    const template = await EmailTemplate.create({
      name: name.trim(),
      subject: subject.trim(),
      message: isHtml ? message : message.trim(),
      isHtml: !!isHtml,
      isDefault: false,
    });

    return NextResponse.json({ success: true, data: template }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
