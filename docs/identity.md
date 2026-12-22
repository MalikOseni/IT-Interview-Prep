# Identity and security

Entra ID, Conditional Access, authentication, SSO, identity lifecycle and privileged access.

[Back to all topics](README.md)

| # | Level | Question |
|---|---|---|
| 1 | Foundation | [What is Conditional Access, in simple terms, and why do organisations use it?](#id-01) |
| 2 | Foundation | [What's the difference between Entra joined, hybrid joined and Entra registered devices?](#id-02) |
| 3 | Practitioner | [A user can open SharePoint on their work laptop but is blocked on their personal phone. What could cause this and how do you check?](#id-03) |
| 4 | Practitioner | [A user's sign-in fails with AADSTS53000. What does it mean and what do you check?](#id-04) |
| 5 | Practitioner | [What is a Temporary Access Pass, and when would you use one?](#id-05) |
| 6 | Practitioner | [What are access packages in Entra ID, and how have you used or would you use them?](#id-06) |
| 7 | Practitioner | [A user receives repeated MFA prompts they did not initiate. What would you do?](#id-09) |
| 8 | Practitioner | [A user can sign in to Microsoft 365 but is blocked from one enterprise application. How do you investigate?](#id-10) |
| 9 | Practitioner | [What is the difference between SAML, OpenID Connect and SCIM in a SaaS integration?](#id-11) |
| 10 | Practitioner | [How would you design a joiner, mover and leaver process across Entra ID and Microsoft 365?](#id-12) |
| 11 | Senior | [How would you design a baseline set of Conditional Access policies for a 400-person organisation?](#id-07) |
| 12 | Senior | [What is Privileged Identity Management, and how would you roll it out alongside emergency access accounts?](#id-08) |
| 13 | Senior | [How would you secure privileged administrator access in a hybrid Microsoft environment?](#id-13) |

<a id="id-01"></a>
## What is Conditional Access, in simple terms, and why do organisations use it?

**Level:** Foundation  
**What they're testing:** Core understanding of Zero Trust access control in Microsoft Entra ID.

### Key points the interviewer listens for

- If-then rules evaluated at sign-in
- Signals: user, device, location, app, risk
- Decisions: allow, require MFA or compliant device, block
- Replaces 'trust the network' thinking
- Roll out in report-only mode first

### Model answer

> Conditional Access is the set of if-then rules Entra ID checks every time someone signs in. If a user is accessing a certain app, from a certain device or location, then require something, such as MFA or a compliant device, or block the sign-in.
>
> Organisations use it because the network edge doesn't protect people anymore. Staff work from home, phones and cloud apps, so the sign-in itself becomes the security checkpoint.
>
> Common policies are MFA for everyone, blocking legacy authentication, and requiring a managed device for sensitive apps. Good practice is to run new policies in report-only mode first, check the sign-in logs for impact, then switch them on.

### Explain it like I'm 10

It's like a bouncer at a club with a rulebook. If you're on the guest list and wearing the wristband, you walk in. If you're coming in through the back door at 3am, the bouncer asks for extra ID. If you're on the banned list, you don't get in at all. The bouncer checks every time, not just once.

### In practice

Microsoft recommends enabling policies in report-only mode first and reviewing results in the sign-in logs before enforcing. Policies can be created from templates, which start in report-only mode by default.

### Common mistakes

- Describing it as only 'MFA'
- Forgetting to mention testing before enforcing

### Likely follow-up questions

- What signals can a policy use?
- How do you avoid locking yourself out?

### Sources

- [Plan a Conditional Access deployment](https://learn.microsoft.com/entra/identity/conditional-access/plan-conditional-access) (Microsoft Learn)
- [Analyze Conditional Access policy impact (report-only mode)](https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-report-only) (Microsoft Learn)

---

<a id="id-02"></a>
## What's the difference between Entra joined, hybrid joined and Entra registered devices?

**Level:** Foundation  
**What they're testing:** Device identity fundamentals and when to use each.

### Key points the interviewer listens for

- Entra joined: company device, cloud identity, usually Autopilot plus Intune
- Hybrid joined: on-prem AD plus Entra, needs line of sight to domain controllers
- Registered: personal or BYOD device with a work account added
- When you'd use each
- How each affects Conditional Access

### Model answer

> Entra joined is a company-owned device where users sign in straight to the cloud with their work account. It's the modern default, usually set up with Autopilot and managed by Intune.
>
> Hybrid joined is joined to on-premises Active Directory and registered in Entra as well. Organisations use it when they still depend on AD, Group Policy or on-prem resources. It needs line of sight to a domain controller for some operations.
>
> Entra registered is for personal devices. The user adds their work account, and you usually manage only the work apps and data, not the whole device.
>
> It matters for Conditional Access, because policies can require a compliant or hybrid joined device, which limits what a registered personal device can reach.

### Explain it like I'm 10

Think of school laptops. A joined laptop belongs to the school and only knows the school's cloud login. A hybrid laptop belongs to the school but still talks to the old server in the office as well. A registered device is your own tablet that you've added your school login to, so the school only looks after the school apps on it.

### In practice

Microsoft describes hybrid join as an interim step on the road to Entra join, and all three can coexist in one organisation. In interviews, link the choice to real constraints such as legacy apps or Group Policy.

### Common mistakes

- Saying hybrid is 'better' without context
- Forgetting that registered devices are usually personal

### Likely follow-up questions

- How would you move a hybrid estate to Entra joined?
- Which command shows a device's join state?

### Sources

- [What is a device identity?](https://learn.microsoft.com/entra/identity/devices/overview) (Microsoft Learn)
- [Microsoft Entra joined vs. hybrid joined in cloud-native endpoints](https://learn.microsoft.com/intune/solutions/cloud-native-endpoints/entra-join-types) (Microsoft Learn)

---

<a id="id-03"></a>
## A user can open SharePoint on their work laptop but is blocked on their personal phone. What could cause this and how do you check?

**Level:** Practitioner  
**What they're testing:** Conditional Access knowledge, precise use of sign-in logs, and choosing a secure fix.

### Key points the interviewer listens for

- Likely causes: CA requiring a compliant device, CA requiring an approved app or app protection, SharePoint unmanaged-device setting
- Get the exact error
- Sign-in logs: Conditional Access tab
- What If tool
- SharePoint admin center access control
- Secure fix first, exceptions governed

### Model answer

> Since it works on the laptop but not the phone, it's almost certainly device-based access control. That could be a Conditional Access policy requiring a compliant device, a policy requiring an approved app or app protection, or SharePoint's own unmanaged-device setting.
>
> I'd get the exact error, then open the failed sign-in in the Entra sign-in logs. The Conditional Access tab shows which policy blocked it and why, and the What If tool lets me test the scenario. I'd also check the unmanaged devices setting in the SharePoint admin center.
>
> If it's working as designed, I wouldn't open it up. I'd offer the secure route, the SharePoint or Teams app with an Intune app protection policy, or browser-only access if that's allowed.
>
> If there's a real business need for more, I'd use an access package with approval and an expiry date, so the exception is justified, time-limited and audited.

### Explain it like I'm 10

Your school lets you into the library with your school card on a school tablet, but not on your own phone. The rule isn't broken, it's on purpose. You can check the rulebook to see which rule said no, then either use the special school app that keeps school stuff separate, or ask a teacher for a short-term pass.

### In practice

SharePoint admins can block or limit access from unmanaged devices, meaning devices that aren't hybrid joined or compliant in Intune. This setting works through Conditional Access, so the block appears in the sign-in logs.

### Common mistakes

- Jumping straight to an exclusion
- Not naming the specific log location
- Forgetting SharePoint's own access control setting

### Likely follow-up questions

- What's the difference between MAM and MDM here?
- What licence does this need?

### Sources

- [Troubleshoot sign-in problems with Conditional Access](https://learn.microsoft.com/entra/identity/conditional-access/troubleshoot-conditional-access) (Microsoft Learn)
- [Use the What If tool to troubleshoot Conditional Access policies](https://learn.microsoft.com/entra/identity/conditional-access/what-if-tool) (Microsoft Learn)
- [Control access from unmanaged devices (SharePoint and OneDrive)](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices) (Microsoft Learn)
- [App protection policies overview](https://learn.microsoft.com/en-us/intune/app-management/protection/overview) (Microsoft Learn)

---

<a id="id-04"></a>
## A user's sign-in fails with AADSTS53000. What does it mean and what do you check?

**Level:** Practitioner  
**What they're testing:** Reading Entra error codes and linking them to Intune compliance.

### Key points the interviewer listens for

- 53000 = DeviceNotCompliant
- Open the failed sign-in, check the Conditional Access tab
- Find the device in Intune, see which compliance setting fails
- Check the Entra device record matches
- Fix, sync, retest

### Model answer

> 53000 means DeviceNotCompliant. A Conditional Access policy requires a compliant device, and this one isn't.
>
> I'd open the failed sign-in in the Entra logs to confirm which policy applied. Then I find the device in Intune and look at its compliance status, which shows exactly which setting is failing, for example encryption off, an old OS version, or no recent check-in.
>
> I also make sure the device record in Entra is healthy and matches the one in Intune, because a stale or duplicate record can cause this.
>
> Once the setting is fixed, I trigger a sync from Company Portal or Intune, wait for compliance to update, and ask the user to sign in again.

### Explain it like I'm 10

The door says 'only people with a clean, checked bike can park here'. Your bike got turned away. Instead of arguing with the door, you look at the inspection sheet to see which check failed, like a flat tyre, fix it, get it re-checked, and try again.

### In practice

Related codes worth knowing: 53001 (device not domain joined), 53002 (app isn't an approved app), 53003 (blocked by Conditional Access). The sign-in log's Conditional Access tab and the Troubleshooting and support tab usually point to the cause.

### Common mistakes

- Excluding the user from the policy to make it go away
- Not checking which compliance setting failed

### Likely follow-up questions

- What does 53003 mean?
- How long does a compliance change take to apply?

### Sources

- [Microsoft Entra authentication and authorization error codes](https://learn.microsoft.com/entra/identity-platform/reference-error-codes) (Microsoft Learn)
- [Troubleshoot sign-in problems with Conditional Access](https://learn.microsoft.com/entra/identity/conditional-access/troubleshoot-conditional-access) (Microsoft Learn)
- [Device compliance policies in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-security/compliance/overview) (Microsoft Learn)

---

<a id="id-05"></a>
## What is a Temporary Access Pass, and when would you use one?

**Level:** Practitioner  
**What they're testing:** Modern account recovery and onboarding.

### Key points the interviewer listens for

- Time-limited passcode, single or multi-use
- Used to register MFA or passwordless methods
- Recovery when a user loses their method
- Onboarding new starters
- Verify identity before issuing
- Policy controls lifetime and who can use it

### Model answer

> A Temporary Access Pass is a time-limited passcode in Entra ID that can be single use or multi-use. A user signs in with it so they can register a proper method, such as the Authenticator app or a passkey.
>
> I'd use it in two situations. Onboarding, so a new starter can set up their methods on day one without a password. And recovery, when someone loses their phone and can't complete MFA.
>
> Because a TAP effectively hands someone access, I verify the person's identity before issuing one, keep the lifetime short and prefer one-time use. Admins set the allowed lifetime and who can use TAP in the Authentication methods policy.

### Explain it like I'm 10

It's like a visitor wristband that only works for one hour. You use it to get in and collect your proper membership card. After that hour, the wristband stops working.

### In practice

TAP lifetimes are configured in the Authentication methods policy, with a default lifetime of one hour. Users who replace a lost device should remove their old methods after registering new ones.

### Common mistakes

- Issuing a TAP without verifying identity
- Leaving old methods on the account afterwards

### Likely follow-up questions

- Which admin roles can issue a TAP?
- How would you deliver it to the user securely?

### Sources

- [Configure Temporary Access Pass](https://learn.microsoft.com/entra/identity/authentication/howto-authentication-temporary-access-pass) (Microsoft Learn)

---

<a id="id-06"></a>
## What are access packages in Entra ID, and how have you used or would you use them?

**Level:** Practitioner  
**What they're testing:** Identity governance in practice.

### Key points the interviewer listens for

- Bundle of resources: groups, apps, SharePoint sites
- Policies: who can request, approvals, expiry
- Self-service request through My Access
- Time-limited access with reviews
- A concrete example

### Model answer

> An access package bundles the access someone needs, such as groups, apps and SharePoint sites, into one request with approval and an expiry date. It's part of Entra entitlement management.
>
> A good example is staff travelling abroad who get blocked by a location-based Conditional Access policy. Instead of adding them to an exclusion by hand, you create an access package. The user requests it with a justification and dates, their manager approves, and they're added to a group that's excluded from that policy for a set period. When it expires, they're removed automatically.
>
> It turns a recurring manual ticket into a secure self-service process, and every exception is approved, time-limited and audited.

### Explain it like I'm 10

Instead of the teacher handing out each key one by one, there's a 'science club kit' with every key you need inside. You ask for the kit, the teacher says yes, and the kit disappears from your bag at the end of term unless you ask again.

### In practice

Microsoft says access packages suit time-limited access, access that needs a manager's approval, and access that departments want to manage themselves. Access packages live in catalogs, which can be delegated.

### Common mistakes

- Using access packages for everything, including basic birthright access
- Not setting an expiry

### Likely follow-up questions

- What licence does entitlement management need?
- How do access reviews fit in?

### Sources

- [What is entitlement management?](https://learn.microsoft.com/entra/id-governance/entitlement-management-overview) (Microsoft Learn)
- [Create an access package in entitlement management](https://learn.microsoft.com/entra/id-governance/entitlement-management-access-package-create) (Microsoft Learn)

---

<a id="id-09"></a>
## A user receives repeated MFA prompts they did not initiate. What would you do?

**Level:** Practitioner  
**What they're testing:** MFA fatigue and identity incident response.

### Key points the interviewer listens for

- Tell the user not to approve unexpected prompts
- Review Entra sign-in logs for unfamiliar IPs, locations, devices and successful sign-ins
- Revoke sessions and reset or re-register credentials if compromise is suspected
- Check mailbox rules, app consent and privilege changes

### Model answer

> I would tell the user not to approve the prompt and record its time and method. I would inspect Entra sign-in logs for unfamiliar devices, locations, IPs and successful sign-ins. If compromise is suspected, I would follow the incident process to restrict the account, revoke sessions, reset credentials and re-register authentication methods. I would also check for suspicious mailbox rules, app consent and role changes.

### Explain it like I'm 10

It is like someone repeatedly ringing your doorbell hoping you eventually let them in. Do not buzz them in.

### In practice

Use the sign-in evidence and incident process. Longer term, consider phishing-resistant methods such as FIDO2 security keys or passkeys.

### Common mistakes

- Telling the user to approve one prompt
- Resetting a password but leaving sessions active

### Likely follow-up questions

- What is phishing-resistant MFA?
- What would you check after revoking sessions?

### Sources

- [Sign-in logs in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins) (Microsoft Learn)
- [Authentication methods in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-methods) (Microsoft Learn)
- [NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (NIST)

---

<a id="id-10"></a>
## A user can sign in to Microsoft 365 but is blocked from one enterprise application. How do you investigate?

**Level:** Practitioner  
**What they're testing:** Entra sign-in logs and Conditional Access troubleshooting.

### Key points the interviewer listens for

- Capture exact time, user, app and correlation ID
- Inspect interactive and non-interactive sign-in logs
- Review Conditional Access results and grant controls
- Check authentication details, device state, location and risk

### Model answer

> I would capture the application, client, time and error, then inspect the sign-in logs and match the attempt by timestamp and correlation ID. I would review the Conditional Access result to identify which policy applied and which grant control failed. I would check device identity and compliance, authentication details, location and sign-in risk. I would compare with a successful sign-in before changing a policy, and use What If only as a simulation.

### Explain it like I'm 10

A person may pass the main entrance but still be refused at the server room door because that door has extra rules.

### In practice

The sign-in event is the evidence for the real attempt. Use report-only mode and controlled test groups before enforcement.

### Common mistakes

- Disabling all Conditional Access policies as the first step
- Looking only at the password error

### Likely follow-up questions

- How would you identify a policy conflict?
- What is the difference between authentication failure and Conditional Access block?

### Sources

- [Sign-in logs in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins) (Microsoft Learn)
- [Troubleshoot sign-in problems with Conditional Access](https://learn.microsoft.com/entra/identity/conditional-access/troubleshoot-conditional-access) (Microsoft Learn)
- [Use the What If tool to troubleshoot Conditional Access policies](https://learn.microsoft.com/entra/identity/conditional-access/what-if-tool) (Microsoft Learn)
- [Analyze Conditional Access policy impact (report-only mode)](https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-report-only) (Microsoft Learn)

---

<a id="id-11"></a>
## What is the difference between SAML, OpenID Connect and SCIM in a SaaS integration?

**Level:** Practitioner  
**What they're testing:** Enterprise SSO and user lifecycle provisioning.

### Key points the interviewer listens for

- SAML is a federation protocol for browser SSO
- OpenID Connect adds an authentication layer on OAuth 2.0
- SCIM provisions, updates and deprovisions users and groups
- SSO does not automatically configure account provisioning

### Model answer

> SAML and OpenID Connect authenticate users to applications. SAML commonly exchanges signed assertions for browser-based SSO. OpenID Connect is an authentication layer on OAuth 2.0 and commonly uses ID tokens. SCIM is different: it standardises user and group provisioning, including creating, updating and disabling accounts. I would test SSO separately from provisioning and document certificate, secret and app ownership.

### Explain it like I'm 10

SSO is the pass that proves who you are. SCIM is the staff list that tells the other company who should have an account.

### In practice

Do not assume SSO automatically removes a SaaS account when an employee leaves.

### Common mistakes

- Calling SCIM an authentication protocol
- Forgetting certificate or secret expiry

### Likely follow-up questions

- How would you diagnose an invalid SAML audience?
- How would you prevent orphaned app accounts?

### Sources

- [Single sign-on in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/what-is-single-sign-on) (Microsoft Learn)
- [Lifecycle workflows in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/id-governance/understanding-lifecycle-workflows) (Microsoft Learn)

---

<a id="id-12"></a>
## How would you design a joiner, mover and leaver process across Entra ID and Microsoft 365?

**Level:** Practitioner  
**What they're testing:** Identity lifecycle governance.

### Key points the interviewer listens for

- Use an authoritative HR or approved request source
- Define role-based access and attribute mappings
- Automate account creation, group/app assignment and notifications
- On leaver, block access, revoke sessions and remove downstream access

### Model answer

> I would agree the authoritative source for employment status and define the roles that drive access. Joiner workflows create identities, populate attributes and assign approved groups, licences and applications. Movers need access to be re-evaluated so old permissions do not accumulate. Leavers need sign-in blocked, sessions revoked, app access removed and licences reclaimed while retaining data according to policy. I would log actions and test connected-app deprovisioning.

### Explain it like I'm 10

It is digital onboarding and offboarding: give people the keys they need on day one and collect every key when employment ends.

### In practice

Map downstream application dependencies. Disabling Entra alone may not disable an app-local account.

### Common mistakes

- Treating a department change as only a title update
- Deleting an account before data-retention decisions

### Likely follow-up questions

- How would you handle an urgent termination?
- How would you prove a downstream app was deprovisioned?

### Sources

- [Lifecycle workflows in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/id-governance/understanding-lifecycle-workflows) (Microsoft Learn)
- [What is entitlement management?](https://learn.microsoft.com/entra/id-governance/entitlement-management-overview) (Microsoft Learn)

---

<a id="id-07"></a>
## How would you design a baseline set of Conditional Access policies for a 400-person organisation?

**Level:** Senior  
**What they're testing:** Security design, safe rollout, and avoiding lockouts.

### Key points the interviewer listens for

- Two excluded, monitored break-glass accounts
- Report-only first, pilot group, then everyone
- MFA for all users
- Block legacy authentication
- Phishing-resistant MFA for admins
- Compliant devices for sensitive apps, app protection for mobile
- Naming conventions and documented exclusions

### Model answer

> I'd start with two emergency access accounts excluded from every policy and monitored, so we can never lock ourselves out.
>
> The baseline would be: MFA for all users, block legacy authentication, phishing-resistant MFA for admin roles, a compliant or managed device for sensitive apps, and app protection for mobile access. With the right licences, I'd add sign-in and user risk policies.
>
> Every policy goes into report-only mode first. I check the sign-in logs for what would have been blocked, fix the gaps, then enable it for a pilot group before everyone. I'd make sure users have registered MFA before enforcing, and tell them what's changing.
>
> I'd use a naming standard and document every policy's purpose and exclusions, because Conditional Access gets messy fast when nobody knows why an exclusion exists.

### Explain it like I'm 10

Before you change all the locks in a school, you keep two emergency master keys in a safe. Then you try the new locks on one corridor first, watch what goes wrong, fix it, and only then change every door, writing down why each door has the lock it has.

### In practice

Microsoft's deployment plan suggests phases, starting with blocking legacy authentication and phishing-resistant methods for privileged roles, verifying emergency accounts are excluded, testing with a pilot group, and using report-only mode for at least a week.

### Common mistakes

- No break-glass accounts
- Enforcing straight to 'On'
- One policy per app, leading to sprawl

### Likely follow-up questions

- How do you monitor break-glass accounts?
- How would you handle service accounts?

### Sources

- [Plan a Conditional Access deployment](https://learn.microsoft.com/entra/identity/conditional-access/plan-conditional-access) (Microsoft Learn)
- [Analyze Conditional Access policy impact (report-only mode)](https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-report-only) (Microsoft Learn)
- [Manage emergency access accounts in Microsoft Entra ID](https://learn.microsoft.com/entra/identity/role-based-access-control/security-emergency-access) (Microsoft Learn)

---

<a id="id-08"></a>
## What is Privileged Identity Management, and how would you roll it out alongside emergency access accounts?

**Level:** Senior  
**What they're testing:** Least privilege and admin account protection.

### Key points the interviewer listens for

- Just-in-time, time-bound role activation
- MFA, justification, optional approval on activation
- Removes standing admin access
- Audit history and access reviews
- Keep only break-glass accounts permanent
- Needs Entra ID P2 or ID Governance

### Model answer

> PIM gives people admin roles just in time instead of permanently. An engineer is eligible for a role like Intune Administrator and activates it when needed, for a set period, with MFA and a justification, and optionally approval.
>
> The benefit is that nobody has standing admin rights, so a compromised account does far less damage. You also get a clear audit trail of who activated what and why, and access reviews to remove roles people no longer need.
>
> To roll it out, I'd list who holds which roles today, convert permanent assignments to eligible ones, and set shorter activation times for the most powerful roles. The exception is two cloud-only emergency access accounts with permanent Global Administrator, stored securely, excluded from Conditional Access and alerted on every sign-in.

### Explain it like I'm 10

Instead of giving every teacher a master key to keep in their pocket, they each get a promise that they can borrow it when they need it. They sign the book saying why, they get it for one hour, and then it goes back. Two spare master keys stay in a locked safe for real emergencies.

### In practice

PIM requires Microsoft Entra ID P2 or ID Governance licences. Microsoft recommends two cloud-only emergency access accounts with Global Administrator that aren't assigned to individuals, with alerts on any use.

### Common mistakes

- Making emergency accounts dependent on one person's phone
- Allowing activation without approval for the most powerful roles

### Likely follow-up questions

- How often would you test the emergency accounts?
- What's PIM for Groups?

### Sources

- [What is Microsoft Entra Privileged Identity Management?](https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-configure) (Microsoft Learn)
- [Plan a Privileged Identity Management deployment](https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-deployment-plan) (Microsoft Learn)
- [Manage emergency access accounts in Microsoft Entra ID](https://learn.microsoft.com/entra/identity/role-based-access-control/security-emergency-access) (Microsoft Learn)

---

<a id="id-13"></a>
## How would you secure privileged administrator access in a hybrid Microsoft environment?

**Level:** Senior  
**What they're testing:** Privileged access design and operational risk.

### Key points the interviewer listens for

- Use separate standard and admin identities
- Assign least-privilege roles and narrow scopes
- Use PIM for eligible just-in-time activation and approval
- Require strong authentication and managed admin workstations
- Maintain monitored, tested emergency access accounts

### Model answer

> I would reduce standing privilege, use separate standard and admin identities and assign only the narrowest role and scope required. Where supported, I would use PIM with strong authentication, justification, approval and short activation windows. I would require administration from hardened devices and review privileged sign-in activity. I would maintain independent emergency access accounts with alerting and tested recovery procedures.

### Explain it like I'm 10

A master key should not be carried by everybody all day. Keep it secured, check it out only when needed and record who used it.

### In practice

Treat emergency access as an exception: protect it, monitor it and test recovery regularly.

### Common mistakes

- Making all IT staff Global Administrators
- Using PIM without monitoring activations

### Likely follow-up questions

- How would you handle a PIM request during an outage?
- What would you alert on for emergency account usage?

### Sources

- [What is Microsoft Entra Privileged Identity Management?](https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-configure) (Microsoft Learn)
- [Plan a Privileged Identity Management deployment](https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-deployment-plan) (Microsoft Learn)
- [Manage emergency access accounts in Microsoft Entra ID](https://learn.microsoft.com/entra/identity/role-based-access-control/security-emergency-access) (Microsoft Learn)

---
