"use client";

import { Locale } from "@/types/question";

type Props = {
  onRedraw: () => void; // 다시 뽑기: don't mark current question as used
  onNext: () => void; // 다음 카드: mark current question as used, then draw
  locale: Locale;
  disabled?: boolean;
};

export default function QuestionActions({ onRedraw, onNext, locale, disabled }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={onRedraw}
        disabled={disabled}
        className="rounded-2xl border border-stone-300 bg-white px-4 py-4 text-sm font-medium text-stone-600 transition active:scale-[0.98] disabled:opacity-40"
      >
        {locale === "ja" ? "引き直す" : "다시 뽑기"}
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        className="rounded-2xl bg-stone-800 px-4 py-4 text-sm font-medium text-white transition active:scale-[0.98] disabled:opacity-40"
      >
        {locale === "ja" ? "次のカード" : "다음 카드"}
      </button>
    </div>
  );
}
