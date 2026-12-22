# Advanced technical interview guide

This guide complements the interview trainer with deeper practice for Modern Workplace, Infrastructure, Cloud, Platform, DevOps and Security roles. Practise speaking for 60-120 seconds per question. Add a truthful production example where you have one; otherwise label it as a lab.

## A repeatable answer structure

For technical questions: answer directly, explain your workflow, name the exact command, portal, log or API, mention security and operational risk, then give an example. For scenarios: establish scope and impact, check recent changes, gather evidence, make the smallest safe change, verify recovery and prevent recurrence. For design: clarify requirements before drawing components.

## PowerShell and Microsoft Graph

1. **Objects versus text:** Cmdlets normally pass structured .NET objects. Properties remain available to Where-Object and Select-Object; formatting belongs at the end. Explain how you filter a service or device inventory without parsing console text.
2. **Reusable functions:** Use a param block, typed parameters, validation attributes, clear output objects, comment-based help and separated configuration. Avoid hard-coded tenant IDs and credentials.
3. **Error handling:** Many cmdlets emit non-terminating errors. Use -ErrorAction Stop when catch must handle failure. Catch specific errors, record the affected object, decide whether to continue and never silently report success.
4. **Idempotency:** Read current state, compare it with desired state and make only required changes. Support -WhatIf/-Confirm for impactful operations, log outcomes and test repeated runs.
5. **Delegated versus application Graph permissions:** Delegated access acts on behalf of a signed-in user. Application access runs as a workload and suits unattended jobs. Select minimum permissions and prefer managed identity or certificate-backed authentication.
6. **Build a read-only M365 audit:** Define fields, connect with minimum Graph permissions, select required properties, handle paging and throttling, return structured objects and export CSV/JSON. Record collection time and validate totals.
7. **Automate joiner/mover/leaver:** Use an approved source of truth, validate inputs, preview changes, make steps retryable and separate disabling access from data-retention and licence decisions. Add approvals and audit logs.
8. **Test PowerShell:** Use Pester, mock Graph dependencies and test success, invalid input, already-compliant state, denied permissions, throttling and partial failure. Run tests before a pilot.
9. **Troubleshoot Windows:** Check Get-Service, Get-WinEvent, process and port state, disk, dependencies and recent changes. Collect evidence before restarting and verify the user-facing function afterwards.
10. **Scale automation:** Use versioned modules, workload identity, least privilege, bounded concurrency, backoff, structured logs, correlation IDs, pilot rings, alerting and an operational owner.

## Python and API automation

1. **List, tuple, set and dictionary:** List is ordered and mutable; tuple is ordered and immutable; set enforces uniqueness; dictionary maps keys to values. Explain the access pattern and expected scale behind the choice.
2. **Virtual environments:** Isolate dependencies from system Python and other projects. Document package versions, use a requirements or lock file, recreate the environment in CI and keep .venv out of Git.
3. **Reliable REST calls:** Use suitable authentication, timeouts, status checks, JSON validation, paging and bounded retries for transient errors. Respect Retry-After for rate limits; do not retry permission errors blindly.
4. **Pagination:** Follow the returned next link or continuation token until the API has no more pages. Do not invent opaque tokens. Track counts, detect duplicates and make long collections resumable.
5. **Exceptions:** Catch specific errors where recovery is possible, preserve tracebacks, add context and use context managers or finally for cleanup. Never use a broad empty except block.
6. **Logging:** Use levels, timestamps, context and configurable destinations. Include resource or correlation IDs but never tokens, passwords or unnecessary personal data.
7. **API testing:** Separate transport from transformation logic. Mock success, empty, malformed, 429, 5xx, timeout and permission responses. Use a test tenant for a small integration suite.
8. **Project structure:** Separate CLI/configuration, API client, business logic and reporting. Use small functions, type hints, tests, dependency management and a README covering setup, permissions and failure modes.
9. **Multi-cloud inventory:** Define a common schema and provider adapters. Centralise authentication, retries, logging and storage. Record source and collection time, handle paging and make collection resumable.
10. **Command injection:** Treat input as untrusted, validate allow-lists, avoid shell=True for untrusted values, prefer libraries to shell commands, apply least privilege and test malformed input.

## System design and architecture

1. **Vague requirements:** Clarify users, use cases, scale and success criteria. Separate functional from availability, security, latency, retention and cost requirements. State assumptions before designing.
2. **Joiner/mover/leaver architecture:** Use an approved identity source, model state transitions, assign access through governed groups, remove obsolete access and separate disablement from retention/deletion. Add approvals, retries and audit.
3. **Highly available Azure application:** Agree service objectives, map dependencies and remove single points of failure. Use multiple instances, supported zones, health-aware ingress, resilient data and tested recovery.
4. **Observability:** Define user-facing indicators, collect metrics, structured logs and traces, correlate requests and alert on actionable symptoms. Protect telemetry and test alert delivery.
5. **Hybrid hub-and-spoke:** Plan non-overlapping address spaces, centralise shared connectivity in the hub, isolate spokes and control flows with routes, NSGs and firewalls. Include DNS forwarding and monitoring.
6. **RTO and RPO:** RTO is target time to restore service; RPO is acceptable data-loss window. Agree both with service owners, map dependencies and test restore and failover rather than trusting backup status alone.
7. **Service-to-service authentication:** Prefer managed identity or federation, avoid long-lived secrets, separate identities by workload, grant least privilege and audit use. Store unavoidable secrets securely and rotate them.
8. **Cloud landing zone and design review:** Define subscription boundaries, policy, identity, privileged access, network, central logging, security monitoring and cost ownership. Review threat model, capacity, recovery, rollback and operational ownership; record risks explicitly.

