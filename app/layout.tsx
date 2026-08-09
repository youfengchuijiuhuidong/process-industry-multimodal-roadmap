import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = `${protocol}://${host}/og.png`;

  return {
    title: "过程工业多模态发展图谱",
    description: "从多变量统计、多源感知与深度表征，到过程基础模型、P&ID GraphRAG、工程 Agent 与安全约束。",
    openGraph: {
      title: "过程工业多模态发展图谱",
      description: "从多源感知，到懂过程、会验证、能安全行动。",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: "过程工业多模态发展图谱" }],
    },
    twitter: { card: "summary_large_image", images: [imageUrl] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
