# DNS Hands-on Labs

These labs move from client-side diagnosis to Windows DNS Server administration, Active Directory, security and hybrid cloud. Work through them in order.

## Lab safety and environment

Use an isolated home lab or approved test environment. Do not change production DNS forwarders, zone transfers, dynamic-update settings, scavenging or DNSSEC settings while practising.

Suggested environment:

- One Windows Server VM with the DNS Server role.
- A second Windows Server VM for secondary-zone and transfer exercises.
- A Windows 11 client VM.
- An Ubuntu VM for Linux resolver exercises.
- An isolated virtual network, for example `10.20.0.0/24`.

Example lab names used below:

| Item | Example |
|---|---|
| Internal test namespace | `lab.test` |
| DNS server 1 | `10.20.0.10` |
| DNS server 2 | `10.20.0.11` |
| Windows client | `10.20.0.100` |
| Test application record | `app.lab.test` |

Replace example addresses with the addresses in your own isolated lab. The `.test` namespace is reserved for testing. Do not use a real organisation's domain name.

## Lab 1: Diagnose DNS from a Windows workstation

**Objective:** Identify the DNS servers and suffixes a Windows client is using, test a query against a chosen resolver and inspect the local cache.

**Commands:**

```powershell
ipconfig /all
ipconfig /displaydns
Resolve-DnsName www.microsoft.com -Type A
Resolve-DnsName app.lab.test -Server 10.20.0.10
nslookup app.lab.test 10.20.0.10
```

**Tasks:**

1. Record the client's IPv4 address, gateway, DNS servers, primary DNS suffix and connection-specific suffix.
2. Resolve a public hostname using the system resolver.
3. Query `app.lab.test` directly against your lab DNS server.
4. Compare the output when you query a known-good name and a name that does not exist.
5. Run `ipconfig /flushdns`, repeat the query and explain which cache was cleared.

**Success criteria:** You can explain the DNS server that answered, distinguish a missing name from a timeout, and state what the local cache does.

## Lab 2: Diagnose name resolution on Ubuntu

**Objective:** Understand Linux resolver configuration and distinguish a system-resolver query from a direct DNS-server query.

**Commands:**

```bash
resolvectl status
resolvectl query example.com
dig example.com A
dig @10.20.0.10 app.lab.test A
dig @10.20.0.10 lab.test SOA
cat /etc/resolv.conf
readlink -f /etc/resolv.conf
```

**Tasks:**

1. Identify the DNS server and search domains configured for each interface.
2. Resolve a public name using the system resolver.
3. Query the lab DNS server directly with `dig @server name type`.
4. Check whether `/etc/resolv.conf` is a symlink managed by systemd-resolved or another network service.
5. Compare a system-resolver result with the direct `dig` result.

**Success criteria:** You can explain where Linux obtains resolver settings and why editing a managed `/etc/resolv.conf` file may not be persistent.

## Lab 3: Create a forward lookup zone and common records

**Objective:** Install the DNS Server role, create a test forward lookup zone and add common records.

On the Windows Server VM, use an elevated PowerShell session:

```powershell
Install-WindowsFeature DNS -IncludeManagementTools
Add-DnsServerPrimaryZone -Name "lab.test" -ZoneFile "lab.test.dns" -DynamicUpdate None
Add-DnsServerResourceRecordA -ZoneName "lab.test" -Name "app" -IPv4Address "10.20.0.50"
Get-DnsServerZone
Get-DnsServerResourceRecord -ZoneName "lab.test"
```

Use DNS Manager or the relevant `Add-DnsServerResourceRecord` record-type cmdlets to add a CNAME and MX record as well.

**Tasks:**

1. Create the `lab.test` zone.
2. Add an A record for `app.lab.test`.
3. Add a CNAME alias such as `portal.lab.test` pointing to `app.lab.test`.
4. Add an MX record only after creating the corresponding mail host A record.
5. Query each name and record type from the Windows client.

