import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/mongodb';
import Booking from '../../../models/Booking';

export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const { userName, userEmail, carName, carBrand, bookingType, location, date, rate, assistant } = body;

    // Validation
    if (!userName || !userEmail || !carName || !date) {
      return NextResponse.json(
        { error: 'Driver name, email, car, and date are required' },
        { status: 400 }
      );
    }

    const booking = await Booking.create({
      userName,
      userEmail,
      carName,
      carBrand: carBrand || '',
      bookingType: bookingType || 'rent',
      location: location || '',
      assistant: assistant || '',
      date,
      rate: rate || '',
      status: 'confirmed',
    });

    return NextResponse.json(
      {
        success: true,
        booking: {
          id: booking._id.toString(),
          carName: booking.carName,
          bookingType: booking.bookingType,
          date: booking.date,
          status: booking.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create booking' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    await dbConnect();
    
    // Extract email from query params
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    
    // If email provided, fetch only their bookings. Otherwise fetch all (for admin if needed)
    const filter = email ? { userEmail: email.toLowerCase() } : {};
    
    const bookings = await Booking.find(filter).sort({ createdAt: -1 }).limit(50);
    return NextResponse.json({ success: true, bookings });
  } catch (error) {
    console.error('Fetch bookings error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Booking ID required' }, { status: 400 });
    }

    const deleted = await Booking.findByIdAndDelete(id);
    return NextResponse.json({ success: true, deletedId: id });
  } catch (error) {
    console.error('Delete booking error:', error);
    return NextResponse.json(
      { error: 'Failed to cancel booking' },
      { status: 500 }
    );
  }
}

