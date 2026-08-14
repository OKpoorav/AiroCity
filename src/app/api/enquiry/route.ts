import { NextResponse } from "next/server";

/**
 * Receives an enquiry from /enquire.
 *
 * TODO — wire this to Airocity's own systems before launch. Right now the
 * payload is validated and logged server-side, nothing more. Add whichever of
 * these applies:
 *   - POST to the CRM that the sales team already works out of
 *   - send to info@airocity.in via a transactional provider
 *   - persist to a database and return the reference number the customer sees
 *
 * Also add spam protection (a token check or rate limit) at the same time —
 * this endpoint is public.
 */

const required = ["name", "phone", "email", "location"] as const;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "That request wasn't readable. Please try again." },
      { status: 400 },
    );
  }

  const missing = required.filter(
    (key) => typeof body[key] !== "string" || !(body[key] as string).trim(),
  );
  if (missing.length) {
    return NextResponse.json(
      { message: `Still needed: ${missing.join(", ")}.` },
      { status: 422 },
    );
  }

  console.info("[enquiry]", {
    mode: body.mode,
    name: body.name,
    email: body.email,
    phone: body.phone,
    location: body.location,
    firmName: body.firmName,
    destination: body.destination,
  });

  return NextResponse.json({ ok: true });
}
