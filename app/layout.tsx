import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "오늘의 나눔",
  description: "함께 이야기를 시작하는 디지털 나눔 카드",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#F7F3EC",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="min-h-[100dvh] bg-[#F7F3EC] font-sans text-stone-800 antialiased">
        {children}
      </body>
    </html>
  );
}
