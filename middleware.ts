import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';

// Protected admin routes
const PROTECTED_ROUTES = [
  '/auth1976',
  '/auth1976-dashboard',
  '/api/auth1976-api',
  '/api/seed',
];

// Public routes that don't need protection
const PUBLIC_ROUTES = [
  '/api/auth1976-api/login',
  '/api/products',
  '/api/contact',
  '/api/newsletter',
  '/api/offers',
  '/api/reviews',
  '/api/social-settings',
  '/auth1976-dashboard/login',
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if it's a protected route
  const isProtected = PROTECTED_ROUTES.some(route => 
    pathname.startsWith(route)
  );
  
  // Check if it's explicitly public
  const isPublic = PUBLIC_ROUTES.some(route => 
    pathname.startsWith(route)
  );
  
  // If not protected or explicitly public, allow
  if (!isProtected || isPublic) {
    return NextResponse.next();
  }
  
  // Check for admin session cookie
  const token = request.cookies.get('admin_session')?.value;
  
  if (!token) {
    // For API routes, return 401
    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        { error: 'Unauthorized. Please login.' },
        { status: 401 }
      );
    }
    
    // For admin pages, redirect to login
    if (pathname.startsWith('/auth1976') || pathname.startsWith('/auth1976-dashboard')) {
      return NextResponse.redirect(new URL('/auth1976-dashboard/login', request.url));
    }
    
    return NextResponse.next();
  }
  
  // Verify the session token
  const session = await verifyAdminSession(token);
  
  if (!session) {
    // Clear invalid cookie
    const response = pathname.startsWith('/api/')
      ? NextResponse.json({ error: 'Session expired. Please login again.' }, { status: 401 })
      : NextResponse.redirect(new URL('/auth1976-dashboard/login', request.url));
    
    response.cookies.delete('admin_session');
    return response;
  }
  
  // Session valid, add user info to headers for API routes
  if (pathname.startsWith('/api/')) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-admin-email', session.email);
    
    return NextResponse.next({
      request: { headers: requestHeaders }
    });
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/auth1976/:path*',
    '/auth1976-dashboard/:path*',
    '/api/auth1976-api/:path*',
    '/api/seed',
  ],
};
