"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { scenarios } from "@/lib/data";
import type { Scenario } from "@/lib/types";
import Sidebar from "./Sidebar";
import ScenarioDetail from "./ScenarioDetail";

export default function ScenariosSection() {
  const [open, setOpen] = useState<Scenario | null>(null);

  return (
    <section id="scenarios" className="section--alt">
      <div className="section">
        <div className="mb-8 max-w-[760px]">
          <span className="eyebrow">SRE Playbooks</span>
          <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-tight leading-tight mb-3">
            End-to-end scenarios
          </h2>
          <p className="text-ink-muted text-base m-0 max-w-[720px]">
            Multi-step playbooks mapped to real SRE job situations. Each
            playbook walks through diagnosis, design, execution, and reporting —
            using prompts you can chain in a single conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {scenarios.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setOpen(s)}
              className="group relative overflow-hidden bg-white border border-border rounded-2xl p-6 text-left cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md flex flex-col gap-3.5"
            >
              <span className="absolute top-0 left-0 right-0 h-1 bg-grad-brand" />
              <div className="flex items-center gap-3.5 text-[12.5px] text-ink-muted">
                <span>
                  <b className="text-ink font-semibold">{s.steps}</b> step
                  {s.steps === 1 ? "" : "s"}
                </span>
                <span className="text-border-strong">·</span>
                <span>{s.duration}</span>
                <span className="text-border-strong">·</span>
                <span>
                  <b className="text-ink font-semibold">
                    {s.resourceTypes.length}
                  </b>{" "}
                  resource types
                </span>
              </div>
              <h3 className="m-0 text-[22px] font-extrabold tracking-tight leading-tight">
                {s.title}
              </h3>
              <p className="m-0 text-ink-muted text-[14px] leading-relaxed">
                {s.tagline}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-brand font-semibold text-[14px]">
                View playbook
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      <Sidebar open={open !== null} onClose={() => setOpen(null)}>
        {open && <ScenarioDetail scenario={open} />}
      </Sidebar>
    </section>
  );
}
