import { NextResponse, type NextRequest } from 'next/server';
import { isRouteDisabled } from '@/config/featureFlags';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Never block admin, client portal, dashboard, auth, or static assets
  if (
    pathname.startsWith('/admin') ||
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/client') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/sliders') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Feature flag route guards
  if (isRouteDisabled(pathname)) {
    // Redirect public visits on disabled feature routes to the homepage
    const homeUrl = new URL('/', request.url);
    return NextResponse.redirect(homeUrl, 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
