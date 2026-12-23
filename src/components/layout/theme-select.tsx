"use client";

import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { themeKey } from "@/lib/theme";

const themes = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

export function ThemeSelect() {
  const [theme, setTheme] = useState("system");

  useEffect(() => {
    const root = document.documentElement;
    const readTheme = () => setTheme(root.dataset.theme ?? "system");
    const observer = new MutationObserver(readTheme);

    readTheme();
    observer.observe(root, { attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  function changeTheme(value: string | null) {
    if (!value) return;

    setTheme(value);
    if (value === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = value;
    }
    try {
      localStorage.setItem(themeKey, value);
    } catch {
      // The selected theme still applies when storage is unavailable.
    }
  }

  return (
    <Select items={themes} onValueChange={changeTheme} value={theme}>
      <SelectTrigger aria-label="Color theme" className="w-24">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        <SelectGroup>
          {themes.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
