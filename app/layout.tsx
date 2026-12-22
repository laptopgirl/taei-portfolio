import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "강태이 | Taei Kang",
  description: "웹 개발 과정과 그 과정에서 알게 된 것을 기록합니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
