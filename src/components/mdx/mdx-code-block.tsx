"use client";

import { cn } from "cn";
import { type ComponentPropsWithoutRef, isValidElement, useRef } from "react";
import { CopyButton } from "@/components/shared/copy-button";

export function CodeBlock({
  children,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  const pre = useRef<HTMLPreElement>(null);
  const language = isValidElement<{ className?: string }>(children)
    ? children.props.className?.match(/(?:^|\s)language-([^\s]+)/)?.[1]
    : undefined;

  return (
    <section aria-label="Code block">
      <div className="flex items-center gap-2 text-sm">
        {language && <span>{language}</span>}
        <CopyButton
          getText={() => pre.current?.textContent ?? ""}
          label="Copy code"
        />
      </div>
      <pre
        {...props}
        className={cn("overflow-x-auto", props.className)}
        ref={pre}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users need to be able to scroll long code lines.
        tabIndex={0}
      >
        {children}
      </pre>
    </section>
  );
}
