# Harness Resilience Testing MCP - Prompt Library

A curated library of prompts for the [Harness MCP Server](https://github.com/harness/mcp-server), focused on resilience testing workflows. Every prompt in this library is designed for SREs, platform engineers, and QA teams who want to use the Harness MCP to run chaos experiments, validate system reliability, and build resilience testing into their pipelines — through natural language.

This library is not a generic "here are some prompts" list. Each prompt is tied to a real SRE scenario, maps to specific Harness resource types, and documents what good output looks like.

---

## Browse the Library as a Website

The entire library is also shipped as a **Next.js 15 + TypeScript + Tailwind** app under [`website/`](./website/). It is the easiest way to share the library with non-Git-savvy stakeholders (managers, customers, prospects) and includes search, category filters, one-click copy for every prompt, and a SRE playbook walk-through.

Run it locally:

```bash
cd website
npm install
npm run dev
# open http://localhost:3000
```

The site is configured for **static export** (`next build` → `out/`), so it deploys to Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3, or any static host with no server runtime. See [`website/README.md`](./website/README.md) for per-host instructions and the content-editing guide.

---

## Prerequisites

- Harness MCP Server 2.0 installed and configured (`npx harness-mcp-v2`)
- Harness API key with access to Chaos Engineering and Resilience Testing modules
- An AI client: Claude Desktop, Cursor, Windsurf, or VS Code
- At least one Harness project with Chaos Engineering enabled

See [setup instructions](./docs/setup.md) for getting started.

---

## Prompt Categories

| Category | Description | Prompts |
|---|---|---|
| [01 - Discovery](./prompts/01-discovery/) | Understand what resilience coverage exists for your services | 6 |
| [02 - Experiment Design](./prompts/02-experiment-design/) | Author chaos experiments from scratch using natural language | 7 |
| [03 - Pre-Deployment Gates](./prompts/03-pre-deployment/) | Validate resilience before releasing to production | 5 |
| [04 - Incident Response](./prompts/04-incident-response/) | Use chaos to validate fixes after production incidents | 5 |
| [05 - Load Testing](./prompts/05-load-testing/) | Run and interpret load tests against your services | 4 |
| [06 - Disaster Recovery](./prompts/06-disaster-recovery/) | Validate failover, backup, and recovery procedures | 4 |
| [07 - ChaosGuard & Governance](./prompts/07-chaosguard-governance/) | Set guardrails and audit resilience test activity | 4 |
| [08 - Cross-Module Workflows](./prompts/08-cross-module-workflows/) | Combine chaos, load, and pipeline toolsets in one workflow | 4 |

---

## SRE Scenario Playbooks

The [sre-scenarios](./sre-scenarios/) folder contains end-to-end playbooks mapped to real SRE job situations. Each playbook walks through a complete workflow — from initial diagnosis through experiment execution to post-run interpretation.

| Scenario | Description |
|---|---|
| [New Service Onboarding](./sre-scenarios/new-service-onboarding.md) | First-time resilience coverage for a service entering production |
| [Pre-Production Validation](./sre-scenarios/pre-production-validation.md) | Resilience gate before a major release |
| [Post-Incident Validation](./sre-scenarios/post-incident-validation.md) | Validating a fix after a production outage |
| [Weekly Resilience Review](./sre-scenarios/weekly-resilience-review.md) | Ongoing SRE health check across all services |
| [GameDay Preparation](./sre-scenarios/gameday-preparation.md) | Planning and running a controlled chaos GameDay |

---

## How to Use This Library

Each prompt file follows this format:

```
# Prompt Title

## Scenario
What situation this prompt is for.

## Prompt
The exact text to paste into your AI client.

## What the Agent Will Do
Step-by-step description of what the Harness MCP tools will be called.

## Expected Output
What a good response looks like.

## Resource Types Used
Which Harness chaos resource types this prompt touches.

## Notes
Edge cases, prerequisites, or things to watch for.
```

Copy the prompt text directly into Claude Desktop, Cursor, or whichever AI client you have configured with the Harness MCP. The agent handles the rest.

---

## Resource Types Reference (Resilience Testing)

These are the Harness MCP resource types relevant to resilience testing:

| Resource Type | What It Does |
|---|---|
| `chaos_experiment` | Create, list, get, update, delete chaos experiments |
| `chaos_experiment_run` | Execute and monitor experiment runs |
| `chaos_experiment_template` | Reusable experiment templates from ChaosHub |
| `chaos_experiment_variable` | Runtime variables for parameterized experiments |
| `chaos_probe` | Health validation probes (HTTP, Prometheus, k8s, cmd) |
| `chaos_infrastructure` | Chaos infrastructure registration and management |
| `chaos_k8s_infrastructure` | Kubernetes-specific infrastructure targets |
| `chaos_hub` | Browse available fault catalogs |
| `chaos_fault` | Individual fault definitions and tunable parameters |
| `chaos_network_map` | Service dependency maps for blast radius analysis |
| `chaos_guard_condition` | Individual ChaosGuard safety conditions |
| `chaos_guard_rule` | ChaosGuard rules combining conditions |
| `chaos_recommendation` | AI-generated experiment recommendations per service |
| `chaos_risk` | Risk scoring per service based on coverage gaps |
| `chaos_loadtest` | Load testing definitions and runs |

---

## Contributing

Contributions are welcome. If you have a prompt that solved a real SRE problem with the Harness MCP, open a PR using the template format above. See [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## License

Apache 2.0. See [LICENSE](./LICENSE).
