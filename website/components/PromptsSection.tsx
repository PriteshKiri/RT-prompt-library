"use client";

import { useMemo, useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { prompts, categories } from "@/lib/data";
import type { CategoryId, Prompt } from "@/lib/types";
import Sidebar from "./Sidebar";
import PromptDetail from "./PromptDetail";

type Filter = CategoryId | "all";

export default function PromptsSection() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Filter>("all");
  const [openPrompt, setOpenPrompt] = useState<Prompt | null>(null);

  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    for (const p of prompts) {
      m[p.categoryId] = (m[p.categoryId] ?? 0) + 1;
    }
    return m;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return prompts.filter((p) => {
      if (active !== "all" && p.categoryId !== active) return false;
      if (!q) return true;
      const hay = [
        p.title,
        p.scenario,
        p.prompt,
        p.notes ?? "",
        ...p.resourceTypes,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, active]);

  const visibleCategories = categories.filter((c) => (counts[c.id] ?? 0) > 0);

  return (
    <section id="prompts" className="section">
      <div className="mb-8 max-w-[760px]">
        <span className="eyebrow">Prompt Library</span>
        <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-tight leading-tight mb-3">
          Browse by category
        </h2>
        <p className="text-ink-muted text-base m-0 max-w-[720px]">
          Pick a category that matches your situation. Click any prompt to see
          the full scenario, the agent&apos;s tool plan, expected output, and a
          one-click copy of the prompt text.
        </p>
      </div>

      <div className="flex gap-4 items-center flex-wrap mb-7">
        <div className="relative flex items-center flex-1 min-w-[260px]">
          <Search
            size={16}
            className="absolute left-3.5 text-ink-muted2 pointer-events-none"
          />
          <input
            type="search"
            placeholder="Search prompts, faults, scenarios…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-white text-[14.5px] text-ink focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <FilterChip
            active={active === "all"}
            count={prompts.length}
            onClick={() => setActive("all")}
          >
            All
          </FilterChip>
          {visibleCategories.map((c) => (
            <FilterChip
              key={c.id}
              active={active === c.id}
              count={counts[c.id] ?? 0}
              onClick={() => setActive(c.id)}
            >
              {c.shortLabel}
            </FilterChip>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-14 text-ink-muted">
          <p className="mb-4">No prompts match your filters yet.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActive("all");
            }}
            className="btn btn--ghost"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => {
            const cat = categories.find((c) => c.id === p.categoryId);
            const extra = p.resourceTypes.length - 3;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setOpenPrompt(p)}
                className="group bg-white border border-border rounded-xl p-5 text-left cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md hover:border-border-strong flex flex-col gap-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11.5px] tracking-[0.06em] uppercase font-semibold text-brand bg-brand/10 px-2 py-0.5 rounded-full">
                    {cat?.shortLabel ?? "Prompt"}
                  </span>
                  <ArrowRight
                    size={18}
                    className="text-ink-muted2 transition-all group-hover:text-brand group-hover:translate-x-0.5"
                  />
                </div>
                <h3 className="m-0 text-[17px] font-bold leading-snug tracking-tight">
                  {p.title}
                </h3>
                <p className="m-0 text-ink-muted text-[13.5px] leading-relaxed line-clamp-3">
                  {p.scenario}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-dashed border-border">
                  {p.resourceTypes.slice(0, 3).map((r) => (
                    <span key={r} className="chip">
                      {r}
                    </span>
                  ))}
                  {extra > 0 && (
                    <span className="chip chip--more">+{extra} more</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      <Sidebar open={openPrompt !== null} onClose={() => setOpenPrompt(null)}>
        {openPrompt && (
          <PromptDetail
            prompt={openPrompt}
            category={categories.find((c) => c.id === openPrompt.categoryId)}
          />
        )}
      </Sidebar>
    </section>
  );
}

interface FilterChipProps {
  active: boolean;
  count: number;
  onClick: () => void;
  children: React.ReactNode;
}

function FilterChip({ active, count, onClick, children }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3.5 py-2 text-[13px] font-medium border inline-flex items-center gap-1.5 transition-colors ${
        active
          ? "bg-ink text-white border-ink"
          : "bg-white text-ink-soft border-border hover:border-border-strong"
      }`}
    >
      {children}
      <span
        className={`px-1.5 py-px rounded-full text-[11.5px] font-semibold ${
          active ? "bg-white/20 text-white" : "bg-bg-alt text-ink-muted"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
