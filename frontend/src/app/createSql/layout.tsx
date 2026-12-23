import type { Metadata } from "next";
import '../globals.css';

export const metadata: Metadata = {
  title: "Page for create SqlFile.",
  description: "hayashi's page",
};

export default function CreateSqlLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}