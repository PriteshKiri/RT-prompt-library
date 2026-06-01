"use client";

import { Info } from "lucide-react";
import type { PlaceholderToken } from "@/lib/placeholders";
import { getPlaceholderTooltip } from "@/lib/data";

interface VariablesFormProps {
  variables: PlaceholderToken[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  title?: string;
  subtitle?: string;
}

export default function VariablesForm({
  variables,
  values,
  onChange,
  title = "Fill in your values",
  subtitle = "Values update the prompt below in real time and are included when you copy.",
}: VariablesFormProps) {
  if (variables.length === 0) return null;

  return (
    <div className="rounded-xl border border-border bg-bg-alt/60 px-5 py-4 mt-3">
      <div className="mb-3">
        <div className="text-[13px] uppercase tracking-[0.1em] font-bold text-ink-muted">
          {title}
        </div>
        <p className="text-[12.5px] text-ink-muted mt-1 mb-0 leading-relaxed">
          {subtitle}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {variables.map((v) => {
          const tooltip = getPlaceholderTooltip(v.name) ?? v.hint;
          return (
            <label key={v.key} className="flex flex-col gap-1">
              <span className="flex items-center gap-1.5">
                <span className="font-mono text-[11.5px] font-semibold text-brand-deep">
                  {v.name}
                </span>
                {tooltip && <FieldTooltip text={tooltip} label={v.name} />}
              </span>
              <input
                type="text"
                value={values[v.key] ?? ""}
                onChange={(e) => onChange(v.key, e.target.value)}
                placeholder={v.hint ?? `Enter ${v.name.toLowerCase()}`}
                className="w-full px-3 py-2 rounded-lg border border-border bg-white text-[13.5px] text-ink focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
              />
              {v.hint && (
                <span className="text-[11.5px] text-ink-muted2 leading-snug">
                  {v.hint}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </div>
  );
}

interface FieldTooltipProps {
  text: string;
  label: string;
}

function FieldTooltip({ text, label }: FieldTooltipProps) {
  return (
    <span className="relative inline-flex group">
      <button
        type="button"
        aria-label={`What is ${label}?`}
        className="inline-grid place-items-center w-4 h-4 rounded-full text-ink-muted2 hover:text-brand focus:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        tabIndex={0}
      >
        <Info size={13} />
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 rounded-lg bg-ink text-white text-[12px] leading-snug px-3 py-2 shadow-lg opacity-0 translate-y-1 transition-all duration-150 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 z-20"
      >
        {text}
        <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-px w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-ink" />
      </span>
    </span>
  );
}
