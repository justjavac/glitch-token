import type { Metadata } from "next";
import Link from "next/link";

import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "404 — Glitch Token",
  description:
    "The requested Glitch Token page does not exist. / 请求的 Glitch Token 页面不存在。",
};

// 动态根布局（app/[lang]）下，未匹配 URL 由全局 404 接管；
// 此处拿不到语言参数，中英双语同时展示
export default function GlobalNotFound() {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main className="mx-auto flex flex-1 max-w-2xl flex-col items-center justify-center gap-4 px-4 py-24 text-center">
            <h1 className="font-mono text-5xl font-semibold">404</h1>
            <p className="text-muted-foreground">
              页面不存在或已被移除。
              <br />
              <span lang="en">
                The page you are looking for does not exist or has been moved.
              </span>
            </p>
            <Link href="/" className={buttonVariants()}>
              返回首页 / <span lang="en">Back to home</span>
            </Link>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
