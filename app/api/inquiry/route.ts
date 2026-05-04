import { NextResponse } from 'next/server';
import { inquirySchema } from '@/lib/schema';

export async function POST(request: Request) {
    const body = await request.json().catch(() => null);

    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
        return NextResponse.json(
            { ok: false, error: parsed.error.flatten() },
            { status: 400 }
        );
    }

    const formData = parsed.data;

    const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        company: (formData.company ?? '').trim(),
        interest: (formData.interest ?? 'General inquiry').trim(),
        message: (formData.message ?? '').trim(),
        receivedAt: new Date().toISOString()
    };

    console.log('New sales deck inquiry', payload);

    return NextResponse.json({
        ok: true,
        nextStep: 'Thank you. A commercial specialist can follow up with a tailored deck and availability check.',
        received: payload
    });
}
