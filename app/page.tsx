"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import RoomCreator from "@/components/RoomCreator";
import RoomJoin from "@/components/RoomJoin";
import { createRoom } from "@/lib/storage";
import { Locale } from "@/types/question";

type View = "home" | "create" | "join";

const locale: Locale = "ja"; // default locale per spec §26; swap to "ko" as needed

export default function HomePage() {
  const [view, setView] = useState<View>("home");
  const [creating, setCreating] = useState(false);
  const router = useRouter();

  async function handleCreate(params: { name: string }) {
    if (creating) return;
    setCreating(true);
    try {
      const room = await createRoom({ name: params.name, locale });
      router.push(`/room/${room.id}`);
    } catch {
      setCreating(false);
    }
  }

  function handleJoin(roomId: string) {
    router.push(`/room/${roomId}`);
  }

  if (view === "create") {
    return (
      <RoomCreator
        locale={locale}
        onCreate={handleCreate}
        onCancel={() => setView("home")}
        disabled={creating}
      />
    );
  }

  if (view === "join") {
    return <RoomJoin locale={locale} onJoin={handleJoin} onCancel={() => setView("home")} />;
  }

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6 py-10">
      <div className="mx-auto w-full max-w-sm text-center">
        <h1 className="mb-2 font-serif text-3xl text-stone-800">
          {locale === "ja" ? "今日の分かち合い" : "오늘의 나눔"}
        </h1>
        <p className="mb-10 text-stone-500">
          {locale === "ja" ? "一緒に話してみましょうか？" : "함께 이야기해 볼까요?"}
        </p>
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setView("create")}
            className="w-full rounded-2xl bg-stone-800 px-6 py-4 text-base font-medium text-white shadow-sm transition active:scale-[0.98]"
          >
            {locale === "ja" ? "新しい集まりを作る" : "새로운 모임 만들기"}
          </button>
          <button
            type="button"
            onClick={() => setView("join")}
            className="w-full rounded-2xl border border-stone-300 bg-white px-6 py-4 text-base font-medium text-stone-700 transition active:scale-[0.98]"
          >
            {locale === "ja" ? "集まりに参加する" : "모임 참여하기"}
          </button>
        </div>
      </div>
    </div>
  );
}
