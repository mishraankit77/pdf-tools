import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// All auth is now handled client-side with localStorage
// Server just allows all requests through
export async function proxy(request: NextRequest) {
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)"],
}
