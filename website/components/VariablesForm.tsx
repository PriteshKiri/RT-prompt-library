"use client";

import { Info } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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

const TOOLTIP_WIDTH = 256;
const TOOLTIP_GAP = 8;
const VIEWPORT_PADDING = 8;

function FieldTooltip({ text, label }: FieldTooltipProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, arrowLeft: TOOLTIP_WIDTH / 2 });

  useEffect(() => {
    setMounted(true);
  }, []);

  const computePosition = () => {
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const iconCenterX = rect.left + rect.width / 2;
    const minLeft = VIEWPORT_PADDING;
    const maxLeft = window.innerWidth - TOOLTIP_WIDTH - VIEWPORT_PADDING;
    let left = iconCenterX - TOOLTIP_WIDTH / 2;
    if (left < minLeft) left = minLeft;
    if (left > maxLeft) left = maxLeft;
    const top = rect.top - TOOLTIP_GAP;
    const arrowLeft = Math.max(8, Math.min(TOOLTIP_WIDTH - 8, iconCenterX - left));
    setPos({ top, left, arrowLeft });
  };

  const show = () => {
    computePosition();
    setOpen(true);
  };
  const hide = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onChange = () => computePosition();
    window.addEventListener("scroll", onChange, true);
    window.addEventListener("resize", onChange);
    return () => {
      window.removeEventListener("scroll", onChange, true);
      window.removeEventListener("resize", onChange);
    };
  }, [open]);

  return (
    <span className="relative inline-flex">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`What is ${label}?`}
        className="inline-grid place-items-center w-4 h-4 rounded-full text-ink-muted2 hover:text-brand focus:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        tabIndex={0}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
      >
        <Info size={13} />
      </button>
      {mounted &&
        createPortal(
          <span
            role="tooltip"
            className="pointer-events-none fixed w-64 rounded-lg bg-ink text-white text-[12px] leading-snug px-3 py-2 shadow-lg z-[1000] transition-all duration-150 ease-out"
            style={{
              top: pos.top,
              left: pos.left,
              opacity: open ? 1 : 0,
              transform: `translateY(${open ? "-100%" : "calc(-100% + 4px)"})`,
            }}
          >
            {text}
            <span
              className="absolute top-full w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-ink"
              style={{ left: pos.arrowLeft - 4 }}
            />
          </span>,
          document.body
        )}
    </span>
  );
}
