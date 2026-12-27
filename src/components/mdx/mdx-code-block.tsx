"use client";

import { cn } from "cn";
import { type ComponentPropsWithoutRef, isValidElement, useRef } from "react";

import { CopyButton } from "@/components/shared/copy-button";

type CodeBlockProps = ComponentPropsWithoutRef<"pre">;

const languageLabels: Record<string, string> = {
  js: "JavaScript",
  jsx: "JSX",
  ts: "TypeScript",
  tsx: "TSX",
  sh: "Shell",
  bash: "Bash",
  shell: "Shell",
  py: "Python",
  json: "JSON",
  html: "HTML",
  css: "CSS",
  yaml: "YAML",
  yml: "YAML",
  md: "Markdown",
  mdx: "MDX",
  sql: "SQL",
  rust: "Rust",
  go: "Go",
};

export function CodeBlock({ children, className, ...props }: CodeBlockProps) {
  const preRef = useRef<HTMLPreElement>(null);

  const language = isValidElement<{ className?: string }>(children)
    ? children.props.className?.match(/(?:^|\s)language-([^\s]+)/)?.[1]
    : undefined;

  const label = language ? (languageLabels[language] ?? language) : "Code";

  return (
    <section
      aria-label={`${label} code block`}
      data-slot="code-block"
      data-language={language}
      className="group/code min-w-0 overflow-hidden rounded-lg border border-border/60 bg-muted/40"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-border/60 py-0.5 ps-3 pe-1 sm:ps-4">
        <span className="min-w-0 select-none font-mono text-xs wrap-anywhere text-muted-foreground">
          {label}
        </span>

        <CopyButton
          className="h-9 w-10 shrink-0 rounded-md sm:h-7 sm:w-8"
          getText={() => preRef.current?.textContent ?? ""}
          iconOnly
          label="Copy code"
          variant="ghost"
        />
      </div>

      {/* Code */}
      <pre
        {...props}
        ref={preRef}
        data-slot="article-code"
        className={cn(
          "m-0 max-w-full overflow-x-auto overscroll-x-contain whitespace-pre",
          "p-3 font-mono text-[13px] leading-[1.7] sm:p-4",
          "bg-transparent",
          "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
          "[&>code]:block [&>code]:min-w-max",
          "[&>code]:border-0 [&>code]:bg-transparent [&>code]:p-0",
          "[&>code]:font-inherit [&>code]:text-inherit",
          className,
        )}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: Allows keyboard users to scroll long code lines.
        tabIndex={0}
      >
        {children}
      </pre>
    </section>
  );
}
