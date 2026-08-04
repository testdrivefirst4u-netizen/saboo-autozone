import { NextResponse, after } from 'next/server';
import Finance from '../../../lib/models/finance';
import { ConnectDB } from '../../../lib/config/db';
import { isAuthenticated } from '../../../lib/auth';
import { sendLeadNotification } from '../../../lib/sendLeadEmail';

// GET all finance entries
export async function GET(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    await ConnectDB();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 30;
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    const filter = {};
    if (startDate && endDate) {
      filter.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate + 'T23:59:59.999Z'),
      };
    }

    const finance = await Finance.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return NextResponse.json({ success: true, data: finance });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST new finance entry
export async function POST(req) {
  try {
    await ConnectDB();
    const {
      name,
      email,
      number,
      outlet,
      message,
      model,
      time,
      amount,
      duration,
    } = await req.json();

    if (
      !name ||
      !email ||
      !number ||
      !outlet ||
      !message ||
      !model ||
      !time ||
      !amount ||
      !duration
    ) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    const newFinance = await Finance.create({
      name,
      email,
      number,
      outlet,
      message,
      model,
      time,
      amount,
      duration,
    });

    // The lead is already saved above — the notification email is a
    // side-effect for the sales team, not something the customer submitting
    // the form needs to wait for. after() runs it once the response has
    // already been sent, so the SMTP round-trip doesn't add to their wait.
    after(() =>
      sendLeadNotification({
        leadType: 'Finance',
        fields: {
          Name: name,
          Email: email,
          Phone: number,
          Model: model,
          Outlet: outlet,
          Amount: amount,
          Duration: duration,
          Message: message,
        },
      })
    );

    return NextResponse.json(
      { success: true, data: newFinance },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
