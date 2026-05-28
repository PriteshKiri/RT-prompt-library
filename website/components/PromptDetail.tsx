"use client";

import { useMemo, useState } from "react";
import type { Prompt, Category } from "@/lib/types";
import { inlineMd } from "@/lib/markdown";
import { tokenize, uniqueVariables } from "@/lib/placeholders";
import RenderedPrompt from "./RenderedPrompt";
import VariablesForm from "./VariablesForm";

interface PromptDetailProps {
  prompt: Prompt;
  category?: Category;
}

export default function PromptDetail({ prompt, category }: PromptDetailProps) {
  const tokens = useMemo(() => tokenize(prompt.prompt), [prompt.prompt]);
  const variables = useMemo(
    () => uniqueVariables([prompt.prompt]),
    [prompt.prompt]
  );
  const [values, setValues] = useState<Record<string, string>>({});

  return (
    <div className="prose-detail px-9 py-9">
      <div className="text-[11.5px] uppercase tracking-[0.08em] font-bold text-brand mb-3">
        {category?.shortLabel ?? "Prompt"}
      </div>
      <h2 className="m-0 mb-2 text-[28px] font-extrabold tracking-tight leading-tight">
        {prompt.title}
      </h2>
      <p className="text-ink-muted text-[15px] mt-0 mb-7 leading-relaxed">
        {prompt.scenario}
      </p>

      <h4>The prompt — paste this into your AI client</h4>
      {variables.length > 0 && (
        <VariablesForm
          variables={variables}
          values={values}
          onChange={(k, v) => setValues((prev) => ({ ...prev, [k]: v }))}
          subtitle="Type a value and watch it appear in the prompt below. The copy button copies the filled-in version."
        />
      )}
      <RenderedPrompt prompt={prompt.prompt} values={values} tokens={tokens} />

      <h4>What the agent will do</h4>
      <ol>
        {prompt.agentSteps.map((s, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: inlineMd(s) }} />
        ))}
      </ol>

      <h4>Expected output</h4>
      <p
        dangerouslySetInnerHTML={{ __html: inlineMd(prompt.expectedOutput) }}
      />

      <h4>Resource types used</h4>
      <div className="flex flex-wrap gap-1.5 mt-2.5">
        {prompt.resourceTypes.map((r) => (
          <span key={r} className="chip">
            {r}
          </span>
        ))}
      </div>

      {prompt.notes && (
        <div className="mt-7 rounded-xl border px-4 py-4"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,176,46,0.08), rgba(255,176,46,0.02))",
            borderColor: "rgba(255,176,46,0.25)",
          }}
        >
          <h4 className="!mt-0 !text-[#b35e00]">Notes</h4>
          <p
            className="!text-[13.5px]"
            dangerouslySetInnerHTML={{ __html: inlineMd(prompt.notes) }}
          />
        </div>
      )}
    </div>
  );
}
