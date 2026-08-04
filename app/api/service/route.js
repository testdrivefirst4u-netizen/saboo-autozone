import { NextResponse, after } from 'next/server';
import { ConnectDB } from '../../../lib/config/db';
import Service from '../../../lib/models/service';
import { isAuthenticated } from '../../../lib/auth';
import { sendLeadNotification } from '../../../lib/sendLeadEmail';

// CREATE SERVICE ENTRY
export async function POST(req) {
  try {
    await ConnectDB();
    const { name, email, number, vehicle, outlet, pick_up } = await req.json();

    if (!name || !email || !number || !vehicle || !outlet || !pick_up) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    const newEntry = await Service.create({
      name,
      email,
      number,
      vehicle,
      outlet,
      pick_up,
    });

    // The lead is already saved above — deferring the notification email
    // so the SMTP round-trip doesn't add to the customer's wait time.
    after(() =>
      sendLeadNotification({
        leadType: 'Service Booking',
        fields: {
          Name: name,
          Email: email,
          Phone: number,
          Vehicle: vehicle,
          Outlet: outlet,
          'Pick Up': pick_up,
        },
      })
    );

    return NextResponse.json(
      { success: true, data: newEntry },
      { status: 201 }
    );
  } catch (error) {
    console.error('API Error:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// GET ALL SERVICE ENTRIES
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

    const services = await Service.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return NextResponse.json({ success: true, data: services }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
