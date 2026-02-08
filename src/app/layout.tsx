import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Case Study First Portfolio",
  description:
    "成果につながるWeb体験を提案する、公開用ポートフォリオLP。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  );
}
