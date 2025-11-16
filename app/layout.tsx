import type { Metadata } from "next";
import { Work_Sans, Space_Mono, Lora } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ken Fujiwara | Full Stack Engineer",
  description: "バックエンド・フロントエンド・インフラを横断的に設計できるフルスタックエンジニア。Node.js / Next.js / AWS を中心に、新規開発の要件定義から設計・実装・リリース・運用まで一貫して担当。",
  keywords: ["Full Stack Engineer", "TypeScript", "Next.js", "React", "Node.js", "AWS", "Solana", "Web3"],
  authors: [{ name: "Ken Fujiwara" }],
  openGraph: {
    title: "Ken Fujiwara | Full Stack Engineer",
    description: "フルスタックエンジニアのポートフォリオ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${workSans.variable} ${spaceMono.variable} ${lora.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
