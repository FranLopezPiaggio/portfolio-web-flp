import { getAuth } from '@/lib/auth/server';

type RouteContext = { params: Promise<{ path: string[] }> };

type AuthRoutes = ReturnType<ReturnType<typeof getAuth>['handler']>;

let routes: AuthRoutes | null = null;

function authRoutes(): AuthRoutes {
  routes ??= getAuth().handler();
  return routes;
}

export function GET(request: Request, context: RouteContext) {
  return authRoutes().GET(request, context);
}

export function POST(request: Request, context: RouteContext) {
  return authRoutes().POST(request, context);
}

export function PUT(request: Request, context: RouteContext) {
  return authRoutes().PUT(request, context);
}

export function PATCH(request: Request, context: RouteContext) {
  return authRoutes().PATCH(request, context);
}

export function DELETE(request: Request, context: RouteContext) {
  return authRoutes().DELETE(request, context);
}
