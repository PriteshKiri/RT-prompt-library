import type { Scenario } from "../types";

/**
 * Multi-step SRE playbooks. Each scenario chains several prompts into
 * a single workflow with a Definition of Done.
 */
export const scenarios: Scenario[] = [
  {
    id: "new-service-onboarding",
    title: "New Service Onboarding",
    tagline: "From zero coverage to baseline resilience in under 2 hours.",
    duration: "~2 hours",
    steps: 5,
    situation:
      "A new microservice is being promoted to production. The SRE team needs to establish baseline resilience coverage before the service goes live. There are no existing chaos experiments for this service, the team may not know which faults are most relevant, and they need to set this up without spending days on it.",
    goal: "Go from zero coverage to a baseline resilience posture — at least 3 experiments covering the most common failure modes — before the first production release.",
    resourceTypes: [
      "chaos_network_map",
      "chaos_recommendation",
      "chaos_risk",
      "chaos_fault",
      "chaos_probe",
      "chaos_experiment",
      "chaos_experiment_run",
      "chaos_guard_condition",
      "chaos_guard_rule",
      "chaos_infrastructure",
    ],
    definitionOfDone: [
      "Service dependency map reviewed",
      "Three baseline experiments created and reviewed",
      "ChaosGuard rules in place",
      "All three experiments run in staging with results recorded",
      "Baseline report generated and shared with service team",
      "Experiments scheduled for regular re-run (weekly or on every deploy)",
    ],
    stepsList: [
      {
        title: "Understand the Service",
        intent:
          "Pull context on the service: dependencies, deployment footprint, and any pre-existing recommendations.",
        prompt: `The service [SERVICE_NAME] is being onboarded to production. I need to understand it before designing chaos experiments.

1. Check the chaos_network_map for this service and show me all its upstream and downstream dependencies.
2. Look up the service in the project and tell me: what environment is it deploying to, how many replicas does it run, and what infrastructure is it on (Kubernetes namespace, cloud provider)?
3. Pull any existing chaos_recommendation entries for this service — has Harness already identified experiments we should be running?`,
      },
      {
        title: "Design the Baseline Experiment Set",
        intent:
          "Design three experiments covering pod failure, resource pressure, and upstream network latency.",
        prompt: `Based on the context from Step 1, design three chaos experiments for [SERVICE_NAME]:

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

Create all three experiments. Show me each configuration for review before saving.`,
      },
      {
        title: "Set ChaosGuard Rules",
        intent: "Set safety boundaries before running anything.",
        prompt: `Before I run the new experiments for [SERVICE_NAME], set up ChaosGuard rules:

1. Restrict experiments to the staging environment only until the service has passed 3 clean runs.
2. Limit blast radius to maximum [N] pods per experiment.
3. Block any experiment from running outside business hours [TIME_WINDOW].

Create these as conditions and combine into a single rule for [SERVICE_NAME] onboarding.`,
      },
      {
        title: "Run the Baseline",
        intent:
          "Run all three experiments in staging and collect the initial resilience scores.",
        prompt: `Run all three baseline experiments for [SERVICE_NAME] in the staging environment.

After all three runs complete:
1. Show me the resilience score for each experiment.
2. Flag any experiment that scored below 80.
3. For any failures, show me the probe results at each check interval so I can identify exactly when the service broke.
4. Generate a baseline resilience report for [SERVICE_NAME] that I can save as the starting benchmark.`,
      },
      {
        title: "Document the Baseline",
        intent:
          "Generate a shareable baseline summary for the service team and runbook.",
        prompt: `Generate a resilience baseline summary for [SERVICE_NAME] that includes:
- The three experiments created and their configurations
- Run results and resilience scores from Step 4
- The ChaosGuard rules in place
- Recommended next experiments based on chaos_recommendation data
- Any risks identified in the chaos_risk data that are not yet covered

Format this as a document I can share with the service team and add to the service's runbook.`,
      },
    ],
  },

  {
    id: "post-incident-validation",
    title: "Post-Incident Validation",
    tagline:
      "Reproduce the failure, validate the fix, and produce post-mortem evidence.",
    duration: "60–90 min",
    steps: 5,
    situation:
      "A production incident just closed. The team has a root cause, a fix has been deployed, and a post-mortem is in progress. The SRE team needs to validate the fix through controlled failure injection — not just manual testing — before marking the incident fully resolved.",
    goal: "Reproduce the original failure condition in a controlled environment, validate that the fix holds, produce evidence for the post-mortem, and create a permanent experiment to catch regressions.",
    resourceTypes: [
      "chaos_fault",
      "chaos_probe",
      "chaos_experiment",
      "chaos_experiment_run",
      "chaos_guard_condition",
    ],
    definitionOfDone: [
      "Failure mode mapped to a specific chaos fault",
      "Validation experiment created or updated",
      "Experiment passed in staging with the fixed version",
      "Post-mortem evidence block generated",
      "Experiment promoted to permanent coverage",
      "Experiment added to pre-deployment gate",
    ],
    stepsList: [
      {
        title: "Characterize the Incident as a Failure Mode",
        intent:
          "Map the production incident to a specific chaos fault, probe, and pass condition.",
        prompt: `We had a production incident. Here is the summary:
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

Give me a recommendation before I proceed.`,
      },
      {
        title: "Create or Update the Validation Experiment",
        intent:
          "Either create a brand new validation experiment or tighten an existing one.",
        prompt: `There is no existing experiment for this failure mode. Create one.

Service: [SERVICE_NAME]
Fault: [FAULT_TYPE identified in Step 1]
Target: [DEPLOYMENT_NAME] in the staging environment
Probe: [PROBE_TYPE] checking [ENDPOINT_OR_METRIC], continuous mode, every 10 seconds
Pass condition: [PASS_CONDITION from Step 1]
Chaos duration: [DURATION_SECONDS] seconds
Experiment name: [SERVICE_NAME]-[FAULT_TYPE]-post-incident-validation

Show me the configuration for review before creating.`,
      },
      {
        title: "Run the Validation",
        intent:
          "Run the experiment in staging against the version that includes the fix.",
        prompt: `Run the validation experiment [EXPERIMENT_NAME] in staging against the current deployed version of [SERVICE_NAME] (which includes the fix).

Monitor the run and report:
1. Did all probes pass throughout the run?
2. What was the resilience score?
3. At what point during the run did the service recover?
4. Were there any probe failures that recovered before the run ended?

If the run fails, tell me at which probe check it failed and what the service state was at that point.`,
      },
      {
        title: "Generate Post-Mortem Evidence",
        intent:
          "Produce an evidence block ready to drop into the post-mortem document.",
        prompt: `The validation experiment passed. Generate a post-mortem evidence block for [SERVICE_NAME].

Include:
- Incident summary (from what I provided in Step 1)
- Experiment name and configuration used for validation
- Run result: resilience score, probe outcomes, recovery time
- Statement confirming the fix was validated through chaos testing on [DATE]
- Recommendation to add this experiment to the regular pre-deployment gate for [SERVICE_NAME]

Write this in the style of a post-mortem action item that is now marked complete.`,
      },
      {
        title: "Promote to Permanent Coverage",
        intent:
          "Make the one-off experiment part of permanent regression coverage.",
        prompt: `This experiment should not be a one-off. Promote it to permanent coverage:

1. Remove the "post-incident-validation" tag and rename it to [SERVICE_NAME]-[FAULT_TYPE]-resilience-check
2. Add it to the pre-deployment gate for [SERVICE_NAME] so it runs on every release
3. Schedule it to run weekly in staging as a regression check
4. Set a ChaosGuard condition that alerts the SRE team if this experiment has not been run in more than 14 days`,
      },
    ],
  },

  {
    id: "weekly-resilience-review",
    title: "Weekly Resilience Review",
    tagline:
      "A single prompt that gives the on-call SRE a full resilience picture in under 30 minutes.",
    duration: "20–30 min",
    steps: 1,
    situation:
      "The SRE team runs a weekly health check across all services. Part of that review is resilience posture — which experiments ran this week, what the results were, which services regressed, and what needs attention next week.",
    goal: "A repeatable weekly prompt sequence that gives the on-call SRE a complete picture of resilience health across the project in under 30 minutes.",
    resourceTypes: [
      "chaos_experiment_run",
      "chaos_risk",
      "chaos_recommendation",
      "chaos_infrastructure",
      "chaos_experiment",
      "chaos_guard_rule",
    ],
    definitionOfDone: [
      "Activity summary captured",
      "Coverage gaps identified",
      "Infrastructure health verified",
      "Week-over-week trend computed",
      "5 prioritized actions for next week documented",
    ],
    stepsList: [
      {
        title: "Run the Weekly Review (Single Prompt)",
        intent:
          "Generate a five-section weekly resilience report for the SRE sync.",
        prompt: `Run the weekly resilience review for this project. Cover the last 7 days.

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

Format this as a structured weekly report I can share in our SRE sync.`,
      },
    ],
  },

  {
    id: "gameday-preparation",
    title: "GameDay Preparation",
    tagline:
      "Design, organize, and prep a complete GameDay end-to-end — from hypothesis to runbook.",
    duration: "4–6 hours",
    steps: 5,
    situation:
      "The SRE team is planning a GameDay — a controlled chaos exercise involving multiple teams, targeting production or production-like environments, with a defined hypothesis and a scheduled window. GameDays require coordination, a clear hypothesis, pre-verified infrastructure, ChaosGuard rules for the session, and a structured run order.",
    goal: "Use the Harness MCP to design, organize, and prep a complete GameDay end-to-end — from hypothesis to run order to rollback plan.",
    resourceTypes: [
      "chaos_risk",
      "chaos_recommendation",
      "chaos_network_map",
      "chaos_experiment",
      "chaos_experiment_template",
      "chaos_experiment_run",
      "chaos_fault",
      "chaos_probe",
      "chaos_guard_condition",
      "chaos_guard_rule",
      "chaos_infrastructure",
    ],
    definitionOfDone: [
      "Services scoped and risk data reviewed",
      "3-5 scenarios selected with configurations reviewed",
      "ChaosGuard rules and kill switch created",
      "Dry run completed in staging with results documented",
      "GameDay runbook generated and distributed to participants",
      "Service owners notified and rollback plans confirmed",
    ],
    stepsList: [
      {
        title: "Define the Scope",
        intent:
          "Pull risk, recommendations, and network maps to scope the GameDay around real risk.",
        prompt: `I am planning a GameDay for [DATE] from [START_TIME] to [END_TIME].

The focus area is: [THEME — e.g. "testing payment processing resilience under infrastructure failures"]

Target services: [LIST_OF_SERVICES]
Target environment: [ENVIRONMENT — staging/prod-like]
Participating teams: [TEAM_NAMES]

Help me scope this GameDay:
1. Pull the chaos_risk data for all target services and rank them by risk score.
2. Pull existing chaos_recommendation entries for these services — what has Harness flagged as untested?
3. Show me the chaos_network_map for these services — which dependencies are shared, and which faults could cause cascading failures?
4. Based on this data, suggest the top 5 scenarios to test during the GameDay, prioritized by business impact and risk coverage.`,
      },
      {
        title: "Review and Select Scenarios",
        intent:
          "Get full experiment specs for the selected scenarios before running anything.",
        prompt: `I've selected these scenarios for the GameDay:
1. [SCENARIO_1_NAME]
2. [SCENARIO_2_NAME]
3. [SCENARIO_3_NAME]

For each scenario:
1. Find the existing experiment or the closest matching chaos_experiment_template in the ChaosHub.
2. Show me the full configuration: fault type, tunables, probes, target services, blast radius.
3. Identify any configuration changes needed to make the experiment appropriate for the GameDay environment.
4. Tell me the estimated impact if the hypothesis fails — what is the worst case?

Do not run anything yet. I need to review all three configurations first.`,
      },
      {
        title: "Set Up GameDay ChaosGuard",
        intent:
          "Establish time window, approval, blast radius cap, and a kill switch.",
        prompt: `Set up ChaosGuard rules for the GameDay session.

Rules needed:
1. Time window lock: experiments can only run between [START_TIME] and [END_TIME] on [DATE].
2. Manual approval: each experiment run requires approval from [GAMEDAY_LEAD_USER] before execution.
3. Blast radius cap: no more than [N] pods or [N] instances can be targeted simultaneously across all running experiments.
4. Emergency stop: create a master ChaosGuard rule called "gameday-kill-switch" that can be activated to block all experiment execution immediately.

After creating these rules, confirm what happens if someone tries to run an experiment outside the GameDay window.`,
      },
      {
        title: "Dry Run in Staging",
        intent:
          "Run all selected experiments sequentially in staging to validate the plan.",
        prompt: `Before the actual GameDay, I need a dry run of all three experiments in the staging environment.

Run them sequentially with 10 minutes between each run.

For each run:
1. Report the resilience score
2. Flag any probe failures
3. Note actual recovery time vs. expected recovery time
4. Identify anything that needs to be adjusted before the real GameDay

After all three dry runs, give me a dry-run summary report and flag any experiments I should pull from the GameDay plan.`,
      },
      {
        title: "Generate the GameDay Runbook",
        intent:
          "Produce a structured runbook ready to share with all participating teams.",
        prompt: `Generate a GameDay runbook document based on everything we've set up.

Include:
- GameDay date, time window, and participants
- The three selected scenarios with their experiment configurations
- Hypothesis for each scenario: what we expect to happen and what a pass looks like
- Run order and timing (10-minute gaps between experiments)
- Dry run results summary
- ChaosGuard rules in place and how to activate the kill switch
- Rollback plan for each scenario: what to do if the experiment causes unexpected production impact
- Contact list: who is the GameDay lead, who are the service owners, who has access to the kill switch

Format this as a structured document ready to share with the participating teams.`,
      },
    ],
  },
];
