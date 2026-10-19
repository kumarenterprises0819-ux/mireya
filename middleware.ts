import { NextResponse, type NextRequest } from "next/server";

/**
 * Protects /admin with a username + password (HTTP Basic Auth).
 * Set ADMIN_USER and ADMIN_PASSWORD in your environment variables.
 */
export function middleware(req: NextRequest) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass) {
    return new NextResponse("Admin is disabled until ADMIN_USER and ADMIN_PASSWORD are set.", { status: 503 });
  }

  const header = req.headers.get("authorization") || "";
  const [scheme, encoded] = header.split(" ");
  if (scheme === "Basic" && encoded) {
    const [u, p] = atob(encoded).split(":");
    if (u === user && p === pass) return NextResponse.next();
  }

  return new NextResponse("Sign in required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Mireya admin", charset="UTF-8"' },
  });
}

export const config = { matcher: ["/admin/:path*"] };
