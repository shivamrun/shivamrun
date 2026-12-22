"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyButton({
  label,
  getText,
  onFailure,
}: {
  label: string;
  getText: () => string;
  onFailure?: (text: string) => void;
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
    <Button onClick={copy} size="sm" type="button" variant="outline">
      <span aria-hidden="true">{feedback || label}</span>
      <span className="sr-only">{label}</span>
      <span aria-live="polite" className="sr-only" role="status">
        {feedback}
      </span>
    </Button>
  );
}
