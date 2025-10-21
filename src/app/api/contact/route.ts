import { NextResponse } from "next/server";

const CONTACT_WEBHOOK_URL = process.env.CONTACT_WEBHOOK_URL;

type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

function validate(payload: Partial<ContactPayload>) {
  const errors: string[] = [];

  if (!payload.name || String(payload.name).trim().length < 2) {
    errors.push("Please provide a name.");
  }

  const emailRegex = /^(?:[A-Z0-9._%+-]+)@(?:[A-Z0-9.-]+\.[A-Z]{2,})$/i;
  if (!payload.email || !emailRegex.test(String(payload.email))) {
    errors.push("Please provide a valid email address.");
  }

  if (!payload.message || String(payload.message).trim().length < 12) {
    errors.push("Please share a bit more detail in your message.");
  }

  return errors;
}

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => ({}))) as Partial<ContactPayload>;
  const errors = validate(payload);

  if (errors.length > 0) {
    return NextResponse.json({ ok: false, error: errors.join(" ") }, { status: 400 });
  }

  if (!CONTACT_WEBHOOK_URL) {
    return NextResponse.json(
      {
        ok: false,
        error: "Contact backend is not configured yet. Please use the social channels instead.",
      },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        message: payload.message,
        source: "anirach.com",
      }),
    });

    if (!response.ok) {
      throw new Error(`Webhook responded with ${response.status}`);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact submission failed", error);
    return NextResponse.json(
      { ok: false, error: "Unable to forward your message right now. Please try again later." },
      { status: 502 },
    );
  }
}
