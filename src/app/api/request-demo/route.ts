import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const endpoint = process.env.PAKHIMS_DEMO_API_URL;
  if (!endpoint) {
    return NextResponse.json(
      { error: "Demo submissions are disabled in this public portfolio copy." },
      { status: 503 }
    );
  }
  try {
    const body: unknown = await req.json();
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      return NextResponse.json({ error: "Could not submit the demo request." }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Could not submit the demo request." }, { status: 502 });
  }
}
