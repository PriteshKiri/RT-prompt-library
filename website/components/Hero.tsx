import { prompts, scenarios, resourceTypes, categories } from "@/lib/data";

export default function Hero() {
  const stats = [
    { num: prompts.length, lbl: "Curated prompts" },
    { num: scenarios.length, lbl: "SRE playbooks" },
    { num: categories.length, lbl: "Workflow categories" },
    { num: resourceTypes.length, lbl: "Chaos resource types" },
  ];

  return (
    <section id="top" className="relative overflow-hidden bg-grad-soft pt-24 pb-16 px-6">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 18% 10%, rgba(44,92,255,0.12) 0, transparent 35%),
            radial-gradient(circle at 85% 30%, rgba(0,196,184,0.14) 0, transparent 35%),
            radial-gradient(circle at 50% 90%, rgba(255,138,76,0.08) 0, transparent 35%)`,
        }}
      />
      <div className="relative max-w-[920px] mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-3.5 py-1.5 text-[12.5px] text-ink-soft font-medium shadow-sm">
          <span
            className="w-2 h-2 rounded-full bg-brand-teal"
            style={{ boxShadow: "0 0 0 4px rgba(0,196,184,0.18)" }}
          />
          Built for Harness MCP Server 2.0 · Chaos Engineering toolset
        </div>
        <h1
          className="mt-7 mb-4 font-extrabold tracking-tight leading-[1.05]"
          style={{ fontSize: "clamp(38px, 6vw, 64px)" }}
        >
          Run chaos experiments with{" "}
          <span className="bg-grad-brand bg-clip-text text-transparent">
            natural language.
          </span>
        </h1>
        <p className="mx-auto max-w-[720px] text-[17px] text-ink-muted leading-relaxed">
          A curated library of prompts for SREs, platform engineers, and QA
          teams. Each prompt is tied to a real SRE scenario, maps to specific
          Harness chaos resource types, and documents what good output looks
          like — so you can paste it into Cursor, Claude Desktop, or Windsurf
          and ship.
        </p>
        <div className="mt-8 mb-10 flex gap-3 justify-center flex-wrap">
          <a href="#prompts" className="btn btn--primary">
            Browse prompts
          </a>
          <a href="#scenarios" className="btn btn--ghost">
            SRE playbooks
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[760px] mx-auto">
          {stats.map((s) => (
            <div
              key={s.lbl}
              className="bg-white border border-border rounded-xl px-4 py-4 text-left shadow-sm"
            >
              <span className="block text-[26px] font-extrabold tracking-tight bg-grad-brand bg-clip-text text-transparent">
                {s.num}
              </span>
              <div className="text-ink-muted text-[12.5px] font-medium mt-1">
                {s.lbl}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
