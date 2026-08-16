import { Room } from "@/types/room";
import { Locale } from "@/types/question";

// Client-side persistence via API. Server stores rooms in Postgres (Neon)
// so participants on different devices share the same usedQuestionIds list.

export async function createRoom(params: { name: string; locale?: Locale }): Promise<Room> {
  const response = await fetch("/api/rooms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!response.ok) {
    throw new Error("Failed to create room");
  }
  return response.json() as Promise<Room>;
}

export async function loadRoom(roomId: string): Promise<Room | null> {
  const response = await fetch(`/api/rooms/${encodeURIComponent(roomId)}`, {
    cache: "no-store",
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error("Failed to load room");
  }
  return response.json() as Promise<Room>;
}

export async function saveRoom(room: Room): Promise<void> {
  const response = await fetch(`/api/rooms/${encodeURIComponent(room.id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: room.name,
      usedQuestionIds: room.usedQuestionIds,
    }),
  });
  if (!response.ok) {
    throw new Error("Failed to save room");
  }
}
