import { NextResponse, type NextRequest } from 'next/server';
import { getAuth, isAuthConfigured, type NeonAuth } from '@/lib/auth/server';

const PUBLIC_ROUTES = ['/', '/portfolio', '/blog', '/ai-integrations'];
const LOGIN_PATH = '/auth/sign-in';

let middleware: ReturnType<NeonAuth['middleware']> | null = null;

function isPublicPath(pathname: string): boolean {
  if (pathname === '/auth' || pathname.startsWith('/auth/')) return true;
  return PUBLIC_ROUTES.some((route) =>
    route === '/' ? pathname === '/' : pathname === route || pathname.startsWith(`${route}/`),
  );
}

export default function proxy(request: NextRequest) {
  if (!isAuthConfigured()) {
    return isPublicPath(request.nextUrl.pathname)
      ? NextResponse.next()
      : NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  middleware ??= getAuth().middleware({
    loginUrl: LOGIN_PATH,
    publicRoutes: PUBLIC_ROUTES,
  });
  return middleware(request);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
