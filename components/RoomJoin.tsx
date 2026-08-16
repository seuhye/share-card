"use client";

import { useState } from "react";
import { Locale } from "@/types/question";

type Props = {
  locale: Locale;
  onJoin: (roomId: string) => void;
  onCancel: () => void;
};

export default function RoomJoin({ locale, onJoin, onCancel }: Props) {
  const [code, setCode] = useState("");

  return (
    <div className="mx-auto w-full max-w-sm px-6 py-10">
      <button
        type="button"
        onClick={onCancel}
        className="mb-6 text-sm text-stone-400"
        aria-label={locale === "ja" ? "戻る" : "뒤로"}
      >
        {locale === "ja" ? "← 戻る" : "← 뒤로"}
      </button>

      <label className="mb-1 block text-sm text-stone-500" htmlFor="room-code">
        {locale === "ja" ? "集まりコード" : "모임 코드"}
      </label>
      <input
        id="room-code"
        value={code}
        onChange={(e) => setCode(e.target.value.trim())}
        placeholder="abc123"
        className="mb-8 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base text-stone-800 outline-none focus:border-stone-500"
      />

      <button
        type="button"
        onClick={() => code && onJoin(code)}
        disabled={!code}
        className="w-full rounded-2xl bg-stone-800 px-6 py-4 text-base font-medium text-white shadow-sm transition active:scale-[0.98] disabled:opacity-40"
      >
        {locale === "ja" ? "参加する" : "참여하기"}
      </button>
    </div>
  );
}
