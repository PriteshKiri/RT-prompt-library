# Pre-Deployment Resilience Check

## Scenario

Your team is 1-2 hours from pushing a significant release to production. Before promoting, you want to quickly verify that all the existing chaos experiments for the affected services still pass — confirming your recent code changes haven't introduced regressions in how the service handles failures.

## Prompt

```
We are about to deploy [SERVICE_NAME] version [VERSION_TAG] to production. Before we promote, I need a pre-deployment resilience check.

1. List all chaos experiments that target [SERVICE_NAME].
2. For each experiment, show me the last run result — did it pass or fail, what was the resilience score, and when was it last run?
3. Identify any experiments that haven't been run in the last [N] days — those are coverage gaps.
4. Run the top 3 highest-priority experiments against [SERVICE_NAME] in the staging environment right now.
5. After the runs complete, give me a go/no-go recommendation based on the results. If any experiment fails or the resilience score drops below 80, the recommendation should be no-go with a clear explanation of what failed.
```

## What the Agent Will Do

1. Calls `harness_list(resource_type="chaos_experiment")` filtered to the target service
2. Calls `harness_list(resource_type="chaos_experiment_run")` to retrieve run history and resilience scores
3. Identifies stale experiments (no runs in the last N days)
4. Calls `harness_execute(resource_type="chaos_experiment_run", action="run")` for the top 3 experiments in staging
5. Polls for results and returns go/no-go with reasoning

## Expected Output

A summary table of all experiments for the service with last run status and score. A list of stale experiments. Run results for the 3 executed experiments. A clear go/no-go decision with the reasoning.

## Resource Types Used

- `chaos_experiment`
- `chaos_experiment_run`

## Notes

Replace `[N]` with your team's freshness threshold — 7 days is a reasonable default for weekly releases, 14 days for less frequent deploys. Only run experiments in the staging environment, not production, during a pre-deployment gate. The agent will confirm before executing runs.
