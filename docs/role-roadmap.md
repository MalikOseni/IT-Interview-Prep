# Netherlands role-focused preparation roadmap

Skills in this roadmap reflect Dutch vacancies reviewed on 22 December 2026. Job ads change quickly; always verify the language, seniority and technical requirements on the live listing.

## Priority role families

| Priority | Roles to search | Interview proof to prepare |
|---|---|---|
| 1 | Modern Workplace Engineer, Microsoft 365 Engineer, Intune Engineer, Endpoint Management Engineer | Autopilot/ESP, app deployment, compliance, Conditional Access, Defender, M365 and PowerShell |
| 2 | IT Systems Engineer, Infrastructure Engineer, Systems Administrator, 2nd/3rd Line Engineer | AD/Entra, DNS/DHCP, networking, VPN/firewall, M365 operations, incident ownership and scripting |
| 3 | IAM Engineer, Identity and Access Administrator, Entra ID Administrator | Sign-in logs, MFA, SAML/OIDC, joiner-mover-leaver, PIM, access reviews and app provisioning |
| 4 | Cloud Operations Engineer, Azure Administrator, Junior/Medior Cloud Engineer | Azure networking, RBAC, monitoring, landing-zone basics and Terraform/Bicep |
| 5 | SOC Analyst / Security Operations Engineer | Defender EDR, alert investigation, identity compromise response and incident evidence |

## Vacancy patterns in the Netherlands

Examples reviewed during this update:

