"use client";

import { Question, Locale, CATEGORY_META } from "@/types/question";

type Props = {
  question: Question | null;
  locale: Locale;
  animationKey: number; // bump this to re-trigger the draw animation
};

const CATEGORY_TINTS: Record<string, string> = {
  icebreak: "bg-[#F3EFE6]",
  self: "bg-[#EAF0E7]",
  relationship: "bg-[#EFE9E3]",
  values: "bg-[#E9EEF1]",
  faith: "bg-[#F1ECE6]",
};

export default function QuestionCard({ question, locale, animationKey }: Props) {
  if (!question) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-stone-200 bg-white/60 px-8 py-16 text-center shadow-sm">
        <p className="font-serif text-xl text-stone-500">
          {locale === "ja" ? "今日の話を始めましょうか？" : "오늘의 이야기를 시작해 볼까요?"}
        </p>
      </div>
    );
  }

  const meta = CATEGORY_META.find((c) => c.id === question.category);
  const tint = CATEGORY_TINTS[question.category] ?? "bg-white";

  return (
    <div
      key={animationKey}
      className={`flex h-full w-full flex-col items-center justify-center rounded-3xl border border-stone-200/70 px-7 py-10 text-center shadow-sm ${tint} animate-card-in motion-reduce:animate-none`}
    >
      {meta && (
        <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-sm text-stone-600">
          <span aria-hidden>{meta.emoji}</span>
          <span>{meta.label[locale]}</span>
        </span>
      )}
      <p className="text-balance font-serif text-2xl leading-relaxed text-stone-800 sm:text-3xl">
        {question.question[locale]}
      </p>
      {question.bibleVerse && (
        <p className="mt-6 text-sm text-stone-500">{question.bibleVerse.reference[locale]}</p>
      )}
    </div>
  );
}
