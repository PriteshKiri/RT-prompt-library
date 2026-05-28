"use client";

import { Fragment } from "react";
import CopyButton from "./CopyButton";
import { substitute, tokenize, type Token } from "@/lib/placeholders";

interface RenderedPromptProps {
  prompt: string;
  values: Record<string, string>;
  /** Tokens are recomputed lazily if not provided. */
  tokens?: Token[];
}

export default function RenderedPrompt({
  prompt,
  values,
  tokens,
}: RenderedPromptProps) {
  const resolvedTokens = tokens ?? tokenize(prompt);
  const filled = substitute(prompt, values);

  return (
    <div className="prompt-block">
      <CopyButton text={filled} />
      <pre>
        {resolvedTokens.map((t, i) => {
          if (t.kind === "text") {
            return <Fragment key={i}>{t.value}</Fragment>;
          }
          const v = values[t.key];
          if (v && v.trim()) {
            return (
              <span key={i} className="placeholder-pill">
                {v}
              </span>
            );
          }
          return (
            <span key={i} className="placeholder-empty">
              {t.raw}
            </span>
          );
        })}
      </pre>
    </div>
  );
}
