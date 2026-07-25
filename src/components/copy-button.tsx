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
  /** 仅图标模式（用于卡片等紧凑位置），文案经 sr-only + aria-live 朗读 */
  iconOnly?: boolean;
}

export function CopyButton({ text, labels, iconOnly }: CopyButtonProps) {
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

  const statusText =
    status === "copied"
      ? labels.copied
      : status === "failed"
        ? labels.failed
        : labels.copy;

  return (
    <Button
      variant={iconOnly ? "ghost" : "outline"}
      size={iconOnly ? "icon-sm" : "sm"}
      aria-label={iconOnly ? labels.copy : undefined}
      title={iconOnly ? labels.copy : undefined}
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
      {iconOnly ? (
        <span aria-live="polite" className="sr-only">
          {statusText}
        </span>
      ) : (
        <span aria-live="polite">{statusText}</span>
      )}
    </Button>
  );
}
