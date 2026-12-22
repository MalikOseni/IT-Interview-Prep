# Identity, Endpoint and Microsoft 365 hands-on labs

Use a dedicated Microsoft 365 test tenant and disposable virtual machines. Do not test policy changes, destructive device actions or identity lockouts in production. Azure resources may incur costs; use eligible test entitlements and remove billable resources after each lab.

## Lab 1: Entra sign-in investigation
Create a test user and a low-risk Conditional Access policy in report-only mode. Attempt sign-ins and review sign-in logs and Conditional Access results.

**Evidence:** Incident note with user, app, time, correlation ID, policy outcome, root cause and recommended fix.

## Lab 2: Enterprise app SSO and provisioning
Use a test application that supports SAML or OpenID Connect. Validate claims, identifiers and reply/redirect URLs. Document separately how SCIM creates, updates and disables users.

**Evidence:** Integration checklist covering SSO, provisioning, owner, certificates/secrets and offboarding.

## Lab 3: PIM and emergency access tabletop
Review eligible role assignment, activation settings, approvals and audit events. Write a break-glass runbook with independent credentials, alerting and test schedule. Do not create a real tenant-wide lockout.

**Evidence:** Role activation flow and emergency access checklist.

## Lab 4: Windows Autopilot and ESP
Use a disposable Windows VM or supported test device. Review profile assignment, Entra join and Intune enrollment. Observe required-app status and diagnose a harmless test-app detection failure.

**Evidence:** Deployment flow and troubleshooting record showing the failed stage.

## Lab 5: Win32 application deployment
Package a harmless test app as an Intune Win32 app. Configure install/uninstall commands, architecture, requirement and detection rules, dependencies and assignments.

**Evidence:** Deployment record with install status, exit code, detection rule and rollback steps.

## Lab 6: Compliance and Conditional Access
Create a test compliance policy with a non-destructive requirement. Observe device compliance state and model a Conditional Access policy requiring a compliant device in report-only mode.

**Evidence:** Policy map showing configuration, compliance evaluation and access decision.

## Lab 7: Endpoint security and Windows LAPS
Review a Windows security baseline in a pilot scope and identify overlapping settings. In a supported lab, configure Windows LAPS and review who can retrieve managed local admin passwords.

**Evidence:** Settings conflict register and least-privilege LAPS access design.

## Lab 8: Defender for Endpoint investigation
Use Microsoft-provided demo data or a safe simulation. Review an alert, device timeline and related evidence. Walk through approval and impact assessment for isolation. Do not run live malware or destructive payloads.

**Evidence:** Incident timeline, containment decision and recovery checklist.

## Lab 9: Microsoft 365 operations
Review Service health, create a test shared mailbox and assign Full Access and Send As separately. Run a message trace for a test message and inspect SharePoint access on a test site.

**Evidence:** Runbook for service health, mail trace, shared mailbox permissions and SharePoint access.

## Lab 10: Azure hybrid operations
Create a small test VNet with non-overlapping address space, subnets and a tightly scoped NSG. Enable an Azure Monitor diagnostic path. Sketch how on-premises connectivity would use VPN Gateway and private DNS.

**Evidence:** Architecture diagram, NSG rules, monitoring query and cost-cleanup checklist.

## Lab 11: PowerShell and Microsoft Graph automation
Write a read-only report for test users, group membership or devices using Microsoft Graph PowerShell. Use least privilege, validate input, handle errors and log results. Add a dry-run mode before any write action.

**Evidence:** Version-controlled script with permissions list, sample output and error handling.

## Lab 12: Terraform change workflow
Create a small Azure resource definition in a separate test resource group. Inspect the plan, review state handling and apply only after checking proposed changes. Destroy the test resources and confirm deletion.

**Evidence:** Repository with configuration, plan notes, state-protection guidance and cleanup record.
