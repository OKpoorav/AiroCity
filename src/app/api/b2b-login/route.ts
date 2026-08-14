import { NextResponse } from "next/server";

/**
 * Partner sign-in.
 *
 * TODO — this is deliberately NOT authenticating anyone. It validates the
 * shape of the request and then reports, honestly, that the account system
 * isn't connected. Replace the body below with a call to Airocity's existing
 * B2B account system, then issue a session cookie.
 *
 * When you do, keep these in place:
 *   - rate limit by IP and by email, so this can't be used to guess passwords
 *   - identical timing and wording for "no such account" and "wrong password",
 *     so the response can't be used to discover who has an account
 *   - never log the password, here or anywhere downstream
 */

export async function POST(request: Request) {
  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "That request wasn't readable. Please try again." },
      { status: 400 },
    );
  }

  if (typeof body.email !== "string" || typeof body.password !== "string") {
    return NextResponse.json(
      { message: "Enter both your email and password." },
      { status: 422 },
    );
  }

  return NextResponse.json(
    {
      message:
        "Partner sign-in isn't connected to the account system yet. Call +91 90845 97345 and the desk will open your files.",
    },
    { status: 501 },
  );
}
