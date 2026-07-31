import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/mongodb';
import Contact from '../../../models/Contact';

export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const { name, email, car, message } = body;

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      );
    }

    const contact = await Contact.create({
      name,
      email,
      car: car || '',
      message,
    });

    return NextResponse.json(
      {
        success: true,
        contact: {
          id: contact._id.toString(),
          name: contact.name,
          email: contact.email,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to submit contact form' },
      { status: 500 }
    );
  }
}
