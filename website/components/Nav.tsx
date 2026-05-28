import { Github } from "lucide-react";
import { meta } from "@/lib/data";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="flex items-center gap-3 text-ink no-underline hover:no-underline"
        >
          <span className="w-9 h-9 rounded-[10px] bg-grad-brand text-white grid place-items-center shadow-sm">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              <path
                d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 4l3-3 3 3-3 3-3-3z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <strong className="text-[14px] font-bold">Harness MCP</strong>
            <span className="text-[12px] text-ink-muted">
              Resilience Prompt Library
            </span>
          </span>
        </a>
        <nav className="flex items-center gap-1.5">
          <a
            href="#prompts"
            className="hidden sm:inline-block text-ink-soft font-medium px-3 py-2 rounded-lg text-sm hover:bg-bg-alt no-underline"
          >
            Prompts
          </a>
          <a
            href="#scenarios"
            className="hidden sm:inline-block text-ink-soft font-medium px-3 py-2 rounded-lg text-sm hover:bg-bg-alt no-underline"
          >
            SRE Playbooks
          </a>
          <a
            href="#resources"
            className="hidden md:inline-block text-ink-soft font-medium px-3 py-2 rounded-lg text-sm hover:bg-bg-alt no-underline"
          >
            Resource Types
          </a>
          <a
            href="#setup"
            className="hidden md:inline-block text-ink-soft font-medium px-3 py-2 rounded-lg text-sm hover:bg-bg-alt no-underline"
          >
            Setup
          </a>
          <a
            href={meta.repoUrl}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 bg-ink text-white rounded-lg px-3.5 py-2 font-semibold text-sm hover:bg-[#1a2440] no-underline"
          >
            <Github size={14} />
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
