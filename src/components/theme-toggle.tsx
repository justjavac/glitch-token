"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

interface ThemeToggleProps {
  labels: {
    toggle: string;
    light: string;
    dark: string;
  };
}

/** 默认跟随系统；单击在明亮/黑暗之间切换 */
export function ThemeToggle({ labels }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const current = mounted && resolvedTheme === "light" ? "light" : "dark";
  const next = current === "light" ? "dark" : "light";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(next)}
      aria-label={`${labels.toggle}: ${labels[current]}`}
    >
      {mounted ? (
        <>
          <Sun className={current === "light" ? "size-4" : "hidden"} />
          <Moon className={current === "dark" ? "size-4" : "hidden"} />
        </>
      ) : null}
    </Button>
  );
}
