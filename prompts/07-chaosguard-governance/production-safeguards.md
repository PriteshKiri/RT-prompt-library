# Production Safeguards with ChaosGuard

## Scenario

You want to allow chaos experiments to run in production, but only under strict conditions — during specific maintenance windows, against a limited number of replicas, with mandatory approvals, and never targeting databases or payment processing pods directly. This prompt sets up ChaosGuard rules that enforce these boundaries automatically.

## Prompt

```
I need to set up ChaosGuard rules to protect our production environment from unsafe chaos experiments.

Here are the rules I want enforced:

1. Time window: experiments in production can only run between [START_TIME] and [END_TIME] on [DAYS — e.g. Tuesday and Thursday].
2. Replica limit: no experiment can target more than [N] replicas at a time in any production namespace.
3. Namespace restriction: experiments must never target pods in the [RESTRICTED_NAMESPACES — e.g. payments-prod, database-prod] namespaces.
4. Approval gate: any experiment tagged as "production" must receive an approval from the [APPROVER_GROUP] user group before execution.
5. Fault blocklist: the following faults must be blocked from running in production: [FAULT_NAMES — e.g. node-drain, container-kill with force=true].

Steps:
1. Create a ChaosGuard condition for each of the five rules above.
2. Combine them into a single ChaosGuard rule named "production-safety-gate" that blocks experiment execution if any condition is violated.
3. List the newly created conditions and rule back to me so I can verify.
4. Check all existing experiments tagged for the production environment and flag any that would be blocked by these new rules.
```

## What the Agent Will Do

1. Calls `harness_create(resource_type="chaos_guard_condition")` five times — one per rule
2. Calls `harness_create(resource_type="chaos_guard_rule")` combining all five conditions
3. Calls `harness_list(resource_type="chaos_guard_condition")` and `harness_list(resource_type="chaos_guard_rule")` to verify creation
4. Calls `harness_list(resource_type="chaos_experiment")` filtered to production tag and checks each against the new rule
5. Returns a list of experiments that would be blocked and why

## Expected Output

A summary of the five created conditions with their configurations. The created rule combining them. A list of existing production experiments flagged for rule violations with specific reasons.

## Resource Types Used

- `chaos_guard_condition`
- `chaos_guard_rule`
- `chaos_experiment`

## Notes

Fill in all placeholders before running. The time window condition uses UTC by default — specify your timezone explicitly if needed. The fault blocklist uses fault identifiers, not display names. Check your ChaosHub for the correct identifier before adding to the list.
