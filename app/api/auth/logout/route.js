import { NextResponse } from 'next/server';

export async function POST(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'admin';
  const cookieName = type === 'partner' ? 'gymgiants_partner_token' : 'gymgiants_admin_token';

  const response = NextResponse.json({ success: true });
  response.cookies.delete(cookieName);
  return response;
}
