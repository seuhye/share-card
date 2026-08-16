"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import CategorySelector from "@/components/CategorySelector";
import QuestionCard from "@/components/QuestionCard";
import DrawButton from "@/components/DrawButton";
import QuestionActions from "@/components/QuestionActions";
import SessionProgress from "@/components/SessionProgress";
import ShareButton from "@/components/ShareButton";
import { loadRoom, saveRoom } from "@/lib/storage";
import { markQuestionUsed, clearUsedQuestions, getRoomShareUrl } from "@/lib/room";
import { drawQuestion, CategoryFilter } from "@/lib/randomQuestion";
import { Room } from "@/types/room";
import { Question } from "@/types/question";

const locale = "ja" as const;

type LoadState = "loading" | "not-found" | "error" | "ready";

// Info structure is now User -> Room -> Question. There is no Team layer:
// everyone in a Room shares one usedQuestionIds list (see lib/room.ts and
// lib/randomQuestion.ts), so joining a Room goes straight to drawing cards.
export default function RoomPage() {
  const params = useParams<{ roomId: string }>();
  const roomId = params.roomId;

  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [room, setRoom] = useState<Room | null>(null);
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [exhausted, setExhausted] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  // Load room from the server on mount so shared links work across devices.
  useEffect(() => {
    if (!roomId) return;
    let cancelled = false;

    async function load() {
      try {
        const loaded = await loadRoom(roomId);
        if (cancelled) return;
        if (!loaded) {
          setLoadState("not-found");
          return;
        }
        setRoom(loaded);
        setLoadState("ready");
      } catch {
        if (!cancelled) setLoadState("error");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [roomId]);

  function handleCategoryChange(next: CategoryFilter) {
    setCategory(next);
    setExhausted(false);
  }

  function draw(currentRoom: Room) {
    const result = drawQuestion(currentRoom, category);
    if (result.status === "exhausted") {
      setExhausted(true);
      setCurrentQuestion(null);
      return;
    }
    setExhausted(false);
    setCurrentQuestion(result.question);
    setAnimationKey((k) => k + 1);
  }

  function handleDraw() {
    if (!room) return;
    draw(room);
  }

  // "다시 뽑기": do NOT record current question as used.
  function handleRedraw() {
    if (!room) return;
    draw(room);
  }

  // "다음 카드": record current question as used, then draw a new one.
  async function handleNext() {
    if (!room || !currentQuestion) return;
    const updatedRoom = markQuestionUsed(room, currentQuestion.id);
    setRoom(updatedRoom);
    try {
      await saveRoom(updatedRoom);
      draw(updatedRoom);
    } catch {
      setLoadState("error");
    }
  }

  function handleContinueWithAll() {
    handleCategoryChange("all");
  }

  async function handleReshuffle() {
    if (!room) return;
    const clearedRoom = clearUsedQuestions(room);
    setRoom(clearedRoom);
    try {
      await saveRoom(clearedRoom);
      setExhausted(false);
      draw(clearedRoom);
    } catch {
      setLoadState("error");
    }
  }

  if (loadState === "loading") {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center">
        <p className="text-stone-400">...</p>
      </div>
    );
  }

  if (loadState === "error") {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-2 font-serif text-xl text-stone-700">
          {locale === "ja" ? "接続できませんでした" : "연결할 수 없어요"}
        </p>
        <p className="text-sm text-stone-400">
          {locale === "ja"
            ? "しばらくしてからもう一度お試しください"
            : "잠시 후 다시 시도해 주세요"}
        </p>
      </div>
    );
  }

  if (loadState === "not-found" || !room) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-2 font-serif text-xl text-stone-700">
          {locale === "ja" ? "集まりが見つかりませんでした" : "모임을 찾을 수 없어요"}
        </p>
        <p className="text-sm text-stone-400">
          {locale === "ja"
            ? "リンクをもう一度確認してください"
            : "링크를 다시 확인해 주세요"}
        </p>
      </div>
    );
  }

  const usedCount = room.usedQuestionIds.length;

  return (
    <div className="mx-auto flex min-h-[100dvh] max-w-sm flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))]">
      <header className="mb-4 flex items-center justify-between">
        <p className="text-xs text-stone-400">{room.name}</p>
      </header>

      <div className="mb-4">
        <CategorySelector value={category} onChange={handleCategoryChange} locale={locale} />
      </div>

      <div className="flex-1">
        {exhausted ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 rounded-3xl border border-stone-200 bg-white/60 px-6 py-16 text-center">
            <p className="font-serif text-lg text-stone-600">
              {locale === "ja"
                ? "このカテゴリーの質問をすべて使いました"
                : "이 카테고리의 질문을 모두 사용했어요"}
            </p>
            <div className="flex w-full flex-col gap-2">
              {category !== "all" && (
                <button
                  type="button"
                  onClick={handleContinueWithAll}
                  className="w-full rounded-2xl bg-stone-800 px-4 py-3 text-sm font-medium text-white"
                >
                  {locale === "ja" ? "全ての質問で続ける" : "전체 질문으로 계속하기"}
                </button>
              )}
              <button
                type="button"
                onClick={handleReshuffle}
                className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-600"
              >
                {locale === "ja" ? "質問をもう一度シャッフル" : "질문 다시 섞기"}
              </button>
            </div>
          </div>
        ) : (
          <QuestionCard question={currentQuestion} locale={locale} animationKey={animationKey} />
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <SessionProgress count={usedCount} locale={locale} />
        {currentQuestion ? (
          <QuestionActions onRedraw={handleRedraw} onNext={handleNext} locale={locale} />
        ) : (
          !exhausted && <DrawButton onDraw={handleDraw} locale={locale} />
        )}
        <ShareButton url={getRoomShareUrl(room.id)} roomName={room.name} locale={locale} />
      </div>
    </div>
  );
}