- [Vision Healthcare: Modern Workplace Engineer](https://www.qarera.com/job/3404103) (Haarlem, posted 10 December 2026) describes ownership of Microsoft 365, Entra ID, Intune, SharePoint, Autopilot and Defender for an international multi-country business.
- [OGD: Modern Workplace Engineer](https://magnet.me/nl-NL/vacature/1121387/modern-workplace-engineer) (Amsterdam, posted 3 December 2026) highlights Intune, Microsoft 365, Entra ID, Azure Virtual Desktop, complex troubleshooting and PowerShell automation. The vacancy lists fluent Dutch and English.
- [Retina: IT Systems & Cloud Engineer](https://www.retina-bv.nl/it-systems-cloud-engineer/) combines Microsoft 365, Azure, Entra ID, Intune, workstations, networks, VPN, DNS and DHCP. It advertises a 32-hour option.
- [Accenture: Azure Cloud Engineer/Architect](https://accenture.wd103.myworkdayjobs.com/accenturecareers/job/Amsterdam/Azure-Cloud-Engineer-Architect_R00367619) asks for Azure landing zones, identity, networking, security, governance, monitoring, Terraform or Bicep, CI/CD and PowerShell or Python. English is mandatory and Dutch is strongly preferred.
- [Add Value: English-speaking Platform Engineer](https://www.add-value.nl/vacatures/1776350812) is an example of a role explicitly stating Dutch is not required, with an IT operations foundation, Microsoft 365, Intune, Entra ID, scripting and basic networking.



## Automation languages: what to learn first

The best sequence for this target mix is **PowerShell first, Python second, Bash third**. Do not try to become equally advanced in all three at once.

| Language | Priority | Best-fit roles | What to be able to build |
|---|---|---|---|
| PowerShell | First | Modern Workplace, Intune, Microsoft 365, Windows/Infrastructure, Entra/IAM and Azure administration | Microsoft Graph reports, device/compliance audits, licence and group checks, safe joiner/leaver workflows, Exchange and Intune administration |
| Python | Second | Cloud/platform engineering, network automation, DevOps, API integration and security tooling | REST/Graph API integrations, Azure inventory and hygiene reports, network checks, data processing, reusable tools and automated tests |
| Bash | Third | Linux, DevOps, containers, CI/CD and server operations | Service/log checks, cron jobs, file/process automation, SSH/curl/jq workflows and pipeline glue |

### Why this order

- **PowerShell gives the fastest return for Modern Workplace and Microsoft infrastructure roles.** The Dutch vacancies sampled for this roadmap repeatedly mention Windows, Intune, Microsoft 365, Entra ID, Microsoft Graph and operational scripting. One current English-speaking Platform Engineer listing explicitly accepts basic PowerShell, Bash or Python, so it does not demand that a junior applicant specialise in all three.
- **Python opens the next layer of automation opportunities.** The sampled network automation vacancy at ING puts strong Python, APIs and orchestration at the centre of the role, with Bash and PowerShell as additional scripting options. Cloud engineering vacancies such as the Accenture Azure role accept PowerShell or Python alongside Terraform/Bicep and CI/CD.
- **Bash is still important, but it is the supporting language for this path.** Learn enough to be confident on Ubuntu, containers and Linux runners. It is valuable across DevOps and platform jobs, but it is not the first language to prioritise for Entra/Intune/M365 work.

### Practical automation portfolio

Build these as small, version-controlled projects with a README, sample output and tests:

1. **Microsoft 365 / Entra audit toolkit (PowerShell):** read-only reports for users, group membership, privileged role assignments, licence usage and stale devices using Microsoft Graph. Export CSV/JSON and document the minimum permissions.
2. **Safe joiner/leaver workflow (PowerShell):** accept a validated request file, preview planned changes, use a `-WhatIf` or dry-run mode, log every action, handle partial failures and require approval before write operations. Demonstrate it only in a test tenant.
3. **Azure inventory and hygiene reporter (Python):** use Azure APIs/SDKs to report resources, tags, public exposure indicators and estimated cost metadata. Report findings; do not automatically delete or modify resources.
4. **Linux operations helper (Bash):** collect service state, recent journal errors, disk and memory usage, and basic network checks. Return a non-zero exit code when a monitored threshold is breached.
5. **Engineering workflow:** put the scripts in Git, add Pester tests for PowerShell and pytest for Python, and use GitHub Actions to run linting and tests. Use Terraform or Bicep for infrastructure rather than trying to create cloud infrastructure with a long shell script.

### A sensible learning split

For the next 10-12 weeks, spend roughly 50% of scripting practice on PowerShell, 35% on Python and 15% on Bash. The aim is to become job-ready in PowerShell, independently productive in Python, and operationally comfortable in Bash. Rebalance when a specific vacancy clearly prioritises another language.

## Skill priority matrix

| Skill group | Priority | What to demonstrate |
|---|---|---|
| Entra ID and identity | Essential | MFA, Conditional Access, sign-in logs, SSO, app consent, PIM, access reviews and lifecycle |
| Intune and endpoints | Essential | Autopilot, ESP, compliance, configuration, Win32 apps, update rings, LAPS and Defender |
| Microsoft 365 | Essential | Exchange mail flow, shared mailboxes, Teams, SharePoint, OneDrive, service health and Purview |
| Windows and AD | Essential | AD users/groups, GPO, DNS, DHCP, domain join, event logs and PowerShell |
| Networking | Essential | IPv4/subnets, VLANs, DHCP relay, DNS, routing, VPN, firewalls and TCP port tests |
| PowerShell | Essential | Safe scripts, Graph basics, validation, error handling, logging and idempotency |
| Azure | High for cloud roles | VNets, NSGs, VPN Gateway, RBAC, Monitor and landing-zone fundamentals |
| IaC and DevOps | High for cloud roles | Terraform/Bicep, Git, code review, plan/apply and state protection |
| Linux | Useful differentiator | systemd, journalctl, permissions, networking, cron and Bash |
| Security operations | Role-dependent | Defender EDR, investigation, isolation and incident response |

## Eight-week preparation sequence

1. **Weeks 1-2: Identity and endpoint.** Practise Entra sign-in investigation, Conditional Access, SSO, Autopilot/ESP, Win32 app deployment and device compliance.
2. **Week 3: Microsoft 365.** Practise Exchange message trace, shared mailboxes, SharePoint permissions, OneDrive sync, Teams service health and Purview basics.
3. **Week 4: Windows infrastructure and networking.** Review AD, DNS, DHCP, subnetting, VPN, firewalls and multi-site troubleshooting.
4. **Week 5: PowerShell and Linux.** Build safe scripts for reporting, onboarding/offboarding and service checks, including logging, error handling and dry-run mode.
5. **Weeks 6-7: Azure operations.** Build a small test environment with VNet/subnets, NSGs, RBAC and monitoring. Add a Terraform or Bicep version.
6. **Week 8: Interview execution.** Complete scenario drills, prepare six truthful STAR examples and run mock interviews against the exact vacancy.

## Language strategy

Dutch is a meaningful filter for many Dutch workplace and customer-facing vacancies. Read each advert carefully: "English required" does not necessarily mean Dutch is unnecessary; "Dutch is a plus" is different from "Dutch is required". Prioritise international employers and roles that explicitly accept English-speaking candidates while continuing to improve Dutch. Be accurate about your current level.

## Interview readiness standard

For each essential area, explain the concept in 60-90 seconds, name the exact portal/log/command you would use, describe the troubleshooting order and risk controls, and give one truthful work example or clearly labelled lab example. Aim for 85%+ on each quiz, but do not use quiz scores as a substitute for being able to troubleshoot in a lab.

Do not claim production experience with a technology you have only labbed. Explain what you built, what you validated and how you would operate it safely in production.
