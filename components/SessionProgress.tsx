"use client";

import { Locale } from "@/types/question";

type Props = {
  count: number;
  locale: Locale;
};

export default function SessionProgress({ count, locale }: Props) {
  if (count === 0) return null;
  return (
    <p className="text-center text-xs text-stone-400">
      {locale === "ja" ? `今日 ${count} 枚のカードを話しました` : `오늘 ${count}장의 이야기를 나눴어요`}
    </p>
  );
}
