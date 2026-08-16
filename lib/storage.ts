import { Room } from "@/types/room";

const ROOM_PREFIX = "nagi:room:";

function isStorageAvailable(): boolean {
  try {
    if (typeof window === "undefined") return false;
    const testKey = "__nagi_test__";
    window.localStorage.setItem(testKey, "1");
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

// --- Room persistence -------------------------------------------------
// Today this is localStorage. When real-time sync is added, these two
// functions are the only place that needs to change (e.g. to fetch/POST
// against an API) — callers never touch localStorage directly.
//
// Note: there is no per-device "session" to remember anymore (no Team to
// pick), so the only thing that needs to persist is the Room itself.

export function saveRoom(room: Room): void {
  if (!isStorageAvailable()) return;
  try {
    window.localStorage.setItem(ROOM_PREFIX + room.id, JSON.stringify(room));
  } catch {
    // Storage full or unavailable — fail silently, app still works in-memory.
  }
}

export function loadRoom(roomId: string): Room | null {
  if (!isStorageAvailable()) return null;
  try {
    const raw = window.localStorage.getItem(ROOM_PREFIX + roomId);
    return raw ? (JSON.parse(raw) as Room) : null;
  } catch {
    return null;
  }
}
