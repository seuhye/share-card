import { NextRequest, NextResponse } from "next/server";
import { getRoomFromStore, saveRoomToStore } from "@/lib/server/roomStore";
import { Room } from "@/types/room";

type RouteContext = { params: { roomId: string } };

export async function GET(_request: NextRequest, { params }: RouteContext) {
  const room = await getRoomFromStore(params.roomId);
  if (!room) {
    return NextResponse.json({ error: "Room not found" }, { status: 404 });
  }
  return NextResponse.json(room);
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  const existing = await getRoomFromStore(params.roomId);
  if (!existing) {
    return NextResponse.json({ error: "Room not found" }, { status: 404 });
  }

  let body: Partial<Pick<Room, "name" | "usedQuestionIds">>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const updated: Room = {
    ...existing,
    ...(typeof body.name === "string" ? { name: body.name.trim() || existing.name } : {}),
    ...(Array.isArray(body.usedQuestionIds)
      ? { usedQuestionIds: body.usedQuestionIds.filter((id) => typeof id === "string") }
      : {}),
  };

  await saveRoomToStore(updated);
  return NextResponse.json(updated);
}
