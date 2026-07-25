import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

// not-found 页面拿不到 params，无法确定语言，中英双语同时展示
export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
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
    </div>
  );
}
