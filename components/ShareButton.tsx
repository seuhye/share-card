"use client";

import { useState } from "react";
import { Locale } from "@/types/question";

type Props = {
  url: string;
  roomName: string;
  locale: Locale;
};

export default function ShareButton({ url, roomName, locale }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: roomName, url });
        return;
      } catch {
        // user cancelled share sheet — no-op
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — nothing more we can do silently
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-600"
    >
      {copied
        ? locale === "ja"
          ? "リンクをコピーしました"
          : "링크를 복사했어요"
        : locale === "ja"
        ? "集まりを共有"
        : "모임 공유"}
    </button>
  );
}
