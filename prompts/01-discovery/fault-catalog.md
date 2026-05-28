# Fault Catalog Exploration

## Scenario

Before designing an experiment, you want to know what faults are available for a specific target — Kubernetes pods, AWS EC2 instances, network layer, JVM processes, etc. This prevents you from designing experiments around faults that don't exist yet in your ChaosHub.

## Prompt

```
I need to understand what chaos faults are available before I design an experiment.

1. List all available chaos hubs connected to this project.
2. From the enterprise ChaosHub, show me all faults organized by category: Kubernetes, AWS, GCP, Azure, Network, JVM, and Linux.
3. For each category, tell me what the fault does and what parameters I can tune.
4. I am particularly interested in faults that target [FILL IN: pod networking / AWS EC2 / JVM memory / node pressure].

Give me enough detail to decide which fault to use in my experiment.
```

## What the Agent Will Do

1. Calls `harness_list(resource_type="chaos_hub")` to identify available hubs
2. Calls `harness_list(resource_type="chaos_fault")` with category filters
3. Calls `harness_get(resource_type="chaos_fault", resource_id="<fault-id>")` for detailed tunable parameters on faults of interest
4. Returns organized fault descriptions with tunable fields

## Expected Output

A grouped list of faults by platform/category. For each fault: name, what it injects, key tunables (duration, affected targets, intensity), and any prerequisites for using it.

## Resource Types Used

- `chaos_hub`
- `chaos_fault`

## Notes

Replace `[FILL IN: ...]` with the specific target you care about. If you are working with a custom ChaosHub or a private fork, the agent will discover that hub too as long as it is connected to your Harness project.