**Success criteria:** You can explain the difference between a zone and a record, and between an A record, CNAME and MX record.

## Lab 4: Build a reverse lookup zone and test PTR records

**Objective:** Understand reverse DNS and verify a PTR record.

```powershell
Add-DnsServerPrimaryZone -NetworkId "10.20.0.0/24" -ZoneFile "0.20.10.in-addr.arpa.dns"
Add-DnsServerResourceRecordPtr -ZoneName "0.20.10.in-addr.arpa" -Name "50" -PtrDomainName "app.lab.test."
Resolve-DnsName 10.20.0.50 -Type PTR
```

**Tasks:**

1. Create the reverse zone for your lab subnet.
2. Add a PTR record for the test application.
3. Query the PTR by IP address.
4. Remove or change the test PTR and observe the difference between forward and reverse resolution.

**Success criteria:** You can explain why a forward A record does not automatically guarantee that a PTR exists.

## Lab 5: Configure forwarders and conditional forwarding

**Objective:** Route general external queries and a separate namespace through different DNS paths.

**Tasks:**

1. Inspect the current forwarder configuration with `Get-DnsServerForwarder`.
2. Configure a general forwarder only if your isolated lab has an approved upstream resolver.
3. Create a second test DNS namespace on the second DNS VM.
4. Configure a conditional forwarder for that namespace, targeting the second DNS VM.
5. Query a name in each namespace and confirm which resolver answers.
6. Temporarily make the test target unavailable and observe the failure behaviour.

Example inspection:

```powershell
Get-DnsServerForwarder
Get-DnsServerZone
```

A conditional forwarder can be created through DNS Manager or with `Add-DnsServerConditionalForwarderZone`. If you choose an AD-integrated conditional forwarder, select a replication scope deliberately.

**Success criteria:** You can explain the difference between a server-level forwarder and a conditional forwarder, and prove that the correct namespace uses the intended path.

## Lab 6: Build a primary and secondary DNS zone with restricted transfers

**Objective:** Understand how a secondary zone receives read-only zone data and why transfers must be controlled.

**Tasks:**

1. Create a primary zone on DNS server 1.
2. Add at least two records and record the SOA serial.
3. On the primary, allow zone transfers only to the IP address of DNS server 2.
4. Add the matching secondary zone on DNS server 2, pointing to DNS server 1.
5. Confirm that the records appear on the secondary.
6. Add a new record on the primary and verify that the secondary receives the update.
7. Review event logs on both DNS servers if the transfer fails.

Example secondary-zone command on DNS server 2:

```powershell
Add-DnsServerSecondaryZone -Name "lab.test" -ZoneFile "lab.test.dns" -MasterServers 10.20.0.10
```

**Success criteria:** You can explain AXFR and IXFR, why transfers use TCP 53, and why unrestricted zone transfers are unsafe.

## Lab 7: Validate Active Directory DNS and domain-controller discovery

**Objective:** See how AD uses SRV records to help clients find domain controllers.

This lab requires an isolated AD domain and at least one domain controller running DNS.

**Commands from a domain-joined client:**

```powershell
ipconfig /all
nslookup -type=SRV _ldap._tcp.dc._msdcs.ad.lab.test
nltest /dsgetdc:ad.lab.test
```

**Commands on the domain controller:**

```powershell
dcdiag /test:dns /v
dcdiag /test:dns /DnsRecordRegistration /v
Get-DnsServerZone
```

**Tasks:**

1. Confirm the client uses the domain's internal DNS server.
2. Query the LDAP DC Locator SRV record.
3. Run `nltest /dsgetdc` and identify the returned domain controller and site.
4. Run the DNS tests in `dcdiag`.
5. In a disposable lab only, observe the failure when the client is pointed at a resolver that cannot resolve the AD namespace, then restore the internal DNS setting.

**Success criteria:** You can explain why public DNS is not an appropriate preferred or alternate resolver for domain-joined clients and how SRV records support DC Locator.

