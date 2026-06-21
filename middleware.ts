import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // middleware and firebase auth can be tricky due to session tokens.
  // For this project, we'll primarily use client-side protection (ProtectedRoute)
  // because Firebase Auth state isn't immediately available on the edge without custom session cookies.
  
  // However, we can do some basic route checks if needed.
  return NextResponse.next();
}

export const config = {
  matcher: ['/student/:path*', '/faculty/:path*', '/director/:path*'],
};
