"use client";

import { useState } from "react";
import { Locale } from "@/types/question";

type Props = {
  locale: Locale;
  onCreate: (params: { name: string }) => void;
  onCancel: () => void;
  disabled?: boolean;
};

// Room creation only asks for a name. There is no Team concept anywhere in
// the app — everyone who joins this Room shares one question session.
export default function RoomCreator({ locale, onCreate, onCancel, disabled }: Props) {
  const [name, setName] = useState("");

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

      <h1 className="mb-6 font-serif text-xl text-stone-800">
        {locale === "ja" ? "集まりを作る" : "모임 만들기"}
      </h1>

      <label className="mb-1 block text-sm text-stone-500" htmlFor="room-name">
        {locale === "ja" ? "集まりの名前" : "모임 이름"}
      </label>
      <input
        id="room-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={locale === "ja" ? "青年部グループ" : "청년부 소그룹"}
        className="mb-8 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base text-stone-800 outline-none focus:border-stone-500"
      />

      <button
        type="button"
        onClick={() => onCreate({ name })}
        disabled={disabled}
        className="w-full rounded-2xl bg-stone-800 px-6 py-4 text-base font-medium text-white shadow-sm transition active:scale-[0.98] disabled:opacity-40"
      >
        {locale === "ja" ? "集まりを作る" : "모임 만들기"}
      </button>
    </div>
  );
}
