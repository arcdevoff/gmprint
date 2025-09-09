import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export function middleware(request) {
  if (
    request.nextUrl.pathname.startsWith('/user') ||
    request.nextUrl.pathname.startsWith('/cart')
  ) {
    if (!cookies().get('refreshToken')?.value) {
      return NextResponse.rewrite(new URL('/', request.url));
    }
  }

  if (request.nextUrl.pathname.startsWith('/auth')) {
    if (cookies().get('refreshToken')?.value) {
      return NextResponse.rewrite(new URL('/', request.url));
    }
  }
}
