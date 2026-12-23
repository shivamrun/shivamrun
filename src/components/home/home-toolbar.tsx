"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ThemeSelect } from "@/components/layout/theme-select";

export function HomeToolbar() {
  const [time, setTime] = useState("");
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    let timeout: number;

    function updateTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      setTime(`${hours}:${minutes}`);
      timeout = window.setTimeout(
        updateTime,
        60_000 - (now.getTime() % 60_000),
      );
    }

    updateTime();
    return () => window.clearTimeout(timeout);
  }, []);

  function closeMenu() {
    const menu = menuRef.current;
    if (!menu?.open) return;

    menu.open = false;
    menu.querySelector("summary")?.focus();
  }

  return (
    <div className="flex items-center gap-3">
      <ThemeSelect />
      {time ? (
        <time dateTime={time} title="Local time">
          {time}
        </time>
      ) : (
        <span aria-hidden="true">––:––</span>
      )}
      <details
        className="relative"
        onKeyDown={(event) => {
          if (event.key === "Escape") closeMenu();
        }}
        ref={menuRef}
      >
        <summary className="cursor-pointer rounded-md border border-border px-2 py-1 text-sm">
          Menu
        </summary>
        <nav
          aria-label="Primary"
          className="absolute start-0 top-full z-10 mt-2 border border-border bg-background p-3 [&>a]:block [&>a]:underline"
        >
          <Link aria-current="page" href="/" onNavigate={closeMenu}>
            Home
          </Link>
          <Link href="/projects">Projects</Link>
          <Link href="/writing">Writing</Link>
        </nav>
      </details>
    </div>
  );
}
