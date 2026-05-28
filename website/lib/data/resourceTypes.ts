import type { ResourceType } from "../types";

export const resourceTypes: ResourceType[] = [
  {
    name: "chaos_experiment",
    description:
      "Create, list, get, update, delete chaos experiments. The core unit of resilience testing.",
  },
  {
    name: "chaos_experiment_run",
    description:
      "Execute and monitor experiment runs. Pulls resilience scores and probe outcomes.",
  },
  {
    name: "chaos_experiment_template",
    description:
      "Reusable experiment templates from ChaosHub. Speed up authoring of common patterns.",
  },
  {
    name: "chaos_experiment_variable",
    description:
      "Runtime variables for parameterized experiments — pass targets, durations, intensity per run.",
  },
  {
    name: "chaos_probe",
    description:
      "Health validation probes (HTTP, Prometheus, k8s, cmd) that decide pass/fail for an experiment.",
  },
  {
    name: "chaos_infrastructure",
    description:
      "Chaos infrastructure registration and management. The agents that actually inject faults.",
  },
  {
    name: "chaos_k8s_infrastructure",
    description:
      "Kubernetes-specific infrastructure targets — namespaces, deployments, clusters.",
  },
  {
    name: "chaos_hub",
    description:
      "Browse available fault catalogs (enterprise hub, community hub, custom hubs).",
  },
  {
    name: "chaos_fault",
    description:
      "Individual fault definitions and tunable parameters — pod-delete, network-latency, cpu-hog, etc.",
  },
  {
    name: "chaos_network_map",
    description:
      "Service dependency maps for blast radius analysis. Know what fails when X goes down.",
  },
  {
    name: "chaos_guard_condition",
    description:
      "Individual ChaosGuard safety conditions (time window, replica cap, namespace block).",
  },
  {
    name: "chaos_guard_rule",
    description:
      "ChaosGuard rules combining conditions into enforceable guardrails.",
  },
  {
    name: "chaos_recommendation",
    description:
      "AI-generated experiment recommendations per service — surface what to test next.",
  },
  {
    name: "chaos_risk",
    description:
      "Risk scoring per service based on coverage gaps. Drives prioritization.",
  },
  {
    name: "chaos_loadtest",
    description:
      "Load testing definitions and runs. Combine with chaos for stress-under-failure validation.",
  },
];
