import {
  Boxes,
  ClipboardCheck,
  Shield,
  Workflow,
  type LucideIcon,
} from "lucide-react";

interface ValueCard {
  icon: LucideIcon;
  title: string;
  body: string;
}

const cards: ValueCard[] = [
  {
    icon: Boxes,
    title: "Real SRE scenarios",
    body: "Every prompt maps to a concrete situation — new service onboarding, pre-deploy gates, post-incident validation, GameDays.",
  },
  {
    icon: ClipboardCheck,
    title: "Predictable outputs",
    body: "Each prompt documents which MCP tools the agent will call and what a good response looks like. No guessing.",
  },
  {
    icon: Shield,
    title: "Safe by default",
    body: "Production-targeted prompts pair with ChaosGuard guardrails — time windows, replica caps, approval gates, kill switches.",
  },
  {
    icon: Workflow,
    title: "End-to-end workflows",
    body: "Beyond single prompts — multi-step playbooks that walk through discovery, design, execution, and post-run reporting.",
  },
];

export default function Why() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 -mt-7 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-border rounded-2xl p-5 shadow-md">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.title} className="p-4 rounded-xl">
              <div className="w-10 h-10 rounded-[10px] grid place-items-center mb-3 bg-brand/10 text-brand">
                <Icon size={20} />
              </div>
              <h3 className="text-[15px] font-bold mb-1">{c.title}</h3>
              <p className="text-ink-muted text-[13.5px] m-0">{c.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
