"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

const ORDER = ["light", "dark", "system"] as const;
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

interface ThemeToggleProps {
  labels: {
    toggle: string;
    light: string;
    dark: string;
    system: string;
  };
}

/** 单击循环切换：明亮 → 黑暗 → 跟随系统 */
export function ThemeToggle({ labels }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const current =
    mounted && ORDER.includes(theme as (typeof ORDER)[number])
      ? (theme as (typeof ORDER)[number])
      : "system";
  const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(next)}
      aria-label={`${labels.toggle}: ${labels[current]}`}
    >
      <Sun className={current === "light" ? "size-4" : "hidden"} />
      <Moon className={current === "dark" ? "size-4" : "hidden"} />
      <Monitor className={current === "system" ? "size-4" : "hidden"} />
    </Button>
  );
}
