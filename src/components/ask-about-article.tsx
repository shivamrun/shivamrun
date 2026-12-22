"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Textarea } from "@/components/ui/textarea";

const providers = [
  { name: "ChatGPT", url: "https://chatgpt.com/", parameter: "q" },
  { name: "Claude", url: "https://claude.ai/new", parameter: "q" },
  { name: "Grok", url: "https://grok.com/", parameter: "q" },
  {
    name: "Perplexity",
    url: "https://www.perplexity.ai/search",
    parameter: "q",
  },
  { name: "Gemini", url: "https://gemini.google.com/app" },
];

export function AskAboutArticle({
  title,
  author,
  url,
}: {
  title: string;
  author: string;
  url: string;
}) {
  const [manualPrompt, setManualPrompt] = useState("");
  const prompt = `Explain “${title}” by ${author} in plain language. Read the article at ${url}. Summarize the main takeaways and give practical examples. If you cannot access the article, say so and ask me to paste it before summarizing.`;

  return (
    <Collapsible className="article-disclosure article-ask">
      <CollapsibleTrigger
        className={buttonVariants({
          className: "group w-full justify-between",
          variant: "ghost",
        })}
      >
        Ask AI about this article
        <ChevronDown
          aria-hidden="true"
          className="group-aria-expanded:rotate-180"
          data-icon="inline-end"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="article-disclosure-content">
        <ul className="article-ai-links">
          {providers.map(({ name, url, parameter }) => {
            const target = new URL(url);
            if (parameter) target.searchParams.set(parameter, prompt);

            return (
              <li key={name}>
                <Button
                  render={
                    <a href={target.href} rel="noreferrer" target="_blank" />
                  }
                  size="sm"
                  variant="outline"
                >
                  {name}{" "}
                  <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
                </Button>
              </li>
            );
          })}
        </ul>
        <div className="article-prompt-actions">
          <CopyButton
            getText={() => prompt}
            label="Copy prompt"
            onFailure={setManualPrompt}
          />
          <p>Paste the prompt into Gemini or another assistant.</p>
        </div>
        {manualPrompt && (
          <Textarea
            aria-label="Article prompt"
            className="mt-3 field-sizing-fixed"
            readOnly
            rows={4}
            value={manualPrompt}
          />
        )}
      </CollapsibleContent>
    </Collapsible>
  );
}
