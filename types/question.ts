export type QuestionCategory =
  | "icebreak"
  | "self"
  | "relationship"
  | "values"
  | "faith";

export type Locale = "ko" | "ja";

export type LocalizedText = {
  ko: string;
  ja: string;
};

export type Question = {
  id: string;
  category: QuestionCategory;
  question: LocalizedText;
  depth: 1 | 2 | 3 | 4;
  followUp?: LocalizedText;
  bibleVerse?: {
    reference: LocalizedText;
    text?: LocalizedText;
  };
};

export type CategoryMeta = {
  id: QuestionCategory | "all";
  emoji: string;
  label: LocalizedText;
};

export const CATEGORY_META: CategoryMeta[] = [
  { id: "all", emoji: "✨", label: { ko: "전체", ja: "すべて" } },
  { id: "icebreak", emoji: "🌱", label: { ko: "Ice Break", ja: "アイスブレイク" } },
  { id: "self", emoji: "🌿", label: { ko: "나를 알아가기", ja: "自分を知る" } },
  { id: "relationship", emoji: "🤝", label: { ko: "관계", ja: "関係" } },
  { id: "values", emoji: "🌳", label: { ko: "인생과 가치관", ja: "人生と価値観" } },
  { id: "faith", emoji: "✝️", label: { ko: "신앙과 기도", ja: "信仰と祈り" } },
];
