"use client";

import { type ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyButton({
  className,
  label,
  getText,
  icon,
  onFailure,
  variant = "outline",
}: {
  className?: string;
  label: string;
  getText: () => string;
  icon?: ReactNode;
  onFailure?: (text: string) => void;
  variant?: "outline" | "ghost";
}) {
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!feedback) return;
    const timeout = window.setTimeout(() => setFeedback(""), 2500);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  async function copy() {
    const text = getText();
    try {
      await navigator.clipboard.writeText(text);
      setFeedback("Copied");
    } catch {
      setFeedback("Could not copy");
      onFailure?.(text);
    }
  }

  return (
    <Button
      className={className}
      onClick={copy}
      size="sm"
      type="button"
      variant={variant}
    >
      {icon}
      <span aria-hidden="true">{feedback || label}</span>
      <span className="sr-only">{label}</span>
      <span aria-live="polite" className="sr-only" role="status">
        {feedback}
      </span>
    </Button>
  );
}
