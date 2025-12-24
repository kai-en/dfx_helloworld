"use client";

// 完全客户端渲染，禁用 prerender
export const dynamic = "force-dynamic";
import dynamic2 from "next/dynamic";



// 动态导入你的逻辑组件，ssr: false 确保只在客户端执行
const CanisterApp = dynamic2(() => import("../components/CanisterApp"), {
  ssr: false,
});

export default function HomePage() {
  return <CanisterApp />;
}
