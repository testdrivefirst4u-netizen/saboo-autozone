import { NextResponse, after } from "next/server";
import { ConnectDB } from "../../../lib/config/db";
import Home from "../../../lib/models/home";
import { isAuthenticated } from "../../../lib/auth";
import { sendLeadNotification } from "../../../lib/sendLeadEmail";

// GET - Fetch Contacts (with pagination and date filtering)
export async function GET(req) {
  if (!(await isAuthenticated(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    await ConnectDB();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 30;
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const search = searchParams.get("search");

    const skip = (page - 1) * limit;

    // Build filter object
    let filter = {};
    
    // Date range filter
    if (startDate && endDate) {
      filter.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate + "T23:59:59.999Z")
      };
    }

    // Search filter
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { number: { $regex: search, $options: "i" } }
      ];
    }

    const data = await Home.find(filter)
      .sort({ createdAt: -1 }) // latest first
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Home.countDocuments(filter);
    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      success: true,
      data,
      pagination: {
        total,
        page,
        totalPages,
        limit,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST - Add New Contact
export async function POST(req) {
  try {
    await ConnectDB();
    const { name, email, number } = await req.json();

    if (!name || !email || !number) {
      return NextResponse.json(
        { error: "All required fields must be filled" },
        { status: 400 }
      );
    }

    const newEntry = await Home.create({ name, email, number });

    // The lead is already saved above — deferring the notification email
    // so the SMTP round-trip doesn't add to the customer's wait time.
    after(() =>
      sendLeadNotification({
        leadType: 'Contact',
        fields: { Name: name, Email: email, Phone: number },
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
