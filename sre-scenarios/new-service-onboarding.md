# SRE Scenario: New Service Onboarding

## Situation

A new microservice is being promoted to production. The SRE team needs to establish baseline resilience coverage before the service goes live. There are no existing chaos experiments for this service, the team may not know which faults are most relevant, and they need to set this up without spending days on it.

## Goal

Go from zero coverage to a baseline resilience posture — at least 3 experiments covering the most common failure modes — before the first production release.

---

## Workflow

### Step 1: Understand the Service

Start by pulling context on the service from the platform.

**Prompt:**
```
The service [SERVICE_NAME] is being onboarded to production. I need to understand it before designing chaos experiments.

1. Check the chaos_network_map for this service and show me all its upstream and downstream dependencies.
2. Look up the service in the project and tell me: what environment is it deploying to, how many replicas does it run, and what infrastructure is it on (Kubernetes namespace, cloud provider)?
3. Pull any existing chaos_recommendation entries for this service — has Harness already identified experiments we should be running?
```

**What You Learn:** The dependency graph, deployment footprint, and any pre-existing recommendations. This shapes what experiments you design.

---

### Step 2: Design the Baseline Experiment Set

Based on what you learned in Step 1, design three experiments covering the three most common failure modes for Kubernetes services.

**Prompt:**
```
Based on the context from Step 1, design three chaos experiments for [SERVICE_NAME]:

Experiment 1 - Pod failure:
- Fault: pod-delete
- Target: [N] pod(s) from the [SERVICE_NAME] deployment
- Probe: HTTP check on [HEALTH_ENDPOINT] with continuous mode, every 5 seconds
- Duration: 60 seconds
- Pass condition: service recovers within 90 seconds

Experiment 2 - Resource pressure:
- Fault: pod-cpu-hog or pod-memory-hog (whichever is more relevant based on the service type)
- Target: all pods in the deployment
- Probe: HTTP check on [HEALTH_ENDPOINT] checking for 200 responses
- Duration: 120 seconds
- Pass condition: service does not return 5xx during the stress window

Experiment 3 - Network latency to upstream:
- Fault: pod-network-latency targeting egress to [TOP_UPSTREAM_DEPENDENCY from Step 1]
- Probe: HTTP check on [SERVICE_NAME]'s endpoint monitoring response time
- Duration: 90 seconds
- Pass condition: response times stay under [MAX_LATENCY_MS]ms

Create all three experiments. Show me each configuration for review before saving.
```

---

### Step 3: Set ChaosGuard Rules

Before running anything, set safety boundaries.

**Prompt:**
```
Before I run the new experiments for [SERVICE_NAME], set up ChaosGuard rules:

1. Restrict experiments to the staging environment only until the service has passed 3 clean runs.
2. Limit blast radius to maximum [N] pods per experiment.
3. Block any experiment from running outside business hours [TIME_WINDOW].

Create these as conditions and combine into a single rule for [SERVICE_NAME] onboarding.
```

---

### Step 4: Run the Baseline

Run all three experiments in staging and collect the initial resilience scores.

**Prompt:**
```
Run all three baseline experiments for [SERVICE_NAME] in the staging environment.

After all three runs complete:
1. Show me the resilience score for each experiment.
2. Flag any experiment that scored below 80.
3. For any failures, show me the probe results at each check interval so I can identify exactly when the service broke.
4. Generate a baseline resilience report for [SERVICE_NAME] that I can save as the starting benchmark.
```

---

### Step 5: Document the Baseline

**Prompt:**
```
Generate a resilience baseline summary for [SERVICE_NAME] that includes:
- The three experiments created and their configurations
- Run results and resilience scores from Step 4
- The ChaosGuard rules in place
- Recommended next experiments based on chaos_recommendation data
- Any risks identified in the chaos_risk data that are not yet covered

Format this as a document I can share with the service team and add to the service's runbook.
```

---

## Resource Types Used Across This Workflow

- `chaos_network_map`
- `chaos_recommendation`
- `chaos_risk`
- `chaos_fault`
- `chaos_probe`
- `chaos_experiment`
- `chaos_experiment_run`
- `chaos_guard_condition`
- `chaos_guard_rule`
- `chaos_infrastructure`

---

## Time to Complete

An experienced SRE using these prompts should be able to go from Step 1 to Step 4 in under 2 hours, including review time between steps.

---

## Definition of Done

- [ ] Service dependency map reviewed
- [ ] Three baseline experiments created and reviewed
- [ ] ChaosGuard rules in place
- [ ] All three experiments run in staging with results recorded
- [ ] Baseline report generated and shared with service team
- [ ] Experiments scheduled for regular re-run (weekly or on every deploy)
