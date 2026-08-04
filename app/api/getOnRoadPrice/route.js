import { NextResponse, after } from 'next/server';
import { ConnectDB } from '../../../lib/config/db';
import Vehicle from '../../../lib/models/getOnRoadPrice';
import { isAuthenticated } from '../../../lib/auth';
import { sendLeadNotification } from '../../../lib/sendLeadEmail';

export async function POST(req) {
  try {
    await ConnectDB();
    const { name, email, number, vehicle, outlet, enquiry } = await req.json();
    if (!name || !number || !vehicle || !outlet) {
      return NextResponse.json(
        { error: 'Name, phone number, vehicle and outlet are required' },
        { status: 400 }
      );
    }
    const newEntry = await Vehicle.create({
      name,
      email: email || undefined,
      number,
      vehicle,
      outlet,
      enquiry: enquiry || 'Book Now',
    });

    // The lead is already saved above — deferring the notification email
    // so the SMTP round-trip doesn't add to the customer's wait time.
    after(() =>
      sendLeadNotification({
        leadType: enquiry || 'Book Now',
        fields: {
          Name: name,
          Email: email,
          Phone: number,
          Vehicle: vehicle,
          Outlet: outlet,
        },
      })
    );

    return NextResponse.json(
      { success: true, data: newEntry },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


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

    const vehicles = await Vehicle.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return NextResponse.json({ success: true, data: vehicles }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

