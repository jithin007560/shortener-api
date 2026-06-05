import { NextRequest, NextResponse } from "next/server";
import { urlMap } from "../route";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");

  if (!code || !urlMap.has(code)) {
    return NextResponse.json({ error: "Code not found" }, { status: 404 });
  }

  return NextResponse.redirect(urlMap.get(code)!);
}