"use client";

import type { PlaceholderToken } from "@/lib/placeholders";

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
        {variables.map((v) => (
          <label key={v.key} className="flex flex-col gap-1">
            <span className="font-mono text-[11.5px] font-semibold text-brand-deep">
              {v.name}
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
        ))}
      </div>
    </div>
  );
}
