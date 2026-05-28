# Experiment Design Prompts

Use these prompts when you need to author chaos experiments from scratch. The agent will look up available faults, check existing infrastructure, configure probes, and create the experiment in Harness — all through natural language.

| Prompt | Use When |
|---|---|
| [pod-failure.md](./pod-failure.md) | Designing a pod crash/eviction experiment for a Kubernetes workload |
| [network-latency.md](./network-latency.md) | Testing service behavior under injected network delays |
| [node-pressure.md](./node-pressure.md) | Stressing CPU or memory on a Kubernetes node |
| [cloud-instance-termination.md](./cloud-instance-termination.md) | Simulating EC2/GCP/Azure instance loss |
| [db-connection-loss.md](./db-connection-loss.md) | Cutting a service's database connection and validating fallback |
| [from-template.md](./from-template.md) | Creating an experiment based on a ChaosHub template |
| [with-chaosguard.md](./with-chaosguard.md) | Designing an experiment with ChaosGuard conditions baked in |
