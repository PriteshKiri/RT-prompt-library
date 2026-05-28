# Pod Failure Experiment Design

## Scenario

You want to test how a Kubernetes-based service handles pod deletion or crash looping. This is one of the most common failure modes in production and validates whether your service recovers within an acceptable time, whether alerts fire correctly, and whether dependent services degrade gracefully.

## Prompt

```
Design and create a chaos experiment to test pod failure for the [SERVICE_NAME] service in the [ENVIRONMENT] environment.

Here is what I want to validate:
- The service recovers within 60 seconds after a pod is deleted
- The HTTP endpoint at [ENDPOINT_PATH] returns 200 within 90 seconds of recovery
- No more than [N] replicas are deleted at once (blast radius limit)
- Alerts fire in our monitoring system within 30 seconds of the pod going down

Steps I want you to take:
1. Check what chaos infrastructure is available and healthy in the [ENVIRONMENT] environment
2. Look up the pod-delete fault in the enterprise ChaosHub and show me its tunables
3. Create an HTTP probe that checks [ENDPOINT_PATH] for a 200 response
4. Create a Prometheus probe that validates the alert fired
5. Create the experiment with both probes attached, targeting the [SERVICE_NAME] deployment, deleting [N] pods, with a chaos duration of 60 seconds
6. Show me the experiment configuration before saving it so I can review it
```

## What the Agent Will Do

1. Calls `harness_list(resource_type="chaos_infrastructure")` to find healthy infra in the target environment
2. Calls `harness_get(resource_type="chaos_fault", resource_id="pod-delete")` to retrieve tunable parameters
3. Calls `harness_create(resource_type="chaos_probe")` twice — once for the HTTP probe, once for the Prometheus probe
4. Calls `harness_create(resource_type="chaos_experiment")` with the fault, probes, and target configuration
5. Returns the experiment YAML for review before finalizing

## Expected Output

The experiment configuration showing: target workload, fault type and tunables, attached probes with their check intervals, chaos duration, and the infrastructure it will run on. Agent will prompt for confirmation before saving.

## Resource Types Used

- `chaos_infrastructure`
- `chaos_fault`
- `chaos_probe`
- `chaos_experiment`

## Notes

Replace `[SERVICE_NAME]`, `[ENVIRONMENT]`, `[ENDPOINT_PATH]`, and `[N]` with your actual values before running this prompt. A good starting value for `[N]` is 1 for a first run. Increase it only after confirming the service recovers correctly from single-pod deletion.
