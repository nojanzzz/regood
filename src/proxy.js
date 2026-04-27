import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SECRET_KEY = new TextEncoder().encode(
  process.env.AUTH_SECRET || "regoods-fallback-secret-key-2026"
);

const protectedRoutes = ["/sell", "/profile"];
const authRoutes = ["/login", "/register"];

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get("regoods_session")?.value;

  let user = null;

  // Verify session
  if (sessionCookie) {
    try {
      const { payload } = await jwtVerify(sessionCookie, SECRET_KEY);
      user = payload;
    } catch {
      // Invalid token — treat as unauthenticated
    }
  }

  // Redirect unauthenticated users away from protected routes
  if (protectedRoutes.some((route) => pathname.startsWith(route)) && !user) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users away from auth pages
  if (authRoutes.some((route) => pathname.startsWith(route)) && user) {
    return NextResponse.redirect(new URL("/marketplace", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/sell/:path*", "/profile/:path*", "/login", "/register"],
};
