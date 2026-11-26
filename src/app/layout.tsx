import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IELTS Flow Studio · 在职雅思 7.5 心流训练室",
  description:
    "专为在职备考者设计的雅思 7.5 轻量化心流训练工具：按精力匹配的四段学习节奏、听力排雷与同义替换游戏、Simon 范文乐高拆解与真实生活口语沙盒。",
  appleWebApp: {
    capable: true,
    title: "IELTS 7.5",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#faf8f5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f5] text-slate-800 selection:bg-teal-100 selection:text-teal-900">
        {children}
      </body>
    </html>
  );
}
