import { Question, QuestionCategory } from "@/types/question";
import { Room } from "@/types/room";
import { questions as allQuestions } from "./questions";

export type CategoryFilter = QuestionCategory | "all";

/**
 * The single source of truth for "which questions can this Room draw
 * next". Duplicate prevention is scoped to the Room (room.usedQuestionIds)
 * — there is no sub-group below Room. Everything else (UI, storage) is
 * built around this function so that swapping usedQuestionIds for a
 * server-synced value later requires no changes to callers.
 */
export function getAvailableQuestions(
  room: Pick<Room, "usedQuestionIds">,
  category: CategoryFilter,
  pool: Question[] = allQuestions
): Question[] {
  const byCategory =
    category === "all" ? pool : pool.filter((q) => q.category === category);
  return byCategory.filter((q) => !room.usedQuestionIds.includes(q.id));
}

export type DrawResult =
  | { status: "ok"; question: Question }
  | { status: "exhausted" }; // this Room has used every question in this category

export function drawQuestion(
  room: Pick<Room, "usedQuestionIds">,
  category: CategoryFilter,
  pool: Question[] = allQuestions
): DrawResult {
  const available = getAvailableQuestions(room, category, pool);
  if (available.length === 0) return { status: "exhausted" };
  const index = Math.floor(Math.random() * available.length);
  return { status: "ok", question: available[index] };
}

export function findQuestionById(
  id: string,
  pool: Question[] = allQuestions
): Question | undefined {
  return pool.find((q) => q.id === id);
}

export { allQuestions };
