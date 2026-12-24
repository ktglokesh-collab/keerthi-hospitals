import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim();
    const phone = String(body?.phone ?? '').replace(/[^\d+]/g, '');
    const department = String(body?.department ?? 'General Enquiry').trim();
    const preferredWindow = String(body?.preferredWindow ?? 'Anytime').trim();
    const mode = body?.mode === 'contact' ? 'contact' : 'appointment';

    if (name.length < 2) {
      return NextResponse.json(
        { error: 'Please provide a valid name (minimum 2 characters).' },
        { status: 400 }
      );
    }

    if (phone.length < 10) {
      return NextResponse.json(
        { error: 'Please provide a valid 10-digit phone number.' },
        { status: 400 }
      );
    }

    const prefix = mode === 'appointment' ? 'KH-APT' : 'KH-ENQ';
    const suffix = Math.floor(100000 + Math.random() * 900000);

    return NextResponse.json(
      {
        referenceId: `${prefix}-${suffix}`,
        name,
        phone,
        department,
        preferredWindow,
        submittedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid enquiry payload.' },
      { status: 400 }
    );
  }
}
