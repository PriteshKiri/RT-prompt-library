import { resourceTypes } from "@/lib/data";

export default function ResourceTypes() {
  return (
    <section id="resources" className="section">
      <div className="mb-8 max-w-[760px]">
        <span className="eyebrow">Reference</span>
        <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-tight leading-tight mb-3">
          Chaos resource types
        </h2>
        <p className="text-ink-muted text-base m-0 max-w-[720px]">
          The Harness MCP exposes chaos engineering as a CRUD layer. These are
          the resource types your prompts will reference.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {resourceTypes.map((r) => (
          <div
            key={r.name}
            className="bg-white border border-border rounded-xl px-4 py-4"
          >
            <div className="font-mono text-[13px] font-semibold text-brand-deep mb-1.5">
              {r.name}
            </div>
            <p className="text-ink-muted text-[13px] leading-relaxed m-0">
              {r.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
