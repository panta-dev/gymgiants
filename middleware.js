import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Proteção da rota de diretoria (/dashboard)
  if (pathname.startsWith('/dashboard')) {
    const adminToken = request.cookies.get('gymgiants_admin_token')?.value;
    if (!adminToken) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
  }

  // Proteção da rota de parceiro (/partners/dashboard)
  if (pathname.startsWith('/partners/dashboard')) {
    const partnerToken = request.cookies.get('gymgiants_partner_token')?.value;
    if (!partnerToken) {
      return NextResponse.redirect(new URL('/partners', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/partners/dashboard/:path*'],
};
