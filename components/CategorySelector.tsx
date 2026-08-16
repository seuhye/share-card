"use client";

import { CATEGORY_META, Locale } from "@/types/question";
import { CategoryFilter } from "@/lib/randomQuestion";

type Props = {
  value: CategoryFilter;
  onChange: (value: CategoryFilter) => void;
  locale: Locale;
};

export default function CategorySelector({ value, onChange, locale }: Props) {
  return (
    <div
      role="radiogroup"
      aria-label={locale === "ja" ? "カテゴリー選択" : "카테고리 선택"}
      className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {CATEGORY_META.map((cat) => {
        const active = cat.id === value;
        return (
          <button
            key={cat.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(cat.id as CategoryFilter)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
              active
                ? "bg-stone-800 text-white"
                : "bg-white text-stone-600 border border-stone-200"
            }`}
          >
            <span className="mr-1" aria-hidden>
              {cat.emoji}
            </span>
            {cat.label[locale]}
          </button>
        );
      })}
    </div>
  );
}
