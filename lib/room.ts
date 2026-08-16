import { Room } from "@/types/room";
import { Locale } from "@/types/question";

function randomId(length = 6): string {
  const chars = "abcdefghijkmnopqrstuvwxyz23456789"; // no confusing chars
  let out = "";
  for (let i = 0; i < length; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function createRoom(params: { name: string; locale?: Locale }): Room {
  const locale = params.locale ?? "ko";
  return {
    id: randomId(),
    name: params.name.trim() || (locale === "ja" ? "青年部グループ" : "청년부 소그룹"),
    usedQuestionIds: [],
    createdAt: new Date().toISOString(),
    defaultLocale: locale,
  };
}

export function markQuestionUsed(room: Room, questionId: string): Room {
  if (room.usedQuestionIds.includes(questionId)) return room;
  return { ...room, usedQuestionIds: [...room.usedQuestionIds, questionId] };
}

export function clearUsedQuestions(room: Room): Room {
  return { ...room, usedQuestionIds: [] };
}

export function getRoomShareUrl(roomId: string): string {
  if (typeof window === "undefined") return `/room/${roomId}`;
  return `${window.location.origin}/room/${roomId}`;
}
