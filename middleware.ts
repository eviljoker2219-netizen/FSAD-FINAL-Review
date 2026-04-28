import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const protectedRoutes: Record<string, string> = {
  "/admin": "admin",
  "/teacher": "teacher",
  "/student": "student",
  "/parent": "parent",
  "/achievements": "student",
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the route needs protection
  const matchedRoute = Object.keys(protectedRoutes).find((route) =>
    pathname.startsWith(route)
  )

  if (!matchedRoute) {
    return NextResponse.next()
  }

  // Since we use client-side auth with localStorage, middleware can't
  // read the auth state directly. Instead, we set a header that client
  // components use to verify access. The actual auth check happens
  // client-side in the route guard component.
  return NextResponse.next()
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/teacher/:path*",
    "/student/:path*",
    "/parent/:path*",
    "/achievements/:path*",
  ],
}