## Cloud engineering and DevOps

1. **IaC versus configuration management:** IaC provisions networks, identities and compute. Configuration management establishes software and system state. Both should be repeatable, version-controlled and reviewed.
2. **Terraform plan:** It previews proposed resource changes. Review creates, updates and especially deletes, tie the plan to the code revision and obtain approval before production apply.
3. **Terraform state:** Use a remote backend with access control, encryption and locking where supported. Separate state by environment/workload, restrict access and test recovery.
4. **Infrastructure CI/CD:** Run format, validation and security checks, generate a plan, publish it for review and gate production apply behind approval. Use scoped workload identity and keep deployment evidence.
5. **Containers:** Use trusted minimal images, pin dependencies, run as non-root, scan images, inject secrets at runtime, persist data outside the writable layer and define health checks and resource limits.
6. **Azure monitoring:** Define availability, latency, errors and saturation indicators. Enable diagnostics and application telemetry, correlate dependencies, create actionable alerts and test runbooks.
7. **Safe deployment:** Use canary, blue-green or staged rollout. Define health gates and rollback triggers, keep a known-good artifact and consider whether database changes are reversible.
8. **Unexpected cloud spend:** Break costs down by subscription, resource, service, tag and time. Check deployments, idle compute, storage and egress. Confirm ownership before rightsizing or deleting.
9. **CI/CD credentials:** Prefer OIDC federation or managed identity over long-lived secrets. Restrict trust to approved repositories and environments and give the identity minimum permissions.
10. **Automation prioritisation:** Find repeated, high-volume and error-prone work. Start with read-only inventory or health reporting, then automate a narrow reversible task and measure time saved and failure rate.

## Security operations and incident response

1. **Antivirus, EDR and XDR:** Antivirus focuses on malware prevention and detection. EDR adds endpoint telemetry, investigation and response. XDR correlates signals across endpoint, identity, email and cloud.
2. **Phishing credential compromise:** Preserve message details, inspect sign-in and audit activity, reset credentials and revoke sessions as required, review MFA methods, mailbox rules and app consent, and communicate with the user.
3. **Endpoint isolation:** Isolate when evidence and severity justify containment under the incident process. Consider business criticality, preserve evidence, communicate and define recovery criteria.
4. **Vulnerability prioritisation:** Combine severity with exploitability, exposure, asset criticality and compensating controls. Identify owners, set deadlines, document exceptions and verify remediation.
5. **Incident ticket quality:** Record timestamped timeline and time zone, affected identities and assets, evidence, confidence, actions and approvals, containment, owner and next step. Do not include passwords or tokens.
6. **Zero trust:** Do not trust based only on network location. Evaluate identity, device health, context and resource sensitivity; grant least privilege and use time-bound elevation.
7. **Alert fatigue:** Start with threat scenarios, collect signals needed for investigations, normalise time and fields, tune with context and measure alert precision. Document suppression decisions.
8. **Post-incident review:** Confirm recovery, preserve evidence, complete the timeline and run a blameless review. Assign corrective actions with owners and dates, then verify the improvements.

## Practical design and scripting exercises

- **PowerShell Graph audit:** Read-only users, groups, licences, privileged roles and stale-device report. Document permissions, pagination, throttling, logs and CSV/JSON output.
- **Python cloud inventory:** Collect Azure resource metadata, tags and exposure indicators through APIs. Use adapters, typed models, retries, tests and resumable output.
- **Hybrid Azure design:** Produce an address plan, hub/spoke diagram, route and DNS flows, NSG rules, identity boundaries, monitoring and failure scenarios.
- **Safe deployment pipeline:** Terraform format, validate and plan, security checks, approval gate, workload identity and auditable apply.
- **Security tabletop:** Investigate a simulated compromised account, record a timeline, choose containment steps, preserve evidence and propose corrective actions.

## Interview readiness checklist

- Explain each essential topic in 60-90 seconds without reading notes.
- Name the exact portal, log, command or API you would use.
- Explain the troubleshooting order and why each step comes next.
- State security, privacy, availability and change risks.
- Give a real work example when it is genuinely your experience; otherwise label it as a lab.
- For design questions, state assumptions, alternatives, trade-offs and failure modes.
- Finish with verification, monitoring, rollback and prevention.

## Official references

- [Microsoft Graph PowerShell](https://learn.microsoft.com/en-us/powershell/microsoftgraph/overview)
- [PowerShell error handling](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally)
- [Python tutorial](https://docs.python.org/3/tutorial/)
- [Python virtual environments](https://docs.python.org/3/library/venv.html)
- [Python logging](https://docs.python.org/3/howto/logging.html)
- [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Azure reliability](https://learn.microsoft.com/en-us/azure/reliability/)
- [Terraform state](https://developer.hashicorp.com/terraform/language/state)
- [Terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan)
- [GitHub Actions workflow syntax](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions)
- [Docker overview](https://docs.docker.com/get-started/overview/)
- [NIST incident handling guidance](https://csrc.nist.gov/pubs/sp/800/61/r2/final)
- [NIST zero trust architecture](https://csrc.nist.gov/pubs/sp/800/207/final)
- [Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/)
