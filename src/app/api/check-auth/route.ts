import * as cookie from "cookie";
import { type NextRequest, NextResponse } from "next/server";
import { matches, sessionToken } from "../authenticate/session";

export async function GET(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") || "";
  const cookies = cookie.parse(cookieHeader);

  const password = process.env.PAGE_ACCESS_PASSWORD;

  if (password && cookies.authToken && matches(cookies.authToken, sessionToken(password))) {
    return NextResponse.json({ authenticated: true }, { status: 200 });
  }
  return NextResponse.json({ authenticated: false }, { status: 401 });
}
