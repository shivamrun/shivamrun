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
      className="group/code min-w-0 overflow-hidden rounded-lg border border-border/60 bg-muted/20"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-border/60 py-1.5 ps-4 pe-1.5">
        <span className="select-none font-mono text-xs text-muted-foreground">
          {label}
        </span>

        <CopyButton
          className="rounded-md"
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
          "m-0 overflow-x-auto overscroll-x-contain",
          "px-4 py-4 font-mono text-[13px] leading-[1.7]",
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
