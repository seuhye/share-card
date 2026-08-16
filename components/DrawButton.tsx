"use client";

import { Locale } from "@/types/question";

type Props = {
  onDraw: () => void;
  locale: Locale;
  disabled?: boolean;
};

export default function DrawButton({ onDraw, locale, disabled }: Props) {
  return (
    <button
      type="button"
      onClick={onDraw}
      disabled={disabled}
      aria-label={locale === "ja" ? "カードを引く" : "카드 뽑기"}
      className="w-full rounded-2xl bg-stone-800 px-6 py-4 text-base font-medium text-white shadow-sm transition active:scale-[0.98] disabled:opacity-40"
    >
      {locale === "ja" ? "カードを引く" : "카드 뽑기"}
    </button>
  );
}
