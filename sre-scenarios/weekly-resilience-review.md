# SRE Scenario: Weekly Resilience Review

## Situation

The SRE team runs a weekly health check across all services. Part of that review is resilience posture — which experiments ran this week, what the results were, which services regressed, and what needs attention next week. This is a standing process, not a one-time activity.

## Goal

A repeatable weekly prompt sequence that gives the on-call SRE a complete picture of resilience health across the project in under 30 minutes.

---

## Workflow

### The Weekly Review Prompt (Single Prompt, Full Review)

This single prompt covers the full weekly review. Run it at the start of your resilience review session.

**Prompt:**
```
Run the weekly resilience review for this project. Cover the last 7 days.

Section 1 - Activity Summary:
- How many chaos experiments were run in the last 7 days?
- Which services were tested and which were not?
- What was the average resilience score across all runs?
- Were there any experiment runs that failed? List them with their scores and the faults that caused failures.

Section 2 - Coverage Gaps:
- Which services in the project have had no experiment runs in the last 14 days?
- Are there services with a chaos_risk score above [THRESHOLD — e.g. 70] and no runs in the last 7 days?
- Are there any pending chaos_recommendation entries that have not been acted on for more than [N] days?

Section 3 - Infrastructure Health:
- List all registered chaos infrastructures and their current status — are any offline or degraded?
- Are there any ChaosGuard rule violations logged in the last 7 days?

Section 4 - Trend:
- Compare this week's average resilience score to last week's. Is it trending up, down, or flat?
- Which service had the biggest resilience score drop this week?

Section 5 - Next Week Priorities:
- Based on Sections 2 and 4, give me a ranked list of 5 actions for next week: services to test, experiments to create, and infrastructure issues to resolve.

Format this as a structured weekly report I can share in our SRE sync.
```

---

## What the Agent Will Do

1. Calls `harness_list(resource_type="chaos_experiment_run")` with a 7-day date filter
2. Calls `harness_list(resource_type="chaos_risk")` to identify high-risk uncovered services
3. Calls `harness_list(resource_type="chaos_recommendation")` to check pending recommendations
4. Calls `harness_list(resource_type="chaos_infrastructure")` to verify infrastructure health
5. Pulls two weeks of run data to compute trend comparison
6. Returns a structured five-section report

---

## Expected Output

A structured report with five sections. The "Next Week Priorities" section should contain 5 specific, actionable items — not vague suggestions. Each item should name a specific service or experiment.

---

## Resource Types Used

- `chaos_experiment_run`
- `chaos_risk`
- `chaos_recommendation`
- `chaos_infrastructure`
- `chaos_experiment`
- `chaos_guard_rule`

---

## How to Customize This for Your Team

Replace `[THRESHOLD]` with your team's risk score cutoff for escalation. Replace `[N]` with your recommendation staleness window. If your team has a Slack or ticketing integration, add this line to the prompt: "After generating the report, create a summary in Slack channel [CHANNEL_NAME] with a link to the full report."

---

## Time to Complete

Under 5 minutes of prompt input. Agent processing and output takes 2-5 minutes depending on project size. Total review time including reading and discussing output: 20-30 minutes.
