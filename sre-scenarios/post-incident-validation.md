# SRE Scenario: Post-Incident Validation

## Situation

A production incident just closed. The team has a root cause, a fix has been deployed, and a post-mortem is in progress. The SRE team needs to validate the fix through controlled failure injection — not just manual testing — before marking the incident fully resolved and writing the post-mortem action items as complete.

## Goal

Reproduce the original failure condition in a controlled environment, validate that the fix holds, produce evidence for the post-mortem, and create a permanent experiment to catch regressions.

---

## Workflow

### Step 1: Characterize the Incident as a Failure Mode

**Prompt:**
```
We had a production incident. Here is the summary:
- Affected service: [SERVICE_NAME]
- Date/time: [DATE_TIME]
- What happened: [INCIDENT_SUMMARY — e.g. "pods crashed due to OOM kill under high traffic, causing 15 minutes of 503s"]
- Root cause: [ROOT_CAUSE — e.g. "memory limit set too low, no graceful degradation when approaching limit"]
- Fix deployed: [FIX_SUMMARY — e.g. "increased memory limit, added memory threshold alerting, added circuit breaker on retry logic"]

Map this incident to a chaos fault:
1. What fault type from the enterprise ChaosHub most closely represents this failure condition?
2. What probe would validate that the fix works?
3. What pass condition should I set — what does "healthy recovery" look like for this service?
4. Is there an existing chaos experiment for [SERVICE_NAME] that already covers this fault type?

Give me a recommendation before I proceed.
```

---

### Step 2: Create or Update the Validation Experiment

**Prompt (if no existing experiment):**
```
There is no existing experiment for this failure mode. Create one.

Service: [SERVICE_NAME]
Fault: [FAULT_TYPE identified in Step 1]
Target: [DEPLOYMENT_NAME] in the staging environment
Probe: [PROBE_TYPE] checking [ENDPOINT_OR_METRIC], continuous mode, every 10 seconds
Pass condition: [PASS_CONDITION from Step 1]
Chaos duration: [DURATION_SECONDS] seconds
Experiment name: [SERVICE_NAME]-[FAULT_TYPE]-post-incident-validation

Show me the configuration for review before creating.
```

**Prompt (if existing experiment needs updating):**
```
There is an existing experiment: [EXPERIMENT_NAME]. Review its configuration.

The incident revealed that our probe conditions were not tight enough — the experiment was passing but the service was still degraded.

Update the experiment to:
1. Add a new probe checking [ADDITIONAL_CHECK] in addition to the existing probe
2. Change the pass threshold to [NEW_THRESHOLD]
3. Reduce the chaos duration from [OLD_DURATION] to [NEW_DURATION] to reflect the tighter recovery window our fix should now achieve

Show me the diff before saving.
```

---

### Step 3: Run the Validation

**Prompt:**
```
Run the validation experiment [EXPERIMENT_NAME] in staging against the current deployed version of [SERVICE_NAME] (which includes the fix).

Monitor the run and report:
1. Did all probes pass throughout the run?
2. What was the resilience score?
3. At what point during the run did the service recover?
4. Were there any probe failures that recovered before the run ended?

If the run fails, tell me at which probe check it failed and what the service state was at that point.
```

---

### Step 4: Generate Post-Mortem Evidence

**Prompt:**
```
The validation experiment passed. Generate a post-mortem evidence block for [SERVICE_NAME].

Include:
- Incident summary (from what I provided in Step 1)
- Experiment name and configuration used for validation
- Run result: resilience score, probe outcomes, recovery time
- Statement confirming the fix was validated through chaos testing on [DATE]
- Recommendation to add this experiment to the regular pre-deployment gate for [SERVICE_NAME]

Write this in the style of a post-mortem action item that is now marked complete.
```

---

### Step 5: Promote to Permanent Coverage

**Prompt:**
```
This experiment should not be a one-off. Promote it to permanent coverage:

1. Remove the "post-incident-validation" tag and rename it to [SERVICE_NAME]-[FAULT_TYPE]-resilience-check
2. Add it to the pre-deployment gate for [SERVICE_NAME] so it runs on every release
3. Schedule it to run weekly in staging as a regression check
4. Set a ChaosGuard condition that alerts the SRE team if this experiment has not been run in more than 14 days
```

---

## Resource Types Used Across This Workflow

- `chaos_fault`
- `chaos_probe`
- `chaos_experiment`
- `chaos_experiment_run`
- `chaos_guard_condition`

---

## Time to Complete

Steps 1 through 4 should take 60-90 minutes for an SRE familiar with the incident. Step 5 is a 10-minute follow-up.

---

## Definition of Done

- [ ] Failure mode mapped to a specific chaos fault
- [ ] Validation experiment created or updated
- [ ] Experiment passed in staging with the fixed version
- [ ] Post-mortem evidence block generated
- [ ] Experiment promoted to permanent coverage
- [ ] Experiment added to pre-deployment gate
