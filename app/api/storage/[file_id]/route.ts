/**
 * Storage Proxy API
 * Proxies file requests to the platform's storage API with project authentication
 */
import { NextRequest, NextResponse } from 'next/server';

const PLATFORM_URL = process.env.VLIBE_BASE_URL || 'http://localhost:3026';
const APP_ID = process.env.VLIBE_BASE_APP_ID || process.env.NEXT_PUBLIC_VLIBE_BASE_APP_ID;
const APP_SECRET = process.env.VLIBE_BASE_APP_SECRET || 'your_app_secret_here';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ file_id: string }> }
) {
  try {
    const { file_id } = await params;

    console.log('[Storage Proxy] Request for file:', file_id);
    console.log('[Storage Proxy] Platform URL:', PLATFORM_URL);

    // Build the platform storage API URL
    const platformUrl = `${PLATFORM_URL}/api/storage/${file_id}?download=true`;

    // Forward auth cookies from the incoming request to the platform
    const cookieHeader = request.headers.get('cookie');

    // Fetch from platform with user's authentication cookies
    const response = await fetch(platformUrl, {
      headers: {
        ...(cookieHeader && { 'cookie': cookieHeader }),
      },
      credentials: 'include',
    });

    console.log('[Storage Proxy] Platform response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Storage Proxy] Error response:', errorText);
      return NextResponse.json(
        { error: 'Failed to fetch file', details: errorText },
        { status: response.status }
      );
    }

    // Get the download URL from the response
    const data = await response.json();

    if (!data.success || !data.data?.url) {
      return NextResponse.json(
        { error: 'Invalid response from storage API' },
        { status: 500 }
      );
    }

    // Redirect to the actual file URL
    return NextResponse.redirect(data.data.url);
  } catch (error) {
    console.error('Storage proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to proxy file request' },
      { status: 500 }
    );
  }
}

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
