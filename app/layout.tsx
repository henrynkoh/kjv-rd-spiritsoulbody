import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KJV × 흠정역 — Spirit, Soul, Body",
  description: "Bible verses (KJV only) aligned to the Milk Series lecture on human constitution, with Korean 흠정역.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        {children}
      </body>
    </html>
  );
}
