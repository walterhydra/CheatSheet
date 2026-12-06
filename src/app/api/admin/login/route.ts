import { NextRequest, NextResponse } from "next/server";
import { handleApiError } from "@/lib/api-utils";
import {
  createSessionToken,
  getSessionCookieOptions,
  verifyAdminCredentials,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.parse(body);

    if (!process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: "Admin authentication is not configured on the server." },
        { status: 500 }
      );
    }

    const valid = verifyAdminCredentials(parsed.username, parsed.password);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const token = createSessionToken(parsed.username);
    const cookieOpts = getSessionCookieOptions();
    const response = NextResponse.json({
      authenticated: true,
      username: parsed.username,
    });

    response.cookies.set(cookieOpts.name, token, {
      httpOnly: cookieOpts.httpOnly,
      sameSite: cookieOpts.sameSite,
      secure: cookieOpts.secure,
      path: cookieOpts.path,
      maxAge: cookieOpts.maxAge,
    });

    return response;
  } catch (error) {
    return handleApiError(error, "Failed to log in.");
  }
}
