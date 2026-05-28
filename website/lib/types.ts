export type CategoryId =
  | "01-discovery"
  | "02-experiment-design"
  | "03-pre-deployment"
  | "04-incident-response"
  | "05-load-testing"
  | "06-disaster-recovery"
  | "07-chaosguard-governance"
  | "08-cross-module-workflows";

export interface Category {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  /** How many prompts this category will ultimately ship with (per the master plan). */
  planned: number;
  /** Future category — surfaced in the UI as "Coming soon" when no prompts exist yet. */
  comingSoon?: boolean;
}

export interface Prompt {
  id: string;
  categoryId: CategoryId;
  title: string;
  /** Short paragraph: what real situation is this for. */
  scenario: string;
  /** The exact text to paste into Cursor / Claude Desktop / Windsurf. */
  prompt: string;
  /** Numbered list of MCP tool calls the agent will make. */
  agentSteps: string[];
  /** What a "good" agent response looks like. */
  expectedOutput: string;
  /** Harness chaos resource types this prompt touches. */
  resourceTypes: string[];
  /** Optional: edge cases, prerequisites, things to watch out for. */
  notes?: string;
}

export interface ScenarioStep {
  title: string;
  /** What the step accomplishes — shown above the prompt. */
  intent: string;
  prompt: string;
}

export interface Scenario {
  id: string;
  title: string;
  /** One-line elevator pitch. */
  tagline: string;
  /** Display duration (e.g. "60–90 min", "~2 hours"). */
  duration: string;
  steps: number;
  /** Long-form context for the playbook detail view. */
  situation: string;
  goal: string;
  resourceTypes: string[];
  definitionOfDone: string[];
  stepsList: ScenarioStep[];
}

export interface ResourceType {
  name: string;
  description: string;
}

export interface SetupStep {
  title: string;
  /** Lightweight markdown body (paragraphs, code blocks, lists). */
  body: string;
}

export interface SetupContent {
  prereqs: string[];
  steps: SetupStep[];
}

export interface SiteMeta {
  title: string;
  subtitle: string;
  tagline: string;
  repoUrl: string;
}
