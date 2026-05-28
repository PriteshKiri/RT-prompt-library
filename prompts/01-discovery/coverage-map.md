# Resilience Coverage Map

## Scenario

You are starting a new sprint or a quarterly review and you need to understand which services in your project have chaos experiments and which services have zero coverage. This is the baseline audit.

## Prompt

```
I want a full resilience coverage audit for this project.

1. List all chaos experiments in the project and group them by the service they target.
2. For each service that has experiments, show the experiment names and the last time any of them were run.
3. Identify any services registered in the project that have no chaos experiments at all.
4. Pull the chaos_risk data and highlight the top 5 services with the highest unmitigated risk score.

Give me the output as a summary table, then a prioritized list of services that need experiments created.
```

## What the Agent Will Do

1. Calls `harness_list(resource_type="chaos_experiment")` to retrieve all experiments in the project
2. Calls `harness_list(resource_type="chaos_experiment_run")` to get recent run history per experiment
3. Calls `harness_list(resource_type="chaos_risk")` to pull risk scores across services
4. Correlates experiments to services and identifies gaps
5. Returns a structured summary table and prioritized list

## Expected Output

A table with columns: Service Name, Experiment Count, Last Run Date, Risk Score. Below it, a ranked list of services with no coverage or high risk and no recent runs.

## Resource Types Used

- `chaos_experiment`
- `chaos_experiment_run`
- `chaos_risk`

## Notes

If your project has many services, the agent may need to paginate. You can scope this to a specific environment by adding "filter to the production environment only" to the prompt.
