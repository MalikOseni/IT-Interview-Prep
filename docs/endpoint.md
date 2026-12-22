# Endpoint and devices

Intune, Autopilot, ESP, app delivery, compliance, Defender and endpoint security.

[Back to all topics](README.md)

| # | Level | Question |
|---|---|---|
| 1 | Foundation | [What's the difference between a compliance policy and a configuration profile in Intune?](#end-01) |
| 2 | Foundation | [In Intune, what's the difference between retire and wipe, and when do you use each?](#end-02) |
| 3 | Foundation | [A user is stuck on a BitLocker recovery screen. What do you do?](#end-03) |
| 4 | Foundation | [What happens during a Windows Autopilot deployment?](#end-09) |
| 5 | Practitioner | [A Win32 app shows as failed in Intune, but the user says it installed fine. Why might that be?](#end-04) |
| 6 | Practitioner | [A new Windows laptop gets stuck during the Device Setup phase of the Enrollment Status Page in Autopilot. How do you troubleshoot it?](#end-05) |
| 7 | Practitioner | [How do you manage macOS devices at scale? How does Jamf compare with Intune for Mac?](#end-06) |
| 8 | Practitioner | [Autopilot ESP is stuck while installing required apps. How do you troubleshoot it?](#end-10) |
| 9 | Practitioner | [How do compliance policies, configuration profiles and security baselines work together?](#end-11) |
| 10 | Practitioner | [What is the difference between Defender Antivirus and Endpoint Detection and Response?](#end-12) |
| 11 | Senior | [How would you manage Windows updates across around 500 devices?](#end-07) |
| 12 | Senior | [Staff want work email on personal phones but refuse to enroll them. How would you protect company data?](#end-08) |
| 13 | Senior | [How would you reduce local administrator risk across a Windows endpoint estate?](#end-13) |

<a id="end-01"></a>
## What's the difference between a compliance policy and a configuration profile in Intune?

**Level:** Foundation  
**What they're testing:** Intune fundamentals and how they connect to Conditional Access.

### Key points the interviewer listens for

- Configuration profile pushes settings
- Compliance policy checks rules and marks compliant or not
- Conditional Access uses the compliance result
- Example pairing: profile enables BitLocker, compliance requires it
- Actions for noncompliance and grace periods

### Model answer

> A configuration profile pushes settings to a device, like Wi-Fi, BitLocker, restrictions or certificates. A compliance policy checks whether a device meets your rules and marks it compliant or not compliant.
>
> They work together. A configuration profile turns on BitLocker, and a compliance policy requires BitLocker. Conditional Access then uses that compliance status to allow or block access to company apps.
>
> On the compliance side, I'd set actions for noncompliance, such as emailing the user first and giving a grace period before the device is marked noncompliant, so people can fix things before they're blocked.

### Explain it like I'm 10

A configuration profile is your parent packing your school bag for you. A compliance policy is the teacher checking at the door that you've got your pencil case and PE kit. If you haven't, you can't go into the lesson until you sort it.

### In practice

Microsoft describes compliance policies as rules and conditions used to evaluate managed devices, and Conditional Access can block access for noncompliant devices.

### Common mistakes

- Mixing the two up
- Forgetting the link to Conditional Access

### Likely follow-up questions

- What happens to devices with no compliance policy assigned?
- How often do devices check in?

### Sources

- [Device compliance policies in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-security/compliance/overview) (Microsoft Learn)
- [Create a device compliance policy in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-security/compliance/create-policy) (Microsoft Learn)

---

<a id="end-02"></a>
## In Intune, what's the difference between retire and wipe, and when do you use each?

**Level:** Foundation  
**What they're testing:** Device lifecycle and data protection judgement.

### Key points the interviewer listens for

- Retire removes company apps, data and profiles, keeps personal data, unenrolls
- Wipe factory resets the device
- Retire for personal devices and leavers on BYOD
- Wipe for company devices being reissued, lost or stolen
- Both apply at the next check-in

### Model answer

> Retire removes company data, managed apps, settings and profiles from a device, then unenrolls it from Intune, while leaving personal data alone. Wipe is a factory reset that removes everything.
>
> I'd use retire for personal phones, for example when someone leaves and their own phone had work email on it. I'd use wipe for company devices that are being reissued, or devices that are lost or stolen.
>
> Both actions run the next time the device checks in, so for a lost device I'd also make sure the account sessions are revoked straight away.

### Explain it like I'm 10

Retire is the school taking back its textbooks from your bag but leaving your own comics. Wipe is emptying the entire bag back to brand new.

### In practice

Retire keeps user content intact and is ideal for personally owned devices, while Wipe restores factory settings. Both are triggered when the device next checks in with Intune.

### Common mistakes

- Wiping a personal phone
- Assuming the action is instant

### Likely follow-up questions

- What does Autopilot reset do?
- What's the Delete action?

### Sources

- [Device action: retire](https://learn.microsoft.com/en-us/intune/device-management/actions/retire) (Microsoft Learn)
- [Wipe devices with Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-management/actions/wipe) (Microsoft Learn)

---

<a id="end-03"></a>
## A user is stuck on a BitLocker recovery screen. What do you do?

**Level:** Foundation  
**What they're testing:** Calm process, identity verification and root cause.

### Key points the interviewer listens for

- Verify the user's identity first
- Use the recovery key ID shown on screen
- Find the key in Intune or Entra (or AD)
- Confirm it boots
- Find the trigger: firmware update, TPM change, hardware
- Rotate the key after use

### Model answer

> First I verify who I'm speaking to, because a recovery key unlocks the whole disk.
>
> Then I take the recovery key ID shown on the screen and find the matching key against the device in Intune or Entra ID, or Active Directory for older devices. I read it to the user and confirm the device boots.
>
> Once it's up, I find out what triggered recovery. It's usually a BIOS or firmware update, a TPM change, or a hardware swap.
>
> After the key has been used, I rotate it so the old one no longer works. If firmware updates are the cause across the fleet, I make sure BitLocker is suspended during those updates.

### Explain it like I'm 10

Your diary has a lock, and the spare key is kept by your teacher. If you forget your combination, the teacher first checks it's really you, then reads you the spare code. After you're in, they make a brand new spare code because someone else might have heard the old one.

### In practice

Microsoft's helpdesk recovery checklist starts with verifying the user's identity and recording the recovery key ID. Intune also has a BitLocker key rotation action for when a key has been shared during a support call.

### Common mistakes

- Reading out a key without verifying identity
- Not rotating the key afterwards

### Likely follow-up questions

- How do you stop firmware updates triggering recovery?
- Where else can a user find their own key?

### Sources

- [BitLocker recovery process](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-process) (Microsoft Learn)
- [Device action: BitLocker key rotation](https://learn.microsoft.com/en-us/intune/device-management/actions/rotate-bitlocker-keys) (Microsoft Learn)

---

<a id="end-09"></a>
## What happens during a Windows Autopilot deployment?

**Level:** Foundation  
**What they're testing:** Modern cloud-managed Windows provisioning.

### Key points the interviewer listens for

- Device hardware identity is registered and assigned an Autopilot profile
- User signs in and device joins Entra ID
- Device enrolls into Intune and receives assigned apps and policies
- ESP tracks selected required apps and policies

### Model answer

> Autopilot lets an organisation configure a new or reset Windows device through cloud services. The device is registered with the organisation, receives a deployment profile, connects to the internet and the user signs in. It joins Entra ID, enrolls in Intune and receives assigned applications and policies. ESP can hold the user at setup while selected apps and settings are applied.

### Explain it like I'm 10

A new laptop opens its first-day checklist, contacts the company and downloads the tools it needs.

### In practice

Validate the complete flow with representative users and networks, not just whether the desktop appears.

### Common mistakes

- Describing Autopilot as just a Windows image
- Assuming the device is ready as soon as the desktop appears

### Likely follow-up questions

- What does ESP block the user from doing?
- What is pre-provisioned deployment?

### Sources

- [Windows Autopilot overview](https://learn.microsoft.com/en-us/autopilot/overview) (Microsoft Learn)
- [Set up the Enrollment Status Page](https://learn.microsoft.com/en-us/intune/device-enrollment/windows/setup-status-page) (Microsoft Learn)

---

<a id="end-04"></a>
## A Win32 app shows as failed in Intune, but the user says it installed fine. Why might that be?

**Level:** Practitioner  
**What they're testing:** App deployment troubleshooting.

### Key points the interviewer listens for

- Detection rule doesn't match what was installed
- Install context: user versus system
- Return codes treated as failure
- Check the Intune Management Extension logs
- Fix detection, test on a pilot device, redeploy

### Model answer

> Most often the detection rule is wrong. The app installed, but Intune is checking for a file path, registry key or version that doesn't match, so it reports a failure.
>
> Other causes are the install context, for example a per-user install when detection runs as SYSTEM, or a return code such as a restart request being treated as a failure.
>
> I'd check the Intune Management Extension logs on the device, under ProgramData, to see what the installer returned and what detection found. Then I fix the detection rule or return code mapping, test on one device, and redeploy. I always validate detection on a pilot device before assigning widely.

### Explain it like I'm 10

You put your homework in the tray, but the teacher looks in the wrong tray and marks you as 'not handed in'. The homework is fine. The teacher just needs to look in the right place.

### In practice

With a custom detection script, Intune treats the app as detected only when the script exits with code 0 and writes something to STDOUT. Error 0x87D1041C is commonly reported when an app isn't detected after a successful install.

### Common mistakes

- Repackaging the app when only detection is wrong
- Testing detection as an admin user instead of SYSTEM

### Likely follow-up questions

- When would you use a script-based detection rule?
- How do app dependencies work?

### Sources

- [Add, assign and monitor a Win32 app in Microsoft Intune](https://learn.microsoft.com/en-us/intune/app-management/deployment/add-win32) (Microsoft Learn)
- [Understanding the flow behind Win32 app delivery through Intune](https://learn.microsoft.com/en-us/troubleshoot/mem/intune/app-management/develop-deliver-working-win32-app-via-intune) (Microsoft Learn)

---

<a id="end-05"></a>
## A new Windows laptop gets stuck during the Device Setup phase of the Enrollment Status Page in Autopilot. How do you troubleshoot it?

**Level:** Practitioner  
**What they're testing:** Autopilot depth, exact tools, and matching cause to symptom.

### Key points the interviewer listens for

- ESP is waiting on a tracked app or policy
- Shift+F10, mdmdiagnosticstool to collect logs
- Intune Management Extension logs, event logs
- Intune Autopilot deployment and enrollment reports
- Common causes: Win32 detection, mixed LOB and Win32, user-assigned apps, network or proxy
- Fix, reset, rerun
- Keep blocking apps to essentials

### Model answer

> If Device Setup hangs, the ESP is usually waiting on an app or policy it's tracking that hasn't finished.
>
> On the device I press Shift+F10 for a command prompt and run mdmdiagnosticstool to collect the Autopilot and enrollment logs. I check the Intune Management Extension logs under ProgramData and the device management event logs. In Intune, the Autopilot deployment and enrollment reports show which app or policy is blocking.
>
> Common causes are a Win32 app with a wrong detection rule or failed install, LOB and Win32 apps installing at the same time, apps assigned to users instead of devices, or proxy and firewall rules blocking required endpoints.
>
> Once the cause is fixed, I reset the device and run Autopilot again. Longer term, I keep the ESP's blocking apps to the essentials so one app can't hold up the whole build.

### Explain it like I'm 10

A new laptop is like a new student who can't start lessons until every item on their checklist is ticked. If they're stuck, it's because one item, maybe a book that never arrived, isn't ticked. You check the list to find which item is missing instead of sending them home and starting over.

### In practice

Microsoft's ESP troubleshooting guide covers collecting logs with Shift+F10 and mdmdiagnosticstool, and an ESP profile can let users collect logs on timeout. Proxy or firewall blocks are a documented cause of enrollment failures.

### Common mistakes

- Deleting and re-importing the Autopilot record when the problem is an app
- Making every app a blocking app

### Likely follow-up questions

- What's the difference between Device Setup and Account Setup?
- How would you speed up provisioning?

### Sources

- [Troubleshoot the Enrollment Status Page (ESP)](https://learn.microsoft.com/en-us/troubleshoot/mem/intune/device-enrollment/understand-troubleshoot-esp) (Microsoft Learn)
- [Set up the Enrollment Status Page](https://learn.microsoft.com/en-us/intune/device-enrollment/windows/setup-status-page) (Microsoft Learn)
- [Add, assign and monitor a Win32 app in Microsoft Intune](https://learn.microsoft.com/en-us/intune/app-management/deployment/add-win32) (Microsoft Learn)

---

<a id="end-06"></a>
## How do you manage macOS devices at scale? How does Jamf compare with Intune for Mac?

**Level:** Practitioner  
**What they're testing:** Apple management experience and balanced tool judgement.

### Key points the interviewer listens for

- Apple Business Manager and automated device enrollment
- Configuration profiles, privacy permissions, FileVault with key escrow
- Jamf: deeper Mac features, policies, scripts, Self Service, inventory
- Intune: one console across platforms, native compliance for Conditional Access
- Decide by Mac count and depth of Mac requirements

### Model answer

> Company Macs come in through Apple Business Manager with automated device enrollment, so they enroll during Setup Assistant from first boot. From there, configuration profiles handle settings, privacy permissions, FileVault with the recovery key escrowed, and app deployment.
>
> Jamf goes deeper on the Mac, with policies, scripts, Self Service and detailed inventory, so it's strong when you have many Macs or complex Mac requirements. Intune gives you one console for Windows, macOS, iOS and Android and plugs straight into Conditional Access through compliance.
>
> The deciding factors are how many Macs you have, how deep the Mac requirements go, and whether you want one tool or the best Mac tool. Many organisations run Jamf and still feed device compliance into Entra ID for Conditional Access.

### Explain it like I'm 10

Intune is a family car that carries everyone. Jamf is a specialist van built for one job, carrying Macs, with lots of handy shelves for Mac tools. If you only have a few Macs, the family car is fine. If you have loads, the specialist van is worth it.

### In practice

Intune supports BYOD enrollment, automated device enrollment through Apple Business or Apple School Manager, and direct enrollment for macOS.

### Common mistakes

- Bashing one tool
- Forgetting key escrow for FileVault

### Likely follow-up questions

- What's a bootstrap token?
- How would you deploy a PKG app?

### Sources

- [Set up enrollment for macOS devices in Intune](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/methods-macos) (Microsoft Learn)
- [Deployment guide: manage macOS devices in Microsoft Intune](https://learn.microsoft.com/en-us/intune/fundamentals/platform-guide-macos) (Microsoft Learn)

---

<a id="end-10"></a>
## Autopilot ESP is stuck while installing required apps. How do you troubleshoot it?

**Level:** Practitioner  
**What they're testing:** Autopilot, ESP and Win32 application diagnosis.

### Key points the interviewer listens for

- Capture device, user, profile and exact ESP stage/error
- Check network, DNS, time, proxy and required endpoints
- Verify device assignment, enrollment and required-app targeting
- Inspect Intune Management Extension logs and app detection rules

### Model answer

> I would record the device, user, deployment profile, exact ESP stage and error. I would confirm network access, DNS, time, proxy and firewall access to required services. In Intune I would verify the profile, group membership, enrollment and required app assignments. For Win32 apps I would inspect IME logs and review install commands, exit codes, detection rules, dependencies and system versus user context. I would validate the fix on a pilot device.

### Explain it like I'm 10

The checklist is waiting for one item. Find which item is failing instead of restarting the whole process.

### In practice

Separate app deployment failure from enrollment or network failure.

### Common mistakes

- Deleting device objects without understanding the fault
- Making every ESP app non-blocking to hide failures

### Likely follow-up questions

- Where are IME logs stored?
- How can a detection rule make a successful install appear failed?

### Sources

- [Troubleshoot the Enrollment Status Page (ESP)](https://learn.microsoft.com/en-us/troubleshoot/mem/intune/device-enrollment/understand-troubleshoot-esp) (Microsoft Learn)
- [Troubleshoot Windows Autopilot](https://learn.microsoft.com/en-us/autopilot/troubleshooting) (Microsoft Learn)
- [Understanding the flow behind Win32 app delivery through Intune](https://learn.microsoft.com/en-us/troubleshoot/mem/intune/app-management/develop-deliver-working-win32-app-via-intune) (Microsoft Learn)
- [Add, assign and monitor a Win32 app in Microsoft Intune](https://learn.microsoft.com/en-us/intune/app-management/deployment/add-win32) (Microsoft Learn)

---

<a id="end-11"></a>
## How do compliance policies, configuration profiles and security baselines work together?

**Level:** Practitioner  
**What they're testing:** Endpoint configuration governance.

### Key points the interviewer listens for

- Profiles configure device settings
- Compliance policies evaluate whether requirements are met
- Security baselines provide recommended security settings
- Conditional Access can use compliance state as a signal

### Model answer

> Configuration profiles push device settings, compliance policies evaluate whether devices meet requirements, and security baselines provide a curated security starting point. Conditional Access can use the compliance result when deciding access. I would map overlapping settings, define ownership, scope assignments and pilot the configuration on representative devices. I would review reports for conflicts and document exceptions.

### Explain it like I'm 10

A profile sets the rules, a baseline gives a recommended rulebook, and compliance checks whether the device follows the required rules.

### In practice

Avoid overlapping policies that configure the same setting inconsistently. Compliance is not proof that a device is uncompromised.

### Common mistakes

- Assuming a baseline automatically makes every device compliant
- Ignoring conflicts between management tools

### Likely follow-up questions

- What can happen when two profiles configure the same setting?
- Can a compliant device still be compromised?

### Sources

- [Security baselines in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-security/security-baselines/overview) (Microsoft Learn)
- [Device compliance policies in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-security/compliance/overview) (Microsoft Learn)
- [Create a device compliance policy in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-security/compliance/create-policy) (Microsoft Learn)

---

<a id="end-12"></a>
## What is the difference between Defender Antivirus and Endpoint Detection and Response?

**Level:** Practitioner  
**What they're testing:** Endpoint protection and investigation fundamentals.

### Key points the interviewer listens for

- Antivirus prevents and detects threats on the device
- EDR collects telemetry and supports investigation and response
- Investigate alert timeline, evidence and device scope
- Isolation can contain a device while preserving management connectivity

### Model answer

> Defender Antivirus provides preventive and detection capabilities. EDR adds telemetry and investigation tools so analysts can understand activity over time and take response actions. Device isolation can contain a suspected compromised endpoint while retaining the management channel needed for investigation. I would validate the alert and scope, inspect the device timeline and follow the incident procedure before containment.

### Explain it like I'm 10

Antivirus is the alarm. EDR is the security camera and investigation team. Isolation is closing the door to stop the problem spreading.

### In practice

Do not assume an alert equals confirmed compromise. Preserve evidence and validate remediation before release.

### Common mistakes

- Wiping a device before collecting evidence
- Isolating a critical device without coordination

### Likely follow-up questions

- What telemetry would you inspect first?
- How would you validate remediation?

### Sources

- [Investigate devices in Microsoft Defender for Endpoint](https://learn.microsoft.com/en-us/defender-endpoint/investigate-machines) (Microsoft Learn)
- [Overview of endpoint detection and response](https://learn.microsoft.com/en-us/defender-endpoint/overview-endpoint-detection-response) (Microsoft Learn)
- [NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations](https://csrc.nist.gov/pubs/sp/800/61/r3/final) (NIST)

---

<a id="end-07"></a>
## How would you manage Windows updates across around 500 devices?

**Level:** Senior  
**What they're testing:** Patch management at scale with risk control.

### Key points the interviewer listens for

- Update rings: pilot, early, broad
- Deferrals, deadlines, grace periods
- Feature updates as their own policy
- Drivers and firmware handled separately
- Reporting and compliance tie-in
- Pause and roll back plan
- Communicate with users

### Model answer

> I'd use update ring policies in Intune. A small pilot ring of IT and willing users gets updates first, then an early ring, then everyone else a few days later. A bad update then hits ten devices, not five hundred.
>
> I'd set deferrals, deadlines and grace periods so updates install reliably without forcing restarts in the middle of someone's work. Feature updates get their own policy and more testing, and drivers and firmware are managed separately.
>
> I'd watch the update reports for devices falling behind and tie it into compliance, so devices that are too far out of date get flagged. If a bad update shows up in the pilot, I pause the rings and roll back.

### Explain it like I'm 10

When the canteen tries a new recipe, the dinner ladies taste it first, then one class, then the whole school. If the first class says it's horrible, they stop before the whole school gets sick.

### In practice

Update ring policies control how Windows Update behaves on devices and work alongside feature, quality and driver update policies. Where Windows Autopatch manages devices, it may create and maintain rings itself.

### Common mistakes

- Sending updates to everyone on the same day
- No way to pause a bad update

### Likely follow-up questions

- How would you handle an emergency zero-day patch?
- What's Windows Autopatch?

### Sources

- [Manage Windows Update ring policies](https://learn.microsoft.com/en-us/intune/device-updates/windows/manage-update-rings) (Microsoft Learn)
- [Device compliance policies in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-security/compliance/overview) (Microsoft Learn)

---

<a id="end-08"></a>
## Staff want work email on personal phones but refuse to enroll them. How would you protect company data?

**Level:** Senior  
**What they're testing:** MAM versus MDM design and privacy-respecting security.

### Key points the interviewer listens for

- App protection policies (MAM) without device enrollment
- PIN, encryption, block copy-paste to personal apps
- Selective wipe of work data only
- Conditional Access requiring app protection
- SharePoint unmanaged device limits as an extra layer
- Explain privacy to users

### Model answer

> I'd use Intune app protection policies, sometimes called MAM, which protect data inside apps like Outlook and Teams without enrolling the whole phone.
>
> The policy can require a PIN for the app, encrypt work data, block copy and paste into personal apps, and stop saving files to personal storage. If someone leaves, you selectively wipe only the work data and their photos are untouched.
>
> I'd pair it with Conditional Access requiring an app protection policy for mobile access, so people can't simply use the phone's built-in mail app. For SharePoint and OneDrive, I could add browser-only limited access for unmanaged devices.
>
> The key message to staff is privacy: IT can't see their personal apps, photos or messages, only the work container.

### Explain it like I'm 10

Instead of the school taking over your whole phone, it puts the school stuff in a locked lunchbox inside your phone. The school can lock or empty its lunchbox, but it can't look in the rest of your bag.

### In practice

Microsoft describes app protection policies as rules that keep organisational data safe inside managed apps, without requiring device enrollment. Microsoft's data protection framework groups settings into levels, from basic to high.

### Common mistakes

- Forcing full enrollment on personal phones
- Forgetting the Conditional Access piece, so users bypass the managed apps

### Likely follow-up questions

- Which apps support app protection?
- How do you handle Android versus iOS differences?

### Sources

- [App protection policies overview](https://learn.microsoft.com/en-us/intune/app-management/protection/overview) (Microsoft Learn)
- [Control access from unmanaged devices (SharePoint and OneDrive)](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices) (Microsoft Learn)

---

<a id="end-13"></a>
## How would you reduce local administrator risk across a Windows endpoint estate?

**Level:** Senior  
**What they're testing:** Endpoint privilege management.

### Key points the interviewer listens for

- Remove routine users from local Administrators
- Use Windows LAPS for unique, rotated local admin passwords
- Use controlled elevation where available
- Audit privileged group membership and password retrieval

### Model answer

> I would remove permanent local admin rights from standard users and inventory the tasks and apps that genuinely require elevation. Windows LAPS can manage and rotate unique local administrator passwords, with access restricted and audited. Where available, I would use controlled elevation so approved tasks can run without permanent administrator rights. I would pilot with IT and representative users, monitor support demand and document recovery.

### Explain it like I'm 10

Instead of giving everyone the master key, each device gets its own managed emergency key and only approved people can retrieve it.

### In practice

LAPS reduces shared-password risk but does not replace least privilege, patching or monitoring.

### Common mistakes

- Using one local admin password on every laptop
- Giving broad LAPS password-read permissions

### Likely follow-up questions

- How would you audit LAPS access?
- What would you do about apps that genuinely need elevation?

### Sources

- [Windows LAPS overview](https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview) (Microsoft Learn)

---
