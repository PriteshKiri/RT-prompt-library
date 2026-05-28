import { setup } from "@/lib/data";
import { inlineMd, renderBlocks } from "@/lib/markdown";

export default function SetupSection() {
  return (
    <section id="setup" className="section--alt">
      <div className="section">
        <div className="mb-8 max-w-[760px]">
          <span className="eyebrow">Setup</span>
          <h2 className="text-[28px] sm:text-[38px] font-extrabold tracking-tight leading-tight mb-3">
            Get the MCP running in 5 minutes
          </h2>
          <p className="text-ink-muted text-base m-0 max-w-[720px]">
            What you need, where to put it, and how to verify the connection
            from Cursor, Claude Desktop, or Windsurf.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          <aside className="bg-white border border-border rounded-xl p-5 self-start lg:sticky lg:top-24">
            <h4 className="m-0 mb-3 text-[13px] uppercase tracking-[0.08em] text-ink-muted font-bold">
              Prerequisites
            </h4>
            <ul className="check-bullet list-none p-0 m-0 grid gap-2">
              {setup.prereqs.map((p, i) => (
                <li
                  key={i}
                  dangerouslySetInnerHTML={{ __html: inlineMd(p) }}
                />
              ))}
            </ul>
          </aside>

          <div className="grid gap-3.5">
            {setup.steps.map((s, i) => (
              <article
                key={i}
                className="bg-white border border-border rounded-xl px-6 py-5"
              >
                <div className="flex items-center gap-3 mb-3.5">
                  <div className="w-7 h-7 grid place-items-center rounded-lg bg-grad-brand text-white font-bold text-[13px]">
                    {i + 1}
                  </div>
                  <h3 className="m-0 font-bold text-base">{s.title}</h3>
                </div>
                <div
                  className="md-body"
                  dangerouslySetInnerHTML={{ __html: renderBlocks(s.body) }}
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
