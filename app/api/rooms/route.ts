import { NextRequest, NextResponse } from "next/server";
import { createRoomInStore } from "@/lib/server/roomStore";
import { Locale } from "@/types/question";

export async function POST(request: NextRequest) {
  let body: { name?: string; locale?: Locale };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name : "";
  const locale = body.locale === "ko" || body.locale === "ja" ? body.locale : undefined;

  const room = await createRoomInStore({ name, locale });
  return NextResponse.json(room, { status: 201 });
}