## Lab 8: Test secure dynamic DNS updates and DHCP registration

**Objective:** Understand how Windows clients and DHCP can register A and PTR records.

**Tasks:**

1. Use an AD-integrated test zone configured for secure dynamic updates.
2. Review DHCP scope options 006 and 015.
3. Configure DHCP DNS update behaviour for your test scope. If DHCP registers records on behalf of clients, use dedicated credentials according to the lab design.
4. Renew a test client lease and run `ipconfig /registerdns`.
5. Verify the A and PTR records, their timestamps and their ownership.
6. Rename or rebuild a disposable client and observe how stale records can arise.

**Success criteria:** You can identify who performs the update, which credentials are used and why record ownership can affect later updates.

## Lab 9: Investigate DNS events, debug logging and DNSSEC

**Objective:** Collect DNS evidence and distinguish DNSSEC validation from transport encryption.

**Diagnostics:**

```powershell
Get-WinEvent -ListLog "*DNS*"
Get-WinEvent -LogName "DNS Server" -MaxEvents 30 | Select-Object TimeCreated, Id, LevelDisplayName, Message
```

If more packet-level detail is required, enable DNS debug logging temporarily in DNS Manager or through the supported PowerShell configuration. Record the time and query you are investigating, capture only what is needed, then disable verbose logging.

**DNSSEC exercises:**

1. Use a DNSSEC-signed test domain and a DNSSEC-aware validating resolver.
2. Query for DNSKEY and RRSIG records.
3. Use `Resolve-DnsName -DnssecOk` where supported by your client and resolver.
4. Explain what happens when validation fails.
5. Explain why DNSSEC does not encrypt DNS traffic and how DoH differs.

**Success criteria:** You can locate relevant DNS logs, use debug logging safely, identify DNSSEC-related records and explain the separate roles of DNSSEC and DoH.

## Lab 10: Azure Private DNS and hybrid resolution capstone

**Objective:** Design name resolution between on-premises DNS and Azure private resources.

This is an optional cloud lab. Azure DNS Private Resolver and related network resources can incur charges. Check current Azure pricing and your subscription budget before deployment. You can complete the design on paper without creating billable resources.

**Tasks:**

1. Create or inspect an Azure Private DNS zone for a test namespace.
2. Link the private zone to a test virtual network.
3. Create a test record and confirm it resolves from a linked VM.
4. Confirm the same private name is not publicly resolvable.
5. Design an inbound DNS Private Resolver endpoint so on-premises DNS can forward Azure private-zone queries into Azure.
6. Design an outbound endpoint and forwarding ruleset for Azure workloads that need to resolve on-premises names.
7. Document network routes, subnet delegation, forwarding rules, firewall requirements and failure behaviour.

**Success criteria:** You can draw the query path in both directions and explain the difference between inbound and outbound resolver endpoints.

## Practical assessment checklist

Before considering the DNS track complete, you should be able to do the following without copying a walkthrough:

- [ ] Explain the DNS query path and common record types.
- [ ] Diagnose a client using the wrong DNS server or suffix.
- [ ] Distinguish NXDOMAIN, SERVFAIL and timeout conditions.
- [ ] Create and query forward and reverse records.
- [ ] Configure and test forwarders and conditional forwarders.
- [ ] Explain primary, secondary, stub and AD-integrated zones.
- [ ] Restrict and troubleshoot zone transfers.
- [ ] Diagnose missing AD SRV records and DC Locator failures.
- [ ] Explain secure dynamic updates, DHCP registration and scavenging.
- [ ] Read DNS Server logs and use debug logging safely.
- [ ] Explain DNSSEC, DoH and DNS tunnelling indicators.
- [ ] Design a private DNS resolution path between on-premises and Azure.

When a lab is complete, write down the symptom, the evidence you collected, the root cause, the fix and how you proved the fix. That becomes your own troubleshooting runbook.
