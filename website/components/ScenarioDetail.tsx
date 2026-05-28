"use client";

import type { Scenario } from "@/lib/types";
import { inlineMd } from "@/lib/markdown";
import CopyButton from "./CopyButton";

interface ScenarioDetailProps {
  scenario: Scenario;
}

export default function ScenarioDetail({ scenario }: ScenarioDetailProps) {
  return (
    <div className="prose-detail px-9 py-9">
      <div className="text-[11.5px] uppercase tracking-[0.08em] font-bold text-brand mb-3">
        SRE Playbook · {scenario.steps} step{scenario.steps === 1 ? "" : "s"} ·{" "}
        {scenario.duration}
      </div>
      <h2 className="m-0 mb-2 text-[28px] font-extrabold tracking-tight leading-tight">
        {scenario.title}
      </h2>
      <p className="text-ink-muted text-[15px] mt-0 mb-7 leading-relaxed">
        {scenario.tagline}
      </p>

      <h4>Situation</h4>
      <p>{scenario.situation}</p>

      <h4>Goal</h4>
      <p>{scenario.goal}</p>

      <h4>Workflow</h4>
      <div>
        {scenario.stepsList.map((step, i) => (
          <div
            key={i}
            className="bg-bg-alt border border-border rounded-xl px-5 py-4 mb-3.5"
          >
            <div className="flex items-center gap-3 mb-2.5">
              <div className="min-w-[28px] h-7 grid place-items-center rounded-lg bg-ink text-white font-bold text-[13px]">
                {i + 1}
              </div>
              <h3 className="m-0 font-bold text-[15px]">{step.title}</h3>
            </div>
            <p
              className="m-0 mb-3 !text-ink-muted !text-[13.5px] leading-relaxed"
              dangerouslySetInnerHTML={{ __html: inlineMd(step.intent) }}
            />
            <div className="prompt-block">
              <CopyButton text={step.prompt} />
              <pre>{step.prompt}</pre>
            </div>
          </div>
        ))}
      </div>

      <h4>Resource types used across this workflow</h4>
      <div className="flex flex-wrap gap-1.5 mt-2.5">
        {scenario.resourceTypes.map((r) => (
          <span key={r} className="chip">
            {r}
          </span>
        ))}
      </div>

      <h4>Definition of done</h4>
      <ul className="dod">
        {scenario.definitionOfDone.map((d, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: inlineMd(d) }} />
        ))}
      </ul>
    </div>
  );
}
