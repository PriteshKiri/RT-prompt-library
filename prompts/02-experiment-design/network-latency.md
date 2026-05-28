# Network Latency Experiment Design

## Scenario

You want to test how a service behaves when its upstream dependencies become slow — not down, just slow. This is one of the most underrepresented failure modes in testing. Services that handle complete outages fine often cascade catastrophically when latency hits 500ms or 1s, because connection pools exhaust, timeouts stack, and retries amplify load.

## Prompt

```
Design a network latency experiment for the [SERVICE_NAME] service targeting its dependency on [UPSTREAM_SERVICE].

I want to validate:
- [SERVICE_NAME] stays functional with up to [LATENCY_MS]ms injected latency on egress to [UPSTREAM_SERVICE]
- Response times at [SERVICE_NAME]'s own endpoint stay under [MAX_RESPONSE_MS]ms under this condition
- The service does not exhaust connection pool or start throwing 5xx errors
- If latency exceeds tolerance, the service degrades gracefully (circuit breaker, fallback, or graceful error)

Steps:
1. Check the chaos_network_map to confirm the dependency between [SERVICE_NAME] and [UPSTREAM_SERVICE]
2. Look up the network-latency fault and show me the tunables (jitter, destination hosts, port filtering)
3. Create an HTTP probe monitoring [SERVICE_NAME]'s health endpoint with continuous mode
4. Create the experiment injecting [LATENCY_MS]ms latency for 120 seconds on the pods in the [SERVICE_NAME] deployment that communicate with [UPSTREAM_SERVICE]
5. Set the experiment to run in the [ENVIRONMENT] environment

Show me the configuration and confirm before creating.
```

## What the Agent Will Do

1. Calls `harness_get(resource_type="chaos_network_map")` to validate the dependency exists and is mapped
2. Calls `harness_get(resource_type="chaos_fault", resource_id="pod-network-latency")` for tunables
3. Calls `harness_create(resource_type="chaos_probe")` for the HTTP health probe in continuous mode
4. Calls `harness_create(resource_type="chaos_experiment")` with the network latency fault configured against the target pods
5. Confirms configuration before saving

## Expected Output

Experiment config showing: target pods, network egress filter (destination host and port), latency value and jitter, probe with continuous monitoring, and total chaos duration.

## Resource Types Used

- `chaos_network_map`
- `chaos_fault`
- `chaos_probe`
- `chaos_experiment`

## Notes

Network latency faults require the chaos infrastructure agent to have the right permissions to modify network rules on the target pod's host. Verify this in your infrastructure setup before running. Start with lower latency values (100ms) and increase progressively — do not start at 1s in a production environment.
