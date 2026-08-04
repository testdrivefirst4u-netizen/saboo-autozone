import { NextResponse, after } from 'next/server';
import { ConnectDB } from '../../../lib/config/db';
import Insurance from '../../../lib/models/Insurance';
import { isAuthenticated } from '../../../lib/auth';
import { sendLeadNotification } from '../../../lib/sendLeadEmail';

export async function POST(req) {
  try {
    await ConnectDB();

    const {
      model,
      Registration_Number,
      Registration_Year,
      Policy_Number,
      Insurance_Company,
      Insurance_Expiry_Date,
      name,
      email,
      phone,
      Claim,
    } = await req.json();

    // Validate required fields
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    const newEntry = await Insurance.create({
      model,
      Registration_Number,
      Registration_Year,
      Policy_Number,
      Insurance_Company,
      Insurance_Expiry_Date: new Date(Insurance_Expiry_Date), // ensure Date type
      name,
      email,
      phone: Number(phone), // ensure number type
      Claim,
    });

    // The lead is already saved above — deferring the notification email
    // so the SMTP round-trip doesn't add to the customer's wait time.
    after(() =>
      sendLeadNotification({
        leadType: 'Insurance',
        fields: {
          Name: name,
          Email: email,
          Phone: phone,
          Model: model,
          'Registration No.': Registration_Number,
          'Insurance Company': Insurance_Company,
          Claim,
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


// GET: Retrieve all Insurance entries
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

    const entries = await Insurance.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return NextResponse.json(
      { success: true, data: entries },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}