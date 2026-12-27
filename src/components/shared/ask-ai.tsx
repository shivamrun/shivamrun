"use client";

import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@ui-sdk/react/popover";
import { ArrowUpRight, ChevronDown, Copy } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { CopyButton } from "@/components/shared/copy-button";
import { Textarea } from "@/components/ui/textarea";

const actionClassName =
  "flex min-h-9 items-center gap-2 rounded-sm px-2 py-1 text-sm transition-colors hover:bg-accent focus-visible:bg-accent sm:min-h-0 sm:py-1.5";

const providers = [
  {
    name: "ChatGPT",
    url: "https://chatgpt.com/",
    logo: "/icons/chatgpt.com.png",
  },
  {
    name: "Claude",
    url: "https://claude.ai/new",
    logo: "/icons/claude.com.jpg",
  },
  {
    name: "Grok",
    url: "https://grok.com/",
    logo: "/icons/grok.com.webp",
  },
  {
    name: "Perplexity",
    url: "https://www.perplexity.ai/search",
    logo: "/icons/perplexity.com.svg",
  },
];

export function AskAi({
  title,
  author,
  kind,
  url,
}: {
  title: string;
  author: string;
  kind: "article" | "case study";
  url: string;
}) {
  const [manualPrompt, setManualPrompt] = useState("");

  const prompt = `Explain “${title}” by ${author} in plain language. Read the ${kind} at ${url}. Summarize the main takeaways and give practical examples. If you cannot access the page, say so and ask me to paste it before summarizing.`;

  return (
    <Popover>
      <PopoverTrigger
        aria-label={`Ask AI about this ${kind}`}
        className="inline-flex min-h-11 shrink-0 items-center gap-1 text-muted-foreground transition-colors hover:text-foreground sm:min-h-0"
      >
        Ask AI
        <ChevronDown aria-hidden="true" className="size-3.5" />
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={6}
        className="z-20 w-41 max-w-[calc(100vw-2rem)] rounded-md border border-border bg-popover p-1 text-popover-foreground sm:w-44"
      >
        <PopoverTitle className="sr-only">
          Ask AI about this {kind}
        </PopoverTitle>

        <ul>
          {providers.map(({ name, url, logo }) => {
            const target = new URL(url);
            target.searchParams.set("q", prompt);

            return (
              <li key={name}>
                <a
                  href={target.href}
                  target="_blank"
                  rel="noreferrer"
                  className={actionClassName}
                >
                  <Image
                    alt=""
                    src={logo}
                    width={18}
                    height={18}
                    unoptimized
                    className="size-4 shrink-0 rounded-xs object-contain"
                  />

                  <span className="flex-1">Ask {name}</span>

                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3 text-muted-foreground"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-0.5 border-t border-border pt-0.5 sm:mt-1 sm:pt-1">
          <CopyButton
            className={`${actionClassName} h-auto w-full justify-start border-0 font-normal tracking-normal dark:hover:bg-accent`}
            getText={() => prompt}
            icon={<Copy aria-hidden="true" className="size-3.5" />}
            label="Copy prompt"
            onFailure={setManualPrompt}
            variant="ghost"
          />
        </div>

        {manualPrompt && (
          <Textarea
            aria-label="AI prompt"
            className="mt-1 text-xs"
            readOnly
            rows={5}
            value={manualPrompt}
          />
        )}
      </PopoverContent>
    </Popover>
  );
}
