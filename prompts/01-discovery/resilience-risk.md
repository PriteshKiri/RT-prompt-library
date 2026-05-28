# Service Resilience Risk Scan

## Scenario

You need to prioritize which services to test next. Rather than guessing, you want to pull Harness's risk scoring to find out which services have the highest unmitigated risk — meaning they carry known failure risks with no experiment coverage to validate how they respond.

## Prompt

```
Pull the resilience risk data for all services in this project.

1. List every service with a risk score, sorted from highest to lowest.
2. For each high-risk service, tell me what the contributing risk factors are — is it untested faults, no probe coverage, no recent runs, or something else?
3. Cross-reference with chaos_recommendation data — are there any AI-generated experiment recommendations for the high-risk services that we haven't acted on yet?
4. Flag any service that has been high-risk for more than 30 days with no new experiments created.

I want to use this to build a prioritized sprint backlog for the resilience testing team.
```

## What the Agent Will Do

1. Calls `harness_list(resource_type="chaos_risk")` to pull risk scores for all services
2. Calls `harness_list(resource_type="chaos_recommendation")` to pull pending AI recommendations
3. Calls `harness_list(resource_type="chaos_experiment_run")` to check recency of test activity
4. Correlates the three datasets and returns a prioritized, actionable list

## Expected Output

A ranked list of services with their risk score, top risk factors, and any pending recommendations. A separate flag list of services that have been stale for 30+ days with no new resilience testing.

## Resource Types Used

- `chaos_risk`
- `chaos_recommendation`
- `chaos_experiment_run`

## Notes

This is the right prompt to run at the start of a quarterly business review or before planning a GameDay. The recommendations data surfaces faults that Harness has identified as relevant but not yet tested against a service.
