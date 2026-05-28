# Incident Response Prompts

Use these prompts after a production incident to validate fixes, reproduce failure conditions in a controlled environment, and ensure your post-incident remediations actually work.

| Prompt | Use When |
|---|---|
| [validate-fix.md](./validate-fix.md) | You've shipped a fix and want to verify it holds under the original failure condition |
| [reproduce-outage.md](./reproduce-outage.md) | You want to reproduce a production failure in staging to understand the blast radius |
| [probe-coverage-check.md](./probe-coverage-check.md) | Checking if your observability alerted correctly during the incident |
| [resilience-regression.md](./resilience-regression.md) | Checking if a previous passing experiment now fails after the incident |
| [post-incident-report.md](./post-incident-report.md) | Generating a resilience-focused summary to include in your post-mortem |
