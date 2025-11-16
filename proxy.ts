import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import * as jose from "jose";

const jwtValue =
  "eyJ0eXAiOiJKV1QiLCJhbGciOiJFUzI1NiIsImtpZCI6IjYwOGUyNThhNWJlOTBiN2I5M2MwZTI1ZmE3MDJmODA5In0.eyJleHAiOjE3NjM4OTI3OTQsIm5hbWUiOiJUb21hcyBKYW5zc29uIn0.ioiQP78zl4ROOCWtvCoYbN59w2FwfFxDrwoOqXeD4pc8shaT8FDCFnaDTTKwzxNgEh8UED_SpweJEk6FT5-82w";

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
  const jwtJson = jose.decodeJwt(jwtValue);
  const exp = jwtJson.exp ? jwtJson.exp * 1000 - 120000 : 0; // Convert to milliseconds - 2 minutes
  const dateObj = new Date(exp);

  const res = NextResponse.next();
  res.cookies.set("jwt", jwtValue, {
    httpOnly: true,
    expires: dateObj,
  });

  console.log("Set JWT cookie with expiration:", dateObj.toISOString());

  return res;
}

export const config = {
  matcher: [
    // Exclude API routes, static files, image optimizations, and .png files
    "/((?!api|_next/static|_next/image|.*\\.png$).*)",
  ],
};
