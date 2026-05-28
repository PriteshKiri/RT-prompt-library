# Validate Fix After Production Incident

## Scenario

Your team had a production incident — for example, a pod crash loop that took down the payments service for 12 minutes. You've shipped a fix (a readiness probe update, a circuit breaker configuration, a retry policy). Now you need to confirm that under the same failure condition, the service now recovers as expected.

## Prompt

```
We had a production incident on [DATE] where [BRIEF_DESCRIPTION_OF_INCIDENT]. We believe the root cause was [ROOT_CAUSE]. We've shipped a fix — [BRIEF_DESCRIPTION_OF_FIX].

I need to validate this fix with a chaos experiment.

1. Check if there is an existing chaos experiment for [SERVICE_NAME] that covers [FAULT_TYPE — e.g. pod-delete / network-latency / cpu-stress].
2. If an experiment exists, show me its configuration and the results from its last run.
3. If no experiment exists, design one that reproduces the failure condition described above with an HTTP probe checking [HEALTH_ENDPOINT] and a chaos duration of [DURATION_SECONDS] seconds.
4. Run the experiment in the staging environment against the version that includes our fix.
5. Report the result — did the service recover within the expected window, did the probe pass, and what was the resilience score?

If the experiment passes, generate a summary I can include in our post-mortem document confirming the fix was validated through chaos testing.
```

## What the Agent Will Do

1. Calls `harness_list(resource_type="chaos_experiment")` to check for existing coverage of this fault type
2. If no existing experiment: calls `harness_get(resource_type="chaos_fault")` and `harness_create(resource_type="chaos_probe")` then `harness_create(resource_type="chaos_experiment")`
3. Calls `harness_execute` to run the experiment in staging
4. Polls `harness_get(resource_type="chaos_experiment_run")` for results
5. Returns pass/fail with resilience score and a human-readable summary

## Expected Output

Experiment run result with resilience score, probe outcomes (pass/fail at each check interval), and recovery time. If the experiment passes, a one-paragraph post-mortem summary confirming the fix was validated.

## Resource Types Used

- `chaos_experiment`
- `chaos_experiment_run`
- `chaos_fault`
- `chaos_probe`

## Notes

Be specific about the fault type and health endpoint. The more precise your incident description, the more targeted the experiment will be. If you are reproducing a network issue, use the network-latency prompt in the experiment design folder as a starting point before running this workflow.
