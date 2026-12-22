# Linux and automation

Linux troubleshooting, systemd, logs, permissions, cron, PowerShell and safe automation.

[Back to all topics](README.md)

| # | Level | Question |
|---|---|---|
| 1 | Foundation | [You need to find the errors in a large log from the last hour. How do you do it?](#lin-01) |
| 2 | Foundation | [On a Linux server, how do you find what's using the most CPU and deal with it safely?](#lin-02) |
| 3 | Foundation | [What is the difference between systemctl, journalctl and ps?](#lin-08) |
| 4 | Practitioner | [A Linux server's disk is almost full and an application is failing. How do you find what's using the space and fix it safely?](#lin-03) |
| 5 | Practitioner | [A service on a Linux server won't start after a reboot. How do you troubleshoot?](#lin-04) |
| 6 | Practitioner | [What does idempotent mean in automation, and why does it matter?](#lin-05) |
| 7 | Practitioner | [An application fails to start because 'the address is already in use'. How do you find and fix the conflict?](#lin-06) |
| 8 | Practitioner | [A cron job works manually but fails when scheduled. What do you check?](#lin-09) |
| 9 | Senior | [A recurring issue keeps coming back. How would you design an automated fix that's safe to run across the whole estate?](#lin-07) |
| 10 | Senior | [What makes a PowerShell or infrastructure automation script safe for production?](#lin-10) |

<a id="lin-01"></a>
## You need to find the errors in a large log from the last hour. How do you do it?

**Level:** Foundation  
**What they're testing:** Practical command-line skills.

### Key points the interviewer listens for

- journalctl --since '1 hour ago' -p err for systemd services
- -u to narrow to one service
- grep -i error on plain log files
- Pipe to tail or less
- grep -c to count
- tail -f to watch live

### Model answer

> If it's a systemd service, journalctl does it directly: journalctl --since '1 hour ago' -p err shows only errors from the last hour, and -u narrows it to one service.
>
> For a plain log file, I'd use grep -i error to pull out error lines, piped into tail or less so I can read the most recent ones, and grep -c to count them. If the lines have timestamps, I narrow to the last hour's timestamps.
>
> To watch it live while reproducing the problem, I'd use tail -f on the file. And if I need a specific field, like an error code, awk or cut can pull it out so I can see which error is most common.

### Explain it like I'm 10

Imagine a diary with thousands of pages. Instead of reading every page, you ask a robot: 'show me only the pages from the last hour with the word ERROR'. That's what these commands do.

### In practice

journalctl supports filtering by time (--since), priority (-p) and unit (-u). grep searches files for patterns, with -i for case-insensitive and -c to count matches.

### Common mistakes

- Opening a huge log in a text editor
- Forgetting case-insensitive search

### Likely follow-up questions

- How would you follow a log in real time?
- How would you search compressed rotated logs?

### Sources

- [journalctl(1) manual page](https://man7.org/linux/man-pages/man1/journalctl.1.html) (man7.org)
- [grep(1) manual page](https://man7.org/linux/man-pages/man1/grep.1.html) (man7.org)

---

<a id="lin-02"></a>
## On a Linux server, how do you find what's using the most CPU and deal with it safely?

**Level:** Foundation  
**What they're testing:** Process management basics and caution.

### Key points the interviewer listens for

- top or htop for a live view
- ps aux --sort=-%cpu piped to head
- Identify the process and the service that owns it
- Find out why before killing
- Stop gracefully first; kill -9 only as a last resort
- Check logs and recent changes

### Model answer

> I'd use top, or htop if it's installed, for a live view, or ps aux --sort=-%cpu piped into head to list the top processes.
>
> Once I know the process, I find out what it is and which service owns it before doing anything. Killing a database or a trading process blindly can cause more damage than the high CPU.
>
> If it needs stopping, I use the service's own stop command or a normal kill, which sends SIGTERM so it can shut down cleanly. kill -9 is a last resort because the process can't clean up. Then I look at why it happened, in the logs and recent changes, like a runaway job or a bad deployment, so it doesn't happen again.

### Explain it like I'm 10

If one kid is hogging the playground, you find out who they are and why before sending them inside. Asking them nicely to stop is better than dragging them off, because they might be in the middle of something important.

### In practice

kill sends SIGTERM by default, which lets a process exit cleanly. SIGKILL (-9) can't be caught or handled by the process.

### Common mistakes

- Jumping straight to kill -9
- Killing a process without knowing what owns it

### Likely follow-up questions

- What's the difference between load average and CPU usage?
- How would you find a memory leak?

### Sources

- [top(1) manual page](https://man7.org/linux/man-pages/man1/top.1.html) (man7.org)
- [ps(1) manual page](https://man7.org/linux/man-pages/man1/ps.1.html) (man7.org)
- [kill(1) manual page](https://man7.org/linux/man-pages/man1/kill.1.html) (man7.org)

---

<a id="lin-08"></a>
## What is the difference between systemctl, journalctl and ps?

**Level:** Foundation  
**What they're testing:** Linux service, log and process fundamentals.

### Key points the interviewer listens for

- systemctl inspects and manages systemd units
- journalctl reads the systemd journal
- ps displays running processes
- Read service status and logs before restarting

### Model answer

> systemctl inspects and manages services, journalctl reads their logs and ps displays running processes. For a service problem I would start with systemctl status service-name, read output with journalctl -u service-name and inspect processes with ps if needed. I would check the actual error before restarting anything.

### Explain it like I'm 10

One tool checks whether the shop is open, one reads the incident diary and one shows who is working inside.

### In practice

These tools answer different questions: service state, logs and process state.

### Common mistakes

- Using kill before checking service ownership
- Restarting a service without reading its failure reason

### Likely follow-up questions

- How do you follow a service log live?
- What is the difference between enable and start?

### Sources

- [systemctl(1) manual page](https://man7.org/linux/man-pages/man1/systemctl.1.html) (man7.org)
- [journalctl(1) manual page](https://man7.org/linux/man-pages/man1/journalctl.1.html) (man7.org)
- [ps(1) manual page](https://man7.org/linux/man-pages/man1/ps.1.html) (man7.org)

---

<a id="lin-03"></a>
## A Linux server's disk is almost full and an application is failing. How do you find what's using the space and fix it safely?

**Level:** Practitioner  
**What they're testing:** Linux fundamentals, safe handling of logs and open files.

### Key points the interviewer listens for

- df -h for the full filesystem, df -i for inodes
- du -h --max-depth=1 | sort -h to find big folders
- Confirm with systemctl status and journalctl -u
- Vacuum the journal, clean package cache, move old backups
- Truncate active logs, don't delete them
- lsof +L1 for deleted but open files, restart the service
- Prevent: logrotate, alerts, resize

### Model answer

> First I confirm it with df -h to see which filesystem is full, and df -i to rule out running out of inodes. Then I find what's using the space with du -h --max-depth=1 piped into sort -h, drilling into the biggest folders. It's usually logs, the journal, container images or old backups.
>
> I check the app with systemctl status and journalctl -u to confirm the disk is the cause.
>
> To free space safely, I vacuum the journal, clear the package cache and move old backups off the server. I don't delete a log file the app is still writing to. I truncate it instead, because a deleted file that's still open keeps using space. lsof +L1 shows if that's happening, and restarting the service releases it.
>
> Then I restart the app, confirm it's healthy, and prevent a repeat with log rotation, a disk alert at around 80%, and resizing the volume if needed.

### Explain it like I'm 10

Your school bag is so full you can't fit your lunch in. You tip it out to see what's biggest, throw away old wrappers, and move last year's books to the shelf at home. But you don't rip pages out of the book you're reading right now, or you'll lose your place.

### In practice

df reports filesystem space, du reports per-directory usage, and lsof +L1 lists open files with a link count below one, which are deleted files still held open by a process. journalctl --vacuum-size trims the systemd journal, and logrotate manages log rotation.

### Common mistakes

- Deleting an active log with rm and expecting space back
- Using df -sh, which isn't a valid df option
- Deleting backups without moving them first

### Likely follow-up questions

- What's an inode?
- How would you extend an LVM volume?

### Sources

- [df(1) manual page](https://man7.org/linux/man-pages/man1/df.1.html) (man7.org)
- [du(1) manual page](https://man7.org/linux/man-pages/man1/du.1.html) (man7.org)
- [lsof(8) manual page](https://man7.org/linux/man-pages/man8/lsof.8.html) (man7.org)
- [journalctl(1) manual page](https://man7.org/linux/man-pages/man1/journalctl.1.html) (man7.org)
- [logrotate(8) manual page](https://man7.org/linux/man-pages/man8/logrotate.8.html) (man7.org)

---

<a id="lin-04"></a>
## A service on a Linux server won't start after a reboot. How do you troubleshoot?

**Level:** Practitioner  
**What they're testing:** systemd and log reading.

### Key points the interviewer listens for

- systemctl status for the state and recent log lines
- journalctl -u <service> -b for this boot
- systemctl is-enabled
- Config errors, permissions, dependencies
- Port already in use: ss -tulpn
- Disk space
- Ask what changed

### Model answer

> I start with systemctl status for the service, which shows whether it failed and the last few log lines. Then journalctl -u with the service name and -b for the full logs from the current boot.
>
> I check it's actually enabled to start at boot with systemctl is-enabled, because sometimes it simply wasn't.
>
> The logs usually point to the cause: a config error, a permission problem on a file, a dependency that isn't up yet, or the port already being used, which I'd check with ss -tulpn. I'd also check disk space and ask what changed before the reboot, such as an update.
>
> Once fixed, I start it, check it's healthy, and make sure it's enabled so it survives the next reboot.

### Explain it like I'm 10

Your alarm clock didn't ring this morning. First you check whether it's even switched on. Then you check its little screen for an error, whether the battery is flat, or whether someone else's alarm is using the same plug.

### In practice

systemctl status and is-enabled show a unit's state and boot configuration. journalctl -b limits output to the current boot. ss -tulpn lists listening TCP and UDP sockets with their processes.

### Common mistakes

- Restarting repeatedly without reading the logs
- Fixing it but not enabling it at boot

### Likely follow-up questions

- What's the difference between enable and start?
- How would you see why a dependency failed?

### Sources

- [systemctl(1) manual page](https://man7.org/linux/man-pages/man1/systemctl.1.html) (man7.org)
- [journalctl(1) manual page](https://man7.org/linux/man-pages/man1/journalctl.1.html) (man7.org)
- [ss(8) manual page](https://man7.org/linux/man-pages/man8/ss.8.html) (man7.org)

---

<a id="lin-05"></a>
## What does idempotent mean in automation, and why does it matter?

**Level:** Practitioner  
**What they're testing:** Automation mindset.

### Key points the interviewer listens for

- Same end state whether run once or many times
- Check current state before changing
- Safe to rerun after failure or on a schedule
- Simple example: add to group only if not a member
- Configuration management tools are built on it

### Model answer

> An idempotent script gives the same end result whether you run it once or ten times. It checks the current state first and only changes what isn't already right.
>
> For example, a script that adds users to a group first checks whether each user is already a member and skips them if so. A script that creates a folder checks it doesn't already exist.
>
> It matters because automation gets rerun all the time: after a failure halfway through, on a schedule, or by someone who isn't sure it ran. If it's idempotent, rerunning is always safe. It's the same principle configuration management tools like PowerShell DSC and Ansible are built on.

### Explain it like I'm 10

Pressing a lift button once or ten times still calls the lift once. A good script is like that lift button. Pressing a 'pour a glass of water' button ten times is not, because you end up with ten glasses.

### In practice

Microsoft's DSC documentation states that configuration is idempotent: applying the same configuration more than once always results in the same state.

### Common mistakes

- Scripts that append duplicate entries each run
- No logging, so you can't tell what changed

### Likely follow-up questions

- How would you make a script safe to run on a schedule?
- Give an example from your own work.

### Sources

- [about_DesiredStateConfiguration (idempotent configuration)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_desiredstateconfiguration) (Microsoft Learn)

---

<a id="lin-06"></a>
## An application fails to start because 'the address is already in use'. How do you find and fix the conflict?

**Level:** Practitioner  
**What they're testing:** Ports, processes and careful remediation.

### Key points the interviewer listens for

- Another process is listening on that port
- ss -tulpn to find which process
- Decide which one should own the port
- Stop the duplicate or change a port
- Check for a stale instance from a failed restart
- Confirm with ss after the fix

### Model answer

> That error means another process is already listening on the port the app wants.
>
> I'd run ss -tulpn to list listening ports with their process names and IDs, and find which process holds that port. Often it's an old instance of the same app that didn't shut down cleanly after a restart, or a second service configured on the same port by mistake.
>
> Then I decide which one should own the port. If it's a stale instance, I stop it cleanly through its service. If it's a genuine conflict, I change one of the services to a different port and update anything that connects to it.
>
> Finally I start the app, and confirm with ss that it's listening where expected.

### Explain it like I'm 10

Two people are trying to sit in the same numbered seat at the cinema. You check whose ticket is real. Maybe someone from the earlier film never left. You ask them to leave, or give one person a different seat.

### In practice

ss replaced netstat on most modern Linux distributions. The -t, -u, -l, -p and -n flags show TCP and UDP listening sockets with processes, without resolving names.

### Common mistakes

- Killing whatever holds the port without checking what it is
- Changing a port without updating clients or firewall rules

### Likely follow-up questions

- What's the difference between TCP and UDP?
- How would you check the firewall allows the new port?

### Sources

- [ss(8) manual page](https://man7.org/linux/man-pages/man8/ss.8.html) (man7.org)
- [systemctl(1) manual page](https://man7.org/linux/man-pages/man1/systemctl.1.html) (man7.org)

---

<a id="lin-09"></a>
## A cron job works manually but fails when scheduled. What do you check?

**Level:** Practitioner  
**What they're testing:** Scheduled task environment and operational logging.

### Key points the interviewer listens for

- Cron has a limited environment and PATH may differ
- Use absolute paths and explicit environment variables
- Check permissions and working directory
- Redirect standard output and errors to a log

### Model answer

> I would compare the scheduled context with the interactive shell. Cron often has a limited PATH and different environment variables, so I would use absolute command paths and set the required environment explicitly. I would confirm permissions and working directory, capture stdout and stderr in a log and test with the same account cron uses.

### Explain it like I'm 10

A recipe works in your kitchen because all the ingredients are on the counter. In a different kitchen, the tools and ingredients may not be there.

### In practice

Scheduled jobs need explicit environment, logging, ownership and failure handling.

### Common mistakes

- Assuming cron inherits the user's interactive PATH
- Not capturing stderr

### Likely follow-up questions

- How do you list a user's crontab?
- How would you prevent overlapping runs?

### Sources

- [journalctl(1) manual page](https://man7.org/linux/man-pages/man1/journalctl.1.html) (man7.org)
- [logrotate(8) manual page](https://man7.org/linux/man-pages/man8/logrotate.8.html) (man7.org)

---

<a id="lin-07"></a>
## A recurring issue keeps coming back. How would you design an automated fix that's safe to run across the whole estate?

**Level:** Senior  
**What they're testing:** Engineering judgement in automation: safety, testing, rollout and observability.

### Key points the interviewer listens for

- Confirm the root cause first; automate the fix, not the guess
- Detect then remediate: check state before acting
- Idempotent and safe to rerun
- Logging and clear exit codes
- Test on a lab device, then a pilot group
- Staged rollout with a way to stop
- Monitor results, document, review

### Model answer

> First I make sure I understand the root cause, because automating a guess just spreads the problem faster.
>
> Then I build it as detect and remediate. A detection step checks whether the problem exists, and the fix only runs if it does. The script is idempotent, so running it twice is harmless, and it logs what it found and what it changed, with clear exit codes so the management tool can report success or failure.
>
> I test it on a lab device, then a small pilot group, and check the results before widening. The rollout is staged so I can stop it if something unexpected happens.
>
> Afterwards I monitor how often the detection still fires. If the fix keeps running, the root cause hasn't really been solved, and I document it and keep working on the permanent fix.

### Explain it like I'm 10

If the classroom door keeps sticking, you don't send a robot to kick every door in the school. You teach the robot to check each door first, only push the stuck ones gently, write down which ones it fixed, and you try it on one corridor before the whole building.

### In practice

Detect-then-remediate scripts are common in endpoint management tools, and idempotence is a core principle of configuration management platforms such as PowerShell DSC.

### Common mistakes

- Pushing an untested script to every device at once
- No logging, so failures are invisible
- Treating the automation as the permanent fix

### Likely follow-up questions

- How would you roll it back?
- How would you measure whether it worked?

### Sources

- [about_DesiredStateConfiguration (idempotent configuration)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_desiredstateconfiguration) (Microsoft Learn)

---

<a id="lin-10"></a>
## What makes a PowerShell or infrastructure automation script safe for production?

**Level:** Senior  
**What they're testing:** Automation design, least privilege and recoverability.

### Key points the interviewer listens for

- Validate inputs and confirm target tenant/environment
- Use least-privilege Graph or cloud permissions
- Support dry-run/preview and idempotent operations
- Use try/catch, structured logging and clear exit codes
- Protect secrets and state, review changes and plan rollback

### Model answer

> I would validate inputs and target environment, use least-privilege permissions and support a dry-run or preview mode. Automation should be safe to rerun, log actions, handle partial failures and return clear exit codes. Secrets must come from an approved vault or managed identity rather than code. For infrastructure changes I would use source control, peer review and a plan before apply, with state protection and a recovery procedure.

### Explain it like I'm 10

A reliable robot follows an approved checklist, records what it changed and stops safely when something unexpected happens.

### In practice

Automation should reduce manual errors without creating a bigger blast radius.

### Common mistakes

- Committing secrets or state files to Git
- Running unreviewed changes against production

### Likely follow-up questions

- What makes a script idempotent?
- Why is Terraform state sensitive?

### Sources

- [Microsoft Graph PowerShell overview](https://learn.microsoft.com/en-us/powershell/microsoftgraph/overview) (Microsoft Learn)
- [PowerShell try, catch and finally](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally) (Microsoft Learn)
- [AzureRM provider documentation](https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs) (HashiCorp Developer)
- [Azure role-based access control](https://learn.microsoft.com/en-us/azure/role-based-access-control/overview) (Microsoft Learn)

---
