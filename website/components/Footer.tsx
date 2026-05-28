import { meta } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="max-w-[1200px] mx-auto px-6 py-9 flex items-center justify-between gap-6 flex-wrap">
        <div>
          <strong>Harness MCP · Resilience Prompt Library</strong>
          <p className="mt-1 text-ink-muted text-[13px]">
            Apache 2.0 licensed. Built for the{" "}
            <a
              href={meta.repoUrl}
              target="_blank"
              rel="noopener"
              className="text-brand"
            >
              Harness MCP Server
            </a>
            .
          </p>
        </div>
        <div className="flex gap-[18px]">
          <a href="#prompts" className="text-ink-muted text-sm">
            Prompts
          </a>
          <a href="#scenarios" className="text-ink-muted text-sm">
            Playbooks
          </a>
          <a href="#resources" className="text-ink-muted text-sm">
            Resource Types
          </a>
          <a href="#setup" className="text-ink-muted text-sm">
            Setup
          </a>
        </div>
      </div>
    </footer>
  );
}
