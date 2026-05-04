import { NextResponse } from 'next/server';
import { propertyData } from '@/lib/property-data';

export function GET() {
    return NextResponse.json(propertyData);
}
