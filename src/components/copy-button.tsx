"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";

interface CopyButtonProps {
  text: string;
  labels: {
    copy: string;
    copied: string;
    failed: string;
  };
}

export function CopyButton({ text, labels }: CopyButtonProps) {
  const [status, setStatus] = React.useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const resetTimer = React.useRef<number | null>(null);

  React.useEffect(
    () => () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    },
    [],
  );

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={async () => {
        let next: "copied" | "failed" = "copied";
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          // 非安全上下文或权限被拒绝时给出失败反馈，而不是静默无反应。
          next = "failed";
        }

        setStatus(next);
        if (resetTimer.current !== null) {
          window.clearTimeout(resetTimer.current);
        }
        resetTimer.current = window.setTimeout(() => {
          setStatus("idle");
          resetTimer.current = null;
        }, 1500);
      }}
    >
      {status === "copied" ? <Check /> : <Copy />}
      <span aria-live="polite">
        {status === "copied"
          ? labels.copied
          : status === "failed"
            ? labels.failed
            : labels.copy}
      </span>
    </Button>
  );
}
