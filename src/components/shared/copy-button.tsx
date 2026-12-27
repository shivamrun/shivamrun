"use client";

import { Check, CircleAlert, Copy } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyButton({
  className,
  label,
  getText,
  icon,
  iconOnly = false,
  onFailure,
  variant = "outline",
}: {
  className?: string;
  label: string;
  getText: () => string;
  icon?: ReactNode;
  iconOnly?: boolean;
  onFailure?: (text: string) => void;
  variant?: "outline" | "ghost";
}) {
  const [feedback, setFeedback] = useState<"" | "Copied" | "Could not copy">(
    "",
  );
  const FeedbackIcon = feedback === "Copied" ? Check : CircleAlert;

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
      size={iconOnly ? "icon-sm" : "sm"}
      type="button"
      variant={variant}
    >
      {iconOnly ? (
        feedback ? (
          <FeedbackIcon aria-hidden="true" />
        ) : (
          (icon ?? <Copy aria-hidden="true" />)
        )
      ) : (
        <>
          {icon}
          <span aria-hidden="true">{feedback || label}</span>
        </>
      )}
      <span className="sr-only">{label}</span>
      <span aria-live="polite" className="sr-only" role="status">
        {feedback}
      </span>
    </Button>
  );
}
