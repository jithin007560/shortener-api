import { NextRequest, NextResponse } from "next/server";

export const urlMap = new Map<string, string>();

function generateCode(): string {
  return Math.random().toString(36).substring(2, 8);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { url } = body;

  if (!url || !url.startsWith("http")) {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  const code = generateCode();
  urlMap.set(code, url);

  return NextResponse.json({
    short_code: code,
    short_url: `/api/shorten/redirect?code=${code}`,
  });
}