import type { Metadata, Viewport } from "next";
import "./globals.css";

const publicUrl = "https://youfengchuijiuhuidong.github.io/process-industry-multimodal-roadmap/";

export const metadata: Metadata = {
  metadataBase: new URL(publicUrl),
  title: "过程工业多模态发展图谱",
  description: "从多变量统计、多源感知与深度表征，到过程基础模型、P&ID GraphRAG、工程 Agent 与安全约束。",
  openGraph: {
    title: "过程工业多模态发展图谱",
    description: "从多源感知，到懂过程、会验证、能安全行动。",
    images: [{ url: "og.png", width: 1200, height: 630, alt: "过程工业多模态发展图谱" }],
  },
  twitter: { card: "summary_large_image", images: ["og.png"] },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f1eee5",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body><a className="skip-link" href="#main-content">跳到主要内容</a>{children}</body>
    </html>
  );
}
