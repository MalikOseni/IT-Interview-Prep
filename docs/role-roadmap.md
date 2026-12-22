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
- [Pearson & Partners: Microsoft 365 Modern Workplace Engineer](https://pearsonpartners.nl/en/vacature/microsoft-365-modern-workplace-engineer-intune-entra-id/) (Utrecht) lists Microsoft 365, Intune, Entra ID, Teams, Exchange Online, Conditional Access and endpoint security. It asks for fluent Dutch and English.
- [Retina: IT Systems & Cloud Engineer](https://www.retina-bv.nl/it-systems-cloud-engineer/) combines Microsoft 365, Azure, Entra ID, Intune, workstations, networks, VPN, DNS and DHCP. It advertises a 32-hour option.
- [Accenture: Azure Cloud Engineer/Architect](https://accenture.wd103.myworkdayjobs.com/accenturecareers/job/Amsterdam/Azure-Cloud-Engineer-Architect_R00367619) asks for Azure landing zones, identity, networking, security, governance, monitoring, Terraform or Bicep, CI/CD and PowerShell or Python. English is mandatory and Dutch is strongly preferred.
- [Add Value: English-speaking Platform Engineer](https://www.add-value.nl/vacatures/1776350812) is an example of a role explicitly stating Dutch is not required, with an IT operations foundation, Microsoft 365, Intune, Entra ID, scripting and basic networking.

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
