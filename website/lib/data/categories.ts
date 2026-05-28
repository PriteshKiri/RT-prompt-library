import type { Category } from "../types";

export const categories: Category[] = [
  {
    id: "01-discovery",
    label: "Discovery",
    shortLabel: "01 · Discovery",
    description:
      "Understand the current state of resilience coverage across your services before doing anything else. These are the entry points — run them first.",
    planned: 6,
  },
  {
    id: "02-experiment-design",
    label: "Experiment Design",
    shortLabel: "02 · Experiment Design",
    description:
      "Author chaos experiments from scratch using natural language. The agent looks up faults, checks infrastructure, configures probes, and creates the experiment in Harness.",
    planned: 7,
  },
  {
    id: "03-pre-deployment",
    label: "Pre-Deployment Gates",
    shortLabel: "03 · Pre-Deployment",
    description:
      "Validate resilience before releasing to production. Workflows designed to integrate with your Harness CD pipeline or run manually as a release gate.",
    planned: 5,
  },
  {
    id: "04-incident-response",
    label: "Incident Response",
    shortLabel: "04 · Incident Response",
    description:
      "Validate fixes after production incidents, reproduce failure conditions in a controlled environment, and ensure post-incident remediations actually work.",
    planned: 5,
  },
  {
    id: "05-load-testing",
    label: "Load Testing",
    shortLabel: "05 · Load Testing",
    description:
      "Run and interpret load tests against your services. Combine load with chaos to validate behavior under combined stress.",
    planned: 4,
    comingSoon: true,
  },
  {
    id: "06-disaster-recovery",
    label: "Disaster Recovery",
    shortLabel: "06 · Disaster Recovery",
    description:
      "Validate failover, backup, and recovery procedures with structured DR drills powered by chaos faults.",
    planned: 4,
    comingSoon: true,
  },
  {
    id: "07-chaosguard-governance",
    label: "ChaosGuard & Governance",
    shortLabel: "07 · Governance",
    description:
      "Set guardrails and audit resilience test activity. ChaosGuard conditions and rules prevent unsafe experiments from running.",
    planned: 4,
  },
  {
    id: "08-cross-module-workflows",
    label: "Cross-Module Workflows",
    shortLabel: "08 · Cross-Module",
    description:
      "Combine chaos, load, pipelines, IDP, and Jira/Atlassian connectors in one end-to-end workflow.",
    planned: 4,
    comingSoon: true,
  },
];
