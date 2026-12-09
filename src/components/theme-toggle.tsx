"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, cycleTheme } = useTheme();
  const label =
    theme === "light"
      ? "Light theme. Switch to dark."
      : theme === "dark"
        ? "Dark theme. Switch to system."
        : "System theme. Switch to light.";

  return (
    <button
      type="button"
      onClick={cycleTheme}
      className="inline-flex size-9 items-center justify-center rounded-full border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={label}
      title={label}
    >
      {theme === "light" ? (
        <Sun className="size-4" aria-hidden="true" />
      ) : theme === "dark" ? (
        <Moon className="size-4" aria-hidden="true" />
      ) : (
        <Monitor className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}
