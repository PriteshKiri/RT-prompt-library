# Contributing

Contributions to this prompt library are welcome. If you've used the Harness MCP to solve a real resilience testing problem that isn't covered here, open a PR.

## What Makes a Good Prompt

A good prompt for this library meets these criteria:

- It maps to a real SRE scenario, not a synthetic one
- It uses specific Harness chaos resource types (see the resource types table in the main README)
- It documents what the agent will actually do, not just what you want it to do
- It has a clear "expected output" section so someone can validate the prompt works
- It includes notes on edge cases, prerequisites, and what can go wrong

## Format

Every prompt file must follow this structure:

```markdown
# Prompt Title

## Scenario
[One paragraph. What real situation is this for?]

## Prompt
[The exact prompt text inside a code block. Use [PLACEHOLDER] for values the user must fill in.]

## What the Agent Will Do
[Numbered list of MCP tool calls the agent will make.]

## Expected Output
[Description of what a good agent response looks like.]

## Resource Types Used
[Bulleted list of Harness chaos resource types this prompt touches.]

## Notes
[Edge cases, prerequisites, things to be careful about.]
```

## Where to Put It

- If it's a standalone prompt, add it to the relevant category under `prompts/`
- If it's a multi-step workflow, add it under `sre-scenarios/`
- Update the README for the category folder to include your new file in the table

## Validation

Before opening a PR, confirm your prompt has been run against a real Harness account with Chaos Engineering enabled and produced the expected output. Untested prompts will be marked as `needs-validation` until someone can verify them.

## What We Are Not Looking For

- Prompts that work with the old Harness CE MCP (6-tool version) and not MCP 2.0
- Prompts that are generic and not specific to resilience testing workflows
- Prompts without an expected output section
