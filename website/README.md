# Prompt Library — Website (Next.js)

A Next.js 15 + TypeScript + Tailwind app that surfaces the entire prompt library in a clean, shareable UI. Static-exported so it can be hosted on **Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3, or any static host** with zero config.

## Stack

- **Next.js 15** (App Router) with **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS 3** with a custom design token set
- **lucide-react** for icons
- **Static export** (`output: "export"`) — no server needed

## Project layout

```
website/
├── app/
│   ├── layout.tsx           # Root layout, font loading
│   ├── page.tsx             # Composes all sections
│   └── globals.css          # Tailwind + custom component classes
├── components/
│   ├── Nav.tsx              # Sticky top nav
│   ├── Hero.tsx             # Headline + auto-computed stat tiles
│   ├── Why.tsx              # 4 value cards
│   ├── PromptsSection.tsx   # Search + filter + grid + modal (client)
│   ├── ScenariosSection.tsx # SRE playbook grid + modal (client)
│   ├── ResourceTypes.tsx    # Reference grid (server-rendered)
│   ├── SetupSection.tsx     # Sticky prereqs + numbered steps
│   ├── Footer.tsx
│   ├── Modal.tsx            # Reusable modal w/ escape + body lock
│   ├── PromptDetail.tsx     # Prompt body inside modal
│   ├── ScenarioDetail.tsx   # Scenario body inside modal
│   └── CopyButton.tsx       # Clipboard button with success state
├── lib/
│   ├── types.ts             # Strict types: Category, Prompt, Scenario…
│   ├── markdown.ts          # Tiny safe markdown renderer
│   ├── clipboard.ts         # Clipboard with insecure-context fallback
│   └── data/
│       ├── index.ts         # Aggregator (single import surface)
│       ├── meta.ts          # Site meta + repo URL
│       ├── categories.ts    # 8 categories (some marked comingSoon)
│       ├── prompts.ts       # All standalone prompts (typed)
│       ├── scenarios.ts     # All SRE playbooks (typed)
│       ├── resourceTypes.ts # Chaos resource type reference
│       └── setup.ts         # Setup steps shown on the page
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.ts           # static export
└── .gitignore
```

## Local development

```bash
cd website
npm install
npm run dev
# open http://localhost:3000
```

Edits to `lib/data/*` hot-reload in the browser.

## Other useful commands

```bash
npm run typecheck   # tsc --noEmit (strict TypeScript)
npm run build       # produces ./out as a fully static site
```

## Adding content

All content lives under `lib/data/`. Everything is strictly typed in `lib/types.ts`, so your editor will autocomplete fields.

### Add a new prompt

Open `lib/data/prompts.ts` and append:

```ts
{
  id: "my-new-prompt",
  categoryId: "01-discovery",          // must match a category id
  title: "My New Prompt",
  scenario: "What real situation this is for.",
  prompt: `The exact text to paste into the AI client.

Use [PLACEHOLDERS] where the user should fill in values.`,
  agentSteps: [
    "Calls `harness_list(...)` to do X",
    "Calls `harness_get(...)` to do Y",
  ],
  expectedOutput: "What a good response looks like.",
  resourceTypes: ["chaos_experiment", "chaos_risk"],
  notes: "Optional edge cases and prerequisites.",
}
```

The card, search, filter, and modal all pick it up automatically — no other file changes needed.

### Add a new SRE playbook

Open `lib/data/scenarios.ts` and append an object following the `Scenario` type. Each playbook step has its own copy button in the rendered modal.

### Add a new category

Add to `lib/data/categories.ts` and reference its `id` in your prompts. Empty categories are hidden from the filter bar automatically.

## Deploy

### Vercel (recommended — zero config)

```bash
cd website
npx vercel
```

Or click "Import Project" in the Vercel dashboard and point it at this repo with the `website/` folder as the root directory.

### Netlify / Cloudflare Pages

| Setting          | Value      |
| ---------------- | ---------- |
| Base directory   | `website`  |
| Build command    | `npm run build` |
| Publish / output | `out`      |
| Node version     | 18+        |

### GitHub Pages

1. Run `npm run build` — output goes to `website/out/`
2. Either commit `website/out/` to a `gh-pages` branch, or use a GitHub Action (e.g. `actions/upload-pages-artifact`) pointed at `website/out`
3. Repo → Settings → Pages → set source to the pages workflow / branch

### Any static host (S3, nginx, etc.)

Upload the contents of `website/out/` and serve `index.html`.

## Why static export?

- **Cheaper, faster, simpler** — no server runtime, no cold starts
- **Works everywhere** — no Vercel lock-in, no serverless functions needed
- **All content is build-time** — the prompt library is curated, not user-generated, so there is no reason to render on demand

If you later want dynamic features (auth, API routes, ISR), remove `output: "export"` from `next.config.ts` and deploy to Vercel.
