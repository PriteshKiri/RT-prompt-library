# Pre-Deployment Gate Prompts

Use these prompts to validate resilience before pushing a release to production. These workflows are designed to integrate with your Harness CD pipeline or to run manually as a release gate.

| Prompt | Use When |
|---|---|
| [pre-deploy-check.md](./pre-deploy-check.md) | Running a last-pass resilience check before a production release |
| [regression-gate.md](./regression-gate.md) | Verifying that a code change didn't break existing resilience coverage |
| [new-service-gate.md](./new-service-gate.md) | A service is being deployed to production for the first time |
| [pipeline-integration.md](./pipeline-integration.md) | Adding a chaos experiment step into an existing Harness CD pipeline |
| [resilience-score-threshold.md](./resilience-score-threshold.md) | Blocking a deployment if resilience score is below a defined threshold |
