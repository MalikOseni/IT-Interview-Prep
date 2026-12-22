# Scenarios

Structured troubleshooting, incident response, change control and enterprise service scenarios.

[Back to all topics](README.md)

| # | Level | Question |
|---|---|---|
| 1 | Foundation | [Five tickets land at once and you're the only engineer on shift. How do you decide the order?](#scen-01) |
| 2 | Foundation | [You hit an issue you've never seen before and the usual fixes don't work. How do you approach it?](#scen-02) |
| 3 | Practitioner | [It's 08:45. A finance user reports a sign-in from a country they don't recognise, the CEO's laptop won't connect to Wi-Fi before a 09:30 board meeting, and a floor printer is offline. Walk me through what you do.](#scen-03) |
| 4 | Practitioner | [A senior partner is abroad, has lost their phone, and can't get past MFA. They need email within the hour. What do you do?](#scen-04) |
| 5 | Practitioner | [An employee is being dismissed today. HR wants all access removed at 14:00 while they're in the meeting. How do you handle it?](#scen-05) |
| 6 | Practitioner | [It's 06:00 on a trading floor. A trader's main application won't launch and markets open in 30 minutes. What do you do?](#scen-06) |
| 7 | Practitioner | [After an Autopilot profile change, many new laptops fail at ESP. How do you lead the incident?](#scen-09) |
| 8 | Practitioner | [Several users are blocked from a business app after a Conditional Access change. What do you do?](#scen-10) |
| 9 | Practitioner | [One office loses access to internal applications, but internet access still works. How do you isolate the fault?](#scen-12) |
| 10 | Senior | [At 10:00 on a Monday, users across several offices can't open SharePoint or Teams files, but email works. What do you do?](#scen-07) |
| 11 | Senior | [Your EDR raises a high-severity alert on a laptop in the legal team at 16:50 on a Friday. What do you do?](#scen-08) |
| 12 | Senior | [A privileged account may be compromised. What is your initial response?](#scen-11) |

<a id="scen-01"></a>
## Five tickets land at once and you're the only engineer on shift. How do you decide the order?

**Level:** Foundation  
**What they're testing:** A clear prioritisation method and the ability to communicate while under load.

### Key points the interviewer listens for

- Impact: how many people, how critical
- Urgency: hard deadlines
- Risk: security issues jump the queue
- Group duplicates into one incident
- Send known fixes quickly
- Set expectations with everyone waiting
- Escalate early, not late

### Model answer

> I rank them by business impact, urgency and risk. Anything security-related or affecting many people goes first, then anything with a hard deadline, then single-user issues.
>
> Before I dive in, I scan for patterns. If two or three tickets describe the same problem, I group them into one incident so I fix it once.
>
> For tickets with a known fix, I send the knowledge base article or quick steps straight away, which often clears a ticket in a minute. I send everyone else a short update so they know when to expect help.
>
> Then I give my full attention to the top priority. If it's beyond my access or skills, or it's going to breach the SLA, I escalate early with my notes rather than late.

### Explain it like I'm 10

Imagine you're a school nurse and five kids walk in at once. One has a nosebleed that won't stop, three have the same headache from a smelly classroom, and one lost a plaster. You help the nosebleed first because it's the most serious, you fix the smelly classroom once instead of treating three headaches, and you hand the plaster kid a plaster on the way past.

### In practice

Most service desks use an impact and urgency matrix to set priority (P1 to P4). Saying you'd follow the team's existing priority matrix, and naming impact, urgency and risk, shows you understand how real queues are run.

### Common mistakes

- Working tickets in the order they arrived
- Fixing the same root cause three times as separate tickets
- Going silent on the people who are waiting

### Likely follow-up questions

- What if the CEO's ticket is the lowest impact?
- How do you know when to escalate?

### Sources

- [NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (NIST)

---

<a id="scen-02"></a>
## You hit an issue you've never seen before and the usual fixes don't work. How do you approach it?

**Level:** Foundation  
**What they're testing:** Structured troubleshooting, honesty about limits, and knowing when to escalate.

### Key points the interviewer listens for

- Workaround first so the user keeps working
- Reproduce the issue
- Ask what changed, find the last known good state
- Collect exact error codes and logs
- Research official docs and knowledge base
- Change one thing at a time
- Time-box, then escalate with notes
- Document the fix

### Model answer

> First I make sure the user can keep working, with a workaround like a spare machine or a different session.
>
> Then I reproduce the problem myself so I can see the exact error. I ask what changed and look for the last known good state, such as a recent update, policy change or password change.
>
> I collect the error codes and logs and research them in vendor documentation and our knowledge base. AI tools are useful for ideas, but I check anything they suggest against official docs. I change one thing at a time so I know what actually fixed it.
>
> If I'm not making progress within a sensible time, I escalate to a senior colleague with everything I've tried. Once it's fixed, I write it up so the next person solves it in minutes.

### Explain it like I'm 10

It's like your bike suddenly making a weird noise. You don't take every part off at once. You ride it slowly to hear exactly where the noise comes from, think about what changed (did you just pump the tyres?), try one fix at a time, and if you're stuck you ask someone who knows bikes better, telling them everything you already tried.

### In practice

Interviewers want to hear method more than cleverness. Reproduce, isolate, change one variable, verify, document. Mentioning the last known good state and 'what changed' is what separates experienced engineers from guessers.

### Common mistakes

- Changing several settings at once
- Escalating with no notes, so the senior starts from zero
- Pretending to know instead of saying how you'd find out

### Likely follow-up questions

- How long would you spend before escalating?
- How do you make sure the fix is shared with the team?

### Sources

- [NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (NIST)

---

<a id="scen-03"></a>
## It's 08:45. A finance user reports a sign-in from a country they don't recognise, the CEO's laptop won't connect to Wi-Fi before a 09:30 board meeting, and a floor printer is offline. Walk me through what you do.

**Level:** Practitioner  
**What they're testing:** Prioritising by risk and impact, security containment order, and communication under time pressure.

### Key points the interviewer listens for

- Confirm the scenario before answering
- Rank by risk and impact out loud
- 30-second action for the CEO, or delegate it
- Contain first: revoke sessions, reset password, re-register MFA
- Then investigate sign-in logs, inbox rules, app consents, sent items
- Escalate and document
- Printer goes to the queue

### Model answer

> Just to confirm, it's a sign-in the user doesn't recognise, not a phishing email? Okay.
>
> I'd prioritise by risk and impact. A possibly compromised finance account is the highest risk, the CEO is time-critical, and the printer is lowest.
>
> First, 30 seconds for the CEO. A quick call asking him to restart and reconnect, and I'll check back by 09:15. If a colleague is free, I hand it to them.
>
> Then I contain the account. I quickly confirm it isn't the user's own VPN, then revoke their sessions, reset the password and re-register MFA. After that I investigate the interactive and non-interactive sign-in logs, check for new inbox rules, forwarding or app consents, and review sent items. I escalate to security if there's any sign of data access and document everything.
>
> At 09:15 I check on the CEO. If he's still offline I remote in and reset the network stack, or give him a hotspot so he's ready for 09:30. The printer goes in the queue.

### Explain it like I'm 10

Three problems: someone might be sneaking into a classmate's locker, the head teacher's microphone is broken before assembly, and a pencil sharpener is jammed. You quickly tell the head teacher to try a spare mic, then change the lock on the locker before checking what was taken, and the pencil sharpener can wait.

### In practice

For account compromise, Microsoft's sign-in logs show interactive and non-interactive sign-ins, and the Conditional Access tab shows which policies applied. Containment (revoke sessions, reset credentials) comes before investigation, which matches standard incident response guidance.

### Common mistakes

- Answering a different scenario than the one asked
- Investigating for 20 minutes before containing the account
- Contacting a time-critical executive through a ticket instead of a call

### Likely follow-up questions

- What would make you escalate to the security team?
- How would you stop this happening again?

### Sources

- [Troubleshoot sign-in problems with Conditional Access](https://learn.microsoft.com/entra/identity/conditional-access/troubleshoot-conditional-access) (Microsoft Learn)
- [NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (NIST)

---

<a id="scen-04"></a>
## A senior partner is abroad, has lost their phone, and can't get past MFA. They need email within the hour. What do you do?

**Level:** Practitioner  
**What they're testing:** Balancing urgency with identity verification, and knowing Entra recovery tools.

### Key points the interviewer listens for

- Verify identity properly, because this is a classic social engineering pattern
- Issue a Temporary Access Pass
- Help register a new MFA method
- Remove the lost phone's methods and wipe or retire it
- Check sign-in logs for misuse
- Document and improve the travel process

### Model answer

> This is urgent, but it's also exactly how social engineering looks, so I verify identity first. I'd call them back on a number we already hold, or confirm through their manager or assistant, rather than trusting the request.
>
> Once verified, I issue a Temporary Access Pass in Entra ID so they can sign in and register a new method, for example the Authenticator app on a replacement phone. I keep the TAP short-lived and one-time use if possible.
>
> I remove the lost phone's MFA methods, and if the phone was enrolled in Intune I retire or wipe it. I check the sign-in logs for anything unusual since it went missing.
>
> Then I document it. If senior staff travel a lot, I'd suggest a better process, such as registering a backup method in advance.

### Explain it like I'm 10

Your friend calls saying they lost their house key and need the spare. Before you hand it over, you check it's really them, maybe by calling their mum. Then you give them a key that only works for one hour so they can get in and make a new one, and you change the lock that the lost key opened.

### In practice

A Temporary Access Pass is a time-limited passcode, configurable for single or multiple use, that lets a user sign in and register new methods. Microsoft's guidance also says users who lose a device should remove old methods after registering new ones.

### Common mistakes

- Resetting MFA based on a phone call alone
- Leaving the lost phone registered as an MFA method
- Issuing a long-lived, multi-use pass without a reason

### Likely follow-up questions

- Who in your team should be allowed to issue a TAP?
- What if they're in a country your Conditional Access blocks?

### Sources

- [Configure Temporary Access Pass](https://learn.microsoft.com/entra/identity/authentication/howto-authentication-temporary-access-pass) (Microsoft Learn)
- [Device action: retire](https://learn.microsoft.com/en-us/intune/device-management/actions/retire) (Microsoft Learn)
- [Wipe devices with Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-management/actions/wipe) (Microsoft Learn)

---

<a id="scen-05"></a>
## An employee is being dismissed today. HR wants all access removed at 14:00 while they're in the meeting. How do you handle it?

**Level:** Practitioner  
**What they're testing:** Planning, discretion and complete offboarding.

### Key points the interviewer listens for

- Agree exact time and scope with HR in advance
- Disable the account and revoke sessions at the agreed time
- Remove MFA methods and admin roles
- Retire or wipe company data on devices
- Mailbox handover per policy
- Check shared credentials and non-SSO apps
- Collect hardware, document, use a checklist

### Model answer

> I'd agree the exact time and scope with HR beforehand and keep it confidential.
>
> At 14:00 I disable the account, revoke all sessions and reset the password so they're signed out everywhere immediately. I remove their MFA methods and any admin roles.
>
> On devices, I'd wipe company laptops or retire personal devices so only company apps and data are removed. Their mailbox goes to the manager or is converted to a shared mailbox, depending on policy.
>
> Then I check the less obvious things: shared accounts they knew passwords for, third-party apps outside single sign-on, and building access. I collect the hardware, document each step and confirm to HR that it's done. Ideally this runs from a standard leaver checklist or an automated workflow so nothing gets missed under pressure.

### Explain it like I'm 10

When someone leaves a club on bad terms, you don't just take their membership card. You change the door code they knew, take back the keys to the equipment cupboard, and make sure their name is removed from the shared notebook, all at the exact moment they leave, so they can't take anything on the way out.

### In practice

Retire removes company apps and data and unenrolls the device while keeping personal data. Wipe factory-resets the device. Knowing which to use for company versus personal devices is a common follow-up.

### Common mistakes

- Disabling the account but leaving sessions alive
- Forgetting service or shared accounts the person knew
- Wiping a personal phone when retire was appropriate

### Likely follow-up questions

- What's the difference between retire and wipe?
- How would you automate leavers?

### Sources

- [Device action: retire](https://learn.microsoft.com/en-us/intune/device-management/actions/retire) (Microsoft Learn)
- [Wipe devices with Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-management/actions/wipe) (Microsoft Learn)
- [About shared mailboxes](https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes) (Microsoft Learn)

---

<a id="scen-06"></a>
## It's 06:00 on a trading floor. A trader's main application won't launch and markets open in 30 minutes. What do you do?

**Level:** Practitioner  
**What they're testing:** Working to a hard deadline, getting the user productive first, and clear updates.

### Key points the interviewer listens for

- Get the trader working first: spare machine or another session
- Check whether others are affected
- Read the exact error, check overnight changes
- Restart the app and services, check logs
- Time-box, then escalate to vendor or senior
- Give the desk a clear ETA
- Root cause after the open, handover note

### Model answer

> With 30 minutes to the open, my first job is getting the trader working, then fixing the root cause.
>
> I check straight away whether anyone else is affected. If it's everyone, it's the app or the network, so I escalate immediately. If it's just one person, I move them to a spare machine or another session so they're ready for the open.
>
> Then I look at the exact error and ask what changed overnight, like an update, an expired password or a certificate. I restart the app and its services, clear its cache and check the logs.
>
> I time-box it. If it isn't fixed in about 15 minutes, I escalate to a senior engineer or the vendor with my notes. I keep the desk updated with a clear ETA, and after the open I find the root cause and leave a handover note for the next shift.

### Explain it like I'm 10

Your football boots split five minutes before the match. You don't sit there gluing them. You borrow a spare pair so you can play, and fix your own boots after the game.

### In practice

In time-critical environments such as trading, the workaround is the first fix. Interviewers listen for 'restore service first, root cause second', a clear check on scope (one user or many), and disciplined escalation.

### Common mistakes

- Spending 25 minutes troubleshooting with no fallback
- Not checking whether it's one user or everyone
- Leaving no handover for the next shift

### Likely follow-up questions

- What would you prepare before 06:00 to make this less likely?
- Who would you tell, and when?

### Sources

- [NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (NIST)

---

<a id="scen-09"></a>
## After an Autopilot profile change, many new laptops fail at ESP. How do you lead the incident?

**Level:** Practitioner  
**What they're testing:** Endpoint incident triage and change correlation.

### Key points the interviewer listens for

- Confirm scope by model, location, user and network
- Compare affected and successful devices
- Check ESP stage, app assignments and IME logs
- Pause or roll back the correlated change safely
- Communicate recovery and add pre-production validation

### Model answer

> I would confirm impact and identify which models, sites and user groups are affected. I would compare failed devices with successful ones and check the timeline against the Autopilot profile or app assignment change. I would isolate the ESP stage and exact application or policy failure. If evidence points to the recent change, I would pause the rollout or roll back through change control. I would validate recovery on a pilot group before resuming.

### Explain it like I'm 10

If a shared setup change breaks many new devices, investigate the common change before treating each laptop as a separate fault.

### In practice

Lead with impact and timeline, then use evidence to decide whether to pause, roll back or continue.

### Common mistakes

- Wiping every affected device immediately
- Continuing rollout while the failure rate grows

### Likely follow-up questions

- What evidence would justify a rollback?
- How would you measure recovery?

### Sources

- [Troubleshoot the Enrollment Status Page (ESP)](https://learn.microsoft.com/en-us/troubleshoot/mem/intune/device-enrollment/understand-troubleshoot-esp) (Microsoft Learn)
- [Troubleshoot Windows Autopilot](https://learn.microsoft.com/en-us/autopilot/troubleshooting) (Microsoft Learn)
- [Understanding the flow behind Win32 app delivery through Intune](https://learn.microsoft.com/en-us/troubleshoot/mem/intune/app-management/develop-deliver-working-win32-app-via-intune) (Microsoft Learn)

---

<a id="scen-10"></a>
## Several users are blocked from a business app after a Conditional Access change. What do you do?

**Level:** Practitioner  
**What they're testing:** Identity incident response and safe policy rollback.

### Key points the interviewer listens for

- Confirm affected users, app and start time
- Inspect sign-in logs and policy results
- Identify changed scope or grant control
- Use approved rollback or report-only mode when appropriate
- Maintain emergency access and communicate impact

### Model answer

> I would establish the business impact and start time, then inspect Entra sign-in logs. I would compare Conditional Access results and identify whether a recent scope, device requirement, authentication strength or location condition changed. If that change caused the outage, I would follow change control to roll back or adjust the narrowest part of the policy, preserving required protections and emergency access. I would validate with a test user and affected business users.

### Explain it like I'm 10

The new security check may be stopping the right people as well as the wrong ones. Check the rule and restore access safely without removing every lock.

### In practice

Do not disable every policy. Make the smallest safe change that restores intended access.

### Common mistakes

- Turning off Conditional Access tenant-wide
- Ignoring service account or emergency access dependencies

### Likely follow-up questions

- How would you test the updated policy?
- Which sign-in log fields matter?

### Sources

- [Troubleshoot sign-in problems with Conditional Access](https://learn.microsoft.com/entra/identity/conditional-access/troubleshoot-conditional-access) (Microsoft Learn)
- [Sign-in logs in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins) (Microsoft Learn)
- [Analyze Conditional Access policy impact (report-only mode)](https://learn.microsoft.com/entra/identity/conditional-access/concept-conditional-access-report-only) (Microsoft Learn)

---

<a id="scen-12"></a>
## One office loses access to internal applications, but internet access still works. How do you isolate the fault?

**Level:** Practitioner  
**What they're testing:** Branch network troubleshooting across DNS, VPN, routing and service layers.

### Key points the interviewer listens for

- Map affected users, VLANs and application destinations
- Check local DNS and internal hostname resolution
- Verify VPN/SD-WAN routes and firewall policy
- Test service IP and TCP port separately
- Compare with another office and recent network changes

### Model answer

> I would confirm whether all users in the office are affected, whether the issue is limited to one VLAN and which internal applications are unavailable. I would check whether internal DNS names resolve, then compare access by hostname and IP. I would inspect VPN or SD-WAN tunnel health, routes and firewall logs, and test the required application port. I would compare with a working office and check recent network changes before escalating the WAN circuit.

### Explain it like I'm 10

The office can reach the public road but may have lost the private road to headquarters.

### In practice

Separate DNS, routing, firewall and application listener tests, and communicate the scope clearly.

### Common mistakes

- Rebooting all network equipment before collecting evidence
- Blaming DNS without testing IP connectivity

### Likely follow-up questions

- What is the difference between a route failure and a firewall drop?
- How would you validate service restoration?

### Sources

- [Troubleshoot DNS Client Name Resolution Issues](https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/troubleshoot-dns-client-resolution-issues) (Microsoft Learn)
- [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection) (Microsoft Learn)
- [About VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways) (Microsoft Learn)
- [Network security groups](https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview) (Microsoft Learn)

---

<a id="scen-07"></a>
## At 10:00 on a Monday, users across several offices can't open SharePoint or Teams files, but email works. What do you do?

**Level:** Senior  
**What they're testing:** Spotting a service-wide pattern, running a major incident, and checking vendor health and recent changes.

### Key points the interviewer listens for

- Recognise the pattern: many users, many sites, one service
- Log one major incident and link tickets
- Check Microsoft 365 Service health first
- Ask what changed: Conditional Access, firewall, proxy, DNS
- Test from outside the network
- Regular updates, workaround, vendor case, post-incident review

### Model answer

> Several offices, SharePoint and Teams both down, email fine. That tells me it's service-wide or a recent change, not individual users.
>
> I'd log one major incident, link the incoming tickets, and send a quick update so the service desk isn't flooded.
>
> Then I check Service health in the Microsoft 365 admin center. Teams stores files in SharePoint, so one SharePoint problem explains both.
>
> If Microsoft is healthy, I ask what changed recently, such as Conditional Access, firewall, proxy or DNS, and look for a failure pattern in the sign-in logs. I test from outside our network to rule our network in or out.
>
> I escalate to senior engineers, open a Microsoft case if needed, offer a workaround like the browser, and send updates every 30 minutes. Afterwards I write a short post-incident review.

### Explain it like I'm 10

If one kid's tablet can't load a game, it's probably their tablet. If every tablet in every classroom can't load the same game, it's probably the game company or the school's internet. You check the game company's 'are we broken?' page first, and ask the caretaker if anything changed with the internet over the weekend.

### In practice

Microsoft recommends checking Service health before spending time troubleshooting or calling support. Three scoping questions work for any outage: how many are affected, what changed, and is it us or the vendor?

### Common mistakes

- Troubleshooting individual users during a service-wide incident
- Forgetting to check recent internal changes
- No regular communication while the incident runs

### Likely follow-up questions

- What goes in a post-incident review?
- How would you communicate to non-technical leadership?

### Sources

- [How to check Microsoft 365 service health](https://learn.microsoft.com/en-us/microsoft-365/enterprise/view-service-health) (Microsoft Learn)
- [Troubleshoot sign-in problems with Conditional Access](https://learn.microsoft.com/entra/identity/conditional-access/troubleshoot-conditional-access) (Microsoft Learn)
- [NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (NIST)

---

<a id="scen-08"></a>
## Your EDR raises a high-severity alert on a laptop in the legal team at 16:50 on a Friday. What do you do?

**Level:** Senior  
**What they're testing:** Security incident handling, judgement unaffected by timing, and evidence preservation.

### Key points the interviewer listens for

- Treat it as urgent regardless of time
- Isolate the device through the EDR console
- Review the alert, process tree and file
- Tell the user not to power off
- Check other devices for the same indicators
- Revoke sessions and reset credentials if theft is possible
- Escalate per incident process, keep a timeline
- Reimage if confirmed, tune if false positive

### Model answer

> Friday at 16:50 doesn't change anything. A high-severity alert gets handled now.
>
> First I isolate the laptop through the EDR console. That stops any spread but keeps the device connected to the security service so we can still investigate. I ask the user not to shut it down.
>
> Then I review the alert itself: the process tree, the file and where it came from, such as an email attachment or a download. I check whether the same file or behaviour appears on any other device.
>
> If credentials could have been exposed, I revoke the user's sessions and reset the password. I escalate to the security lead following the incident process and keep a timeline as I go.
>
> If it's confirmed malicious, the device is wiped and rebuilt. If it's a false positive, I release it and tune the detection.

### Explain it like I'm 10

If the smoke alarm goes off in one classroom at home time, you don't ignore it because everyone's leaving. You shut that room's door so smoke doesn't spread, check what's burning, look in the other rooms, and only open the door again once you know it's safe.

### In practice

Microsoft Defender for Endpoint, including Plan 1, supports device isolation as a manual response action. Isolation keeps the device connected to the Defender service while cutting other network access. Other EDR tools such as SentinelOne offer equivalent network quarantine.

### Common mistakes

- Powering the device off and losing volatile evidence
- Investigating before containing
- Not checking for the same indicator elsewhere

### Likely follow-up questions

- When would you involve legal or leadership?
- What would you put in the incident timeline?

### Sources

- [Overview of endpoint detection and response](https://learn.microsoft.com/en-us/defender-endpoint/overview-endpoint-detection-response) (Microsoft Learn)
- [Investigate devices in Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/investigate-machines) (Microsoft Learn)
- [NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (NIST)

---

<a id="scen-11"></a>
## A privileged account may be compromised. What is your initial response?

**Level:** Senior  
**What they're testing:** Identity security containment and evidence preservation.

### Key points the interviewer listens for

- Activate incident process and confirm severity
- Restrict account and revoke sessions using approved procedure
- Preserve sign-in, audit and endpoint evidence
- Check role changes, app consent, mailbox rules and lateral movement
- Coordinate recovery and credential rotation

### Model answer

> I would activate the security incident process and confirm who is leading the response. I would contain the identity according to the approved procedure, which may include restricting the account, revoking sessions and resetting credentials. I would preserve sign-in and audit logs, endpoint telemetry and relevant application evidence. I would inspect role assignments, PIM activations, app consents, mailbox rules and authentication changes, then coordinate recovery before restoring access.

### Explain it like I'm 10

If someone may have copied the master key, secure the building, record who entered and replace the compromised key only after you know which doors it opened.

### In practice

Contain, investigate scope, eradicate persistence and recover. Maintain an evidence trail.

### Common mistakes

- Only resetting the password and assuming the incident is over
- Deleting logs or wiping a device before evidence is captured

### Likely follow-up questions

- What persistence mechanisms would you review in Microsoft 365?
- When would you isolate an endpoint?

### Sources

- [NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (NIST)
- [Sign-in logs in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins) (Microsoft Learn)
- [Investigate devices in Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/investigate-machines) (Microsoft Learn)
- [What is Microsoft Entra Privileged Identity Management?](https://learn.microsoft.com/entra/id-governance/privileged-identity-management/pim-configure) (Microsoft Learn)

---
