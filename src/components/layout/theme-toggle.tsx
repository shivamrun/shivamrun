"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { themeKey } from "@/lib/theme";

export function ThemeToggle() {
  useEffect(() => {
    function syncStoredTheme(event: StorageEvent) {
      if (
        event.storageArea === localStorage &&
        (event.key === themeKey || event.key === null)
      ) {
        const { dataset } = document.documentElement;
        if (event.newValue === "light" || event.newValue === "dark") {
          dataset.theme = event.newValue;
        } else {
          delete dataset.theme;
        }
      }
    }

    window.addEventListener("storage", syncStoredTheme);
    return () => window.removeEventListener("storage", syncStoredTheme);
  }, []);

  function toggleTheme() {
    const { dataset } = document.documentElement;
    const isDark =
      dataset.theme === "dark" ||
      (dataset.theme === undefined &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    const theme = isDark ? "light" : "dark";
    dataset.theme = theme;

    try {
      localStorage.setItem(themeKey, theme);
    } catch {
      // The selected theme still applies when storage is unavailable.
    }
  }

  return (
    <Button
      className="sm:size-8"
      onClick={toggleTheme}
      size="icon-lg"
      type="button"
      variant="outline"
    >
      <Moon aria-hidden="true" className="dark:hidden" />
      <Sun aria-hidden="true" className="hidden dark:block" />
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>
    </Button>
  );
}
