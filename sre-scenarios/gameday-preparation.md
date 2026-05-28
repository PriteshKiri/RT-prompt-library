# SRE Scenario: GameDay Preparation

## Situation

The SRE team is planning a GameDay — a controlled chaos exercise involving multiple teams, targeting production or production-like environments, with a defined hypothesis and a scheduled window. GameDays require more preparation than regular experiment runs: you need participant coordination, a clear hypothesis, pre-verified infrastructure, ChaosGuard rules for the session, and a structured run order.

## Goal

Use the Harness MCP to design, organize, and prep a complete GameDay end-to-end — from hypothesis to run order to rollback plan.

---

## Workflow

### Step 1: Define the Scope

**Prompt:**
```
I am planning a GameDay for [DATE] from [START_TIME] to [END_TIME].

The focus area is: [THEME — e.g. "testing payment processing resilience under infrastructure failures"]

Target services: [LIST_OF_SERVICES]
Target environment: [ENVIRONMENT — staging/prod-like]
Participating teams: [TEAM_NAMES]

Help me scope this GameDay:
1. Pull the chaos_risk data for all target services and rank them by risk score.
2. Pull existing chaos_recommendation entries for these services — what has Harness flagged as untested?
3. Show me the chaos_network_map for these services — which dependencies are shared, and which faults could cause cascading failures?
4. Based on this data, suggest the top 5 scenarios to test during the GameDay, prioritized by business impact and risk coverage.
```

---

### Step 2: Review and Select Scenarios

Review the agent's suggestions and select the final 3-5 scenarios. For each one, run this prompt to get the full experiment spec:

**Prompt:**
```
I've selected these scenarios for the GameDay:
1. [SCENARIO_1_NAME]
2. [SCENARIO_2_NAME]
3. [SCENARIO_3_NAME]

For each scenario:
1. Find the existing experiment or the closest matching chaos_experiment_template in the ChaosHub.
2. Show me the full configuration: fault type, tunables, probes, target services, blast radius.
3. Identify any configuration changes needed to make the experiment appropriate for the GameDay environment.
4. Tell me the estimated impact if the hypothesis fails — what is the worst case?

Do not run anything yet. I need to review all three configurations first.
```

---

### Step 3: Set Up GameDay ChaosGuard

**Prompt:**
```
Set up ChaosGuard rules for the GameDay session.

Rules needed:
1. Time window lock: experiments can only run between [START_TIME] and [END_TIME] on [DATE].
2. Manual approval: each experiment run requires approval from [GAMEDAY_LEAD_USER] before execution.
3. Blast radius cap: no more than [N] pods or [N] instances can be targeted simultaneously across all running experiments.
4. Emergency stop: create a master ChaosGuard rule called "gameday-kill-switch" that can be activated to block all experiment execution immediately.

After creating these rules, confirm what happens if someone tries to run an experiment outside the GameDay window.
```

---

### Step 4: Dry Run in Staging

**Prompt:**
```
Before the actual GameDay, I need a dry run of all three experiments in the staging environment.

Run them sequentially with 10 minutes between each run.

For each run:
1. Report the resilience score
2. Flag any probe failures
3. Note actual recovery time vs. expected recovery time
4. Identify anything that needs to be adjusted before the real GameDay

After all three dry runs, give me a dry-run summary report and flag any experiments I should pull from the GameDay plan.
```

---

### Step 5: Generate the GameDay Runbook

**Prompt:**
```
Generate a GameDay runbook document based on everything we've set up.

Include:
- GameDay date, time window, and participants
- The three selected scenarios with their experiment configurations
- Hypothesis for each scenario: what we expect to happen and what a pass looks like
- Run order and timing (10-minute gaps between experiments)
- Dry run results summary
- ChaosGuard rules in place and how to activate the kill switch
- Rollback plan for each scenario: what to do if the experiment causes unexpected production impact
- Contact list: who is the GameDay lead, who are the service owners, who has access to the kill switch

Format this as a structured document ready to share with the participating teams.
```

---

## Resource Types Used Across This Workflow

- `chaos_risk`
- `chaos_recommendation`
- `chaos_network_map`
- `chaos_experiment`
- `chaos_experiment_template`
- `chaos_experiment_run`
- `chaos_fault`
- `chaos_probe`
- `chaos_guard_condition`
- `chaos_guard_rule`
- `chaos_infrastructure`

---

## Time to Complete

Full GameDay preparation following this workflow typically takes 4-6 hours spread across 1-2 days before the GameDay date.

---

## Definition of Done

- [ ] Services scoped and risk data reviewed
- [ ] 3-5 scenarios selected with configurations reviewed
- [ ] ChaosGuard rules and kill switch created
- [ ] Dry run completed in staging with results documented
- [ ] GameDay runbook generated and distributed to participants
- [ ] Service owners notified and rollback plans confirmed
