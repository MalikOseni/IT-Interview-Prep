# DNS and name resolution

DNS records, Windows DNS Server, Active Directory integration, forwarding and incident troubleshooting.

[Back to all topics](README.md)

| # | Level | Question |
|---|---|---|
| 1 | Foundation | [Explain what DNS does and walk me through a typical lookup when a user opens a website for the first time.](#dns-01) |
| 2 | Foundation | [Which DNS record types should an IT support or infrastructure engineer recognise, and what is each one used for?](#dns-02) |
| 3 | Foundation | [A DNS A record has been changed to a new IP address, but some users still reach the old server. Explain why this can happen and how you would handle it.](#dns-03) |
| 4 | Foundation | [What is reverse DNS, and what is a PTR record used for?](#dns-04) |
| 5 | Practitioner | [A domain-joined workstation is configured to use only a public DNS resolver. Users can browse external websites, but domain-controller discovery and some internal applications fail. What would you change and why?](#dns-05) |
| 6 | Practitioner | [A new domain controller is reachable by IP address, but clients cannot discover it for logon or LDAP. How would you troubleshoot missing Active Directory DNS records?](#dns-06) |
| 7 | Practitioner | [Explain the difference between a DNS forwarder and a conditional forwarder. Give an example of when you would use each.](#dns-07) |
| 8 | Practitioner | [Compare primary, secondary, stub and Active Directory-integrated DNS zones. When would you use each?](#dns-08) |
| 9 | Practitioner | [Windows clients are not registering or updating their A and PTR records in an Active Directory DNS zone. What would you investigate?](#dns-09) |
| 10 | Practitioner | [Users can open a file server by its fully qualified domain name, but the short name fileserver fails. What would you check?](#dns-10) |
| 11 | Practitioner | [An old workstation's A record remains in DNS months after the device was retired. What are DNS aging and scavenging, and how would you enable them safely?](#dns-11) |
| 12 | Practitioner | [nslookup returns the new IP address for a server, but ping by hostname still uses an old IP address. What would you check next?](#dns-12) |
| 13 | Senior | [Design a resilient DNS service for an organisation with multiple offices and an Active Directory domain. What would you consider?](#dns-13) |
| 14 | Senior | [Several offices report that users cannot log on to the domain or reach internal applications after a DNS change. How would you lead the incident?](#dns-14) |
| 15 | Senior | [An organisation hosts a public website and private internal services under the same domain name. Explain split-horizon DNS and the risks you would manage.](#dns-15) |

<a id="dns-01"></a>
## Explain what DNS does and walk me through a typical lookup when a user opens a website for the first time.

**Level:** Foundation  
**What they're testing:** Core DNS purpose, the roles of the client resolver and recursive resolver, and the difference between cache hits and a full lookup.

### Key points the interviewer listens for

- DNS maps names to resource records such as IP addresses; it is not limited to websites
- The client sends a query to its configured recursive resolver
- The resolver checks its cache and, if needed, follows referrals through root, TLD and authoritative servers
- The authoritative server supplies the record for the zone
- TTL controls how long a cached answer can be reused

### Model answer

> DNS is the Domain Name System. It lets people use names such as www.example.com instead of remembering IP addresses. It stores different resource records, not just IP addresses.
>
> The computer's DNS client sends a query to the DNS server configured on the network adapter. That server acts as a recursive resolver. It checks its cache first. If it does not have a usable answer, it can query the DNS hierarchy, starting with a root server, then the relevant top-level domain server, and finally the authoritative server for the domain. The authoritative server returns the record, and the resolver sends the answer back to the client.
>
> The resolver caches the answer for its TTL, so later users may get a cached response without repeating the full lookup. In troubleshooting, I check which DNS server the client is using, whether the name resolves, and which server is returning the answer.

### Explain it like I'm 10

DNS is like asking reception for the room number of someone you want to visit. Reception checks its notes first. If the answer is not there, it asks the right departments until it finds the person, then tells you where to go.

### In practice

A client normally sends a recursive query to its configured resolver. The resolver can answer from cache or use iterative queries and referrals to reach authoritative DNS servers. The full root-to-authoritative path is not repeated for every request because caches reduce repeat lookups.

### Common mistakes

- Saying DNS only converts website names into IPv4 addresses
- Assuming every client contacts root servers directly
- Forgetting that caches and TTLs affect what answer a client receives

### Likely follow-up questions

- What is the difference between recursive and iterative queries?
- What does authoritative DNS mean?
- What happens when a DNS record's TTL expires?

### Sources

- [DNS Queries and Lookups in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/queries-lookups) (Microsoft Learn)
- [DNS Architecture in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-architecture) (Microsoft Learn)
- [RFC 1034: Domain Names - Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034) (IETF)

---

<a id="dns-02"></a>
## Which DNS record types should an IT support or infrastructure engineer recognise, and what is each one used for?

**Level:** Foundation  
**What they're testing:** Recognising common DNS resource records and connecting them to real services.

### Key points the interviewer listens for

- A maps a hostname to IPv4 and AAAA maps it to IPv6
- CNAME creates an alias to another canonical name
- MX identifies mail exchangers and includes preference values
- PTR supports reverse lookups; NS identifies authoritative name servers
- SRV advertises a service location and port; TXT stores text such as verification or email-policy data

### Model answer

> The records I use most often are A and AAAA for IPv4 and IPv6 host addresses, and CNAME for an alias that points to another name. MX records tell mail systems which servers receive email for a domain, with preference values to order them.
>
> PTR records support reverse lookup, so an IP address can be associated with a hostname. NS records identify the name servers that are authoritative for a zone. SRV records advertise the host and port for a service, which is especially important for Active Directory domain-controller discovery. TXT records carry text data, commonly used for domain verification and email security policies such as SPF.
>
> When troubleshooting, I start by identifying what the application is trying to locate, then check the record type that represents that information.

### Explain it like I'm 10

Think of a company's directory. An A record is a person's desk location, a CNAME is a nickname that points to the same person, an MX record is the mailroom address, and an SRV record tells you where to find a particular department or service.

### In practice

Windows Server DNS documentation describes common records including A, AAAA, CNAME, MX, PTR, SRV and NS. TXT records are also commonly used for verification and email-policy data. Use DNS Manager or the DnsServer PowerShell module to inspect and manage records.

### Common mistakes

- Confusing MX records with A records
- Calling a CNAME a direct IP address record
- Forgetting that SRV records include service-location information such as port and target host

### Likely follow-up questions

- What is the difference between A and AAAA?
- What does an MX preference value do?
- Why does Active Directory use SRV records?

### Sources

- [DNS Architecture in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-architecture) (Microsoft Learn)
- [Manage DNS resource records using DNS server on Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/manage-resource-records) (Microsoft Learn)

---

<a id="dns-03"></a>
## A DNS A record has been changed to a new IP address, but some users still reach the old server. Explain why this can happen and how you would handle it.

**Level:** Foundation  
**What they're testing:** Understanding TTL, positive caching, negative caching and the limits of client-side cache clearing.

### Key points the interviewer listens for

- Resolvers and clients can cache previous DNS answers
- The record TTL indicates how long a resolver may cache the record
- A client flush clears its local Windows DNS cache, not every upstream resolver
- Check the authoritative answer and query the specific resolver used by affected clients
- Plan record changes around TTL and verify the migration from multiple locations

### Model answer

> The old answer may still be cached. DNS responses include a TTL, which tells resolvers how long they can keep using that record. Even after the authoritative record is changed, a recursive resolver or a workstation may continue to use an answer it cached earlier until the TTL expires.
>
> I would first query the authoritative DNS server and then query the resolver used by an affected client, for example with nslookup and an explicit server address. On the workstation I can inspect the local cache with ipconfig /displaydns and clear it with ipconfig /flushdns. That command only clears the local Windows DNS client cache. It does not clear a central DNS server's cache.
>
> For a planned migration, I would lower the TTL in advance, allow the previous TTL to expire, change the record, and validate from multiple client networks. I would not assume that flushing one workstation fixes every user.

### Explain it like I'm 10

Imagine a printed timetable that says the bus leaves at 10. The office changes the timetable, but people who already have a copy may keep following the old time until their copy expires or they get a new one.

### In practice

DNS resource records carry a TTL in seconds. Windows provides ipconfig /displaydns and ipconfig /flushdns for the local client cache. A DNS server cache is separate and can be inspected or cleared with DNS Server PowerShell cmdlets when an administrator has a reason to do so.

### Common mistakes

- Assuming ipconfig /flushdns clears every DNS server cache
- Changing a record without checking the TTL already cached by clients
- Clearing production DNS caches as the first step instead of identifying where the stale answer is held

### Likely follow-up questions

- How do you query a particular DNS server with nslookup?
- What is negative caching?
- How would you plan a DNS change for a large migration?

### Sources

- [DNS Architecture in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-architecture) (Microsoft Learn)
- [RFC 1035: Domain Names - Implementation and Specification](https://www.rfc-editor.org/rfc/rfc1035) (IETF)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)
- [nslookup command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup) (Microsoft Learn)
- [Clear-DnsServerCache (DnsServer)](https://learn.microsoft.com/en-us/powershell/module/dnsserver/clear-dnsservercache) (Microsoft Learn)

---

<a id="dns-04"></a>
## What is reverse DNS, and what is a PTR record used for?

**Level:** Foundation  
**What they're testing:** Understanding forward and reverse lookup zones and knowing when reverse lookup is useful.

### Key points the interviewer listens for

- Forward lookup resolves a name to an address
- Reverse lookup resolves an address to a name using a PTR record
- IPv4 reverse zones use in-addr.arpa and IPv6 reverse zones use ip6.arpa
- PTR records are useful for diagnostics, logging and some mail or security checks
- A missing PTR does not automatically mean ordinary forward name resolution is broken

### Model answer

> A forward lookup usually starts with a hostname and returns an address, using an A or AAAA record. A reverse lookup starts with an IP address and asks DNS for the associated name. The record used is a PTR record, stored in a reverse lookup zone.
>
> For IPv4, reverse zones use the in-addr.arpa namespace. IPv6 uses ip6.arpa. Reverse records can help with troubleshooting, logging and systems that perform reverse checks, including some mail systems.
>
> I would not treat a missing PTR as proof that forward DNS is broken. I would check whether the application actually depends on reverse lookup and whether the correct reverse zone is hosted and populated.

### Explain it like I'm 10

A forward lookup is finding a person's phone number from their name. A reverse lookup is looking at a phone number and asking whose name is listed against it.

### In practice

Windows Server uses PTR records for reverse DNS lookups. The relevant reverse lookup zone must exist and contain the PTR record for the address. For IPv4, the reverse namespace is in-addr.arpa.

### Common mistakes

- Confusing PTR with A records
- Assuming every application requires reverse DNS
- Creating a PTR in the forward lookup zone instead of the reverse lookup zone

### Likely follow-up questions

- What is the difference between in-addr.arpa and ip6.arpa?
- How would you create or inspect a PTR record in Windows DNS?

### Sources

- [DNS Architecture in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-architecture) (Microsoft Learn)
- [Manage DNS resource records using DNS server on Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/manage-resource-records) (Microsoft Learn)
- [RFC 1035: Domain Names - Implementation and Specification](https://www.rfc-editor.org/rfc/rfc1035) (IETF)

---

<a id="dns-05"></a>
## A domain-joined workstation is configured to use only a public DNS resolver. Users can browse external websites, but domain-controller discovery and some internal applications fail. What would you change and why?

**Level:** Practitioner  
**What they're testing:** Understanding the dependency between Active Directory and internal DNS, including client DNS configuration and forwarding.

### Key points the interviewer listens for

- A public resolver does not host the organisation's private AD DNS records
- Domain clients should use internal DNS servers that host or can resolve AD zones
- Internal DNS servers can forward external queries to approved upstream resolvers
- Check client DNS settings and DHCP scope option 006
- Do not rely on a public resolver as the workstation's alternate DNS server for an AD domain

### Model answer

> I would configure the workstation to use the organisation's internal DNS servers. Active Directory relies on DNS records, including SRV records, to locate domain controllers and services. A public resolver can resolve public websites, but it does not normally have the private records for our AD domain.
>
> I would check ipconfig /all to confirm the DNS servers configured on the workstation and review the DHCP scope's DNS server option, option 006, if the address is assigned dynamically. I would then test the internal domain and the domain-controller locator records with nslookup or Resolve-DnsName.
>
> The internal DNS servers should handle the organisation's internal zones and use approved forwarders or another configured resolution path for external names. I would not put a public resolver in the alternate DNS field on a domain client as a shortcut, because a client can send internal queries to a server that cannot answer them.

### Explain it like I'm 10

A school has its own student directory. The public phone book can help you find a pizza shop, but it cannot tell you which classroom your teacher is in. School computers need the school's directory first, and that directory can ask the public directory about outside places.

### In practice

Active Directory domain controllers publish DNS records used by DC Locator. Domain clients need to query DNS infrastructure that can resolve the AD namespace. Windows Server DNS can forward external or other namespace queries to designated upstream servers.

### Common mistakes

- Setting public DNS as the preferred server on domain-joined workstations
- Assuming internet browsing proves internal DNS is healthy
- Changing client DNS settings without checking DHCP scope options or VPN DNS configuration

### Likely follow-up questions

- Which SRV record helps locate LDAP on a domain controller?
- How do you check the DNS server configured on a workstation?
- What is a conditional forwarder?

### Sources

- [Locating Active Directory Domain Controllers in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator) (Microsoft Learn)
- [Verify DNS Functionality to Support Directory Replication](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/troubleshoot/verify-dns-functionality-to-support-directory-replication) (Microsoft Learn)
- [DNS Forwarding and Fallback in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/forwarding) (Microsoft Learn)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)

---

<a id="dns-06"></a>
## A new domain controller is reachable by IP address, but clients cannot discover it for logon or LDAP. How would you troubleshoot missing Active Directory DNS records?

**Level:** Practitioner  
**What they're testing:** Using SRV records and the correct Windows Server diagnostic tools to troubleshoot domain-controller location.

### Key points the interviewer listens for

- Check client DNS configuration and query the internal AD DNS zone
- Query _ldap._tcp.dc._msdcs.<domain> for SRV records
- Use nltest /dsgetdc:<domain> to test DC Locator
- Run dcdiag /test:dns /DnsRecordRegistration /v on the domain controller
- Check Netlogon and DNS Client services, zone health and dynamic updates before forcing registration

### Model answer

> I would start by checking that the client is using the internal DNS server that hosts the AD zone. Then I would query the LDAP locator record, for example nslookup -type=SRV _ldap._tcp.dc._msdcs.contoso.com, replacing the domain with the real AD DNS name.
>
> On the client, nltest /dsgetdc:contoso.com checks whether DC Locator can find a domain controller. On the domain controller, dcdiag /test:dns /DnsRecordRegistration /v checks registration of important records, including A, CNAME and SRV records.
>
> I would check that Netlogon is running and that the DNS zone accepts the required dynamic updates. If the evidence shows the records need to be registered again, restarting Netlogon can trigger registration of the domain-controller locator records. ipconfig /registerdns can request registration of the host records. I would then query DNS again and repeat the DC Locator test.

### Explain it like I'm 10

A new school building exists and you can walk to it, but the school directory does not list it. People know the building is there, but they cannot find it using the directory. You check the directory entry, then ask the person responsible for publishing building details to register it.

### In practice

Microsoft documents that Netlogon registers DNS records required for locating domain controllers. Use dcdiag /test:dns /DnsRecordRegistration to check records and nltest or a targeted SRV query to validate discovery. Restarting Netlogon and running ipconfig /registerdns are targeted registration actions, not substitutes for finding the underlying zone or update problem.

### Common mistakes

- Manually creating SRV records without checking why automatic registration failed
- Testing only the domain controller's IP address
- Restarting Netlogon before checking DNS client settings, zone health and dynamic-update permissions

### Likely follow-up questions

- What is the purpose of _ldap._tcp.dc._msdcs?
- What is the difference between an A record and an SRV record?
- What would you check if only one AD site is affected?

### Sources

- [Locating Active Directory Domain Controllers in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator) (Microsoft Learn)
- [Verify DNS Functionality to Support Directory Replication](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/troubleshoot/verify-dns-functionality-to-support-directory-replication) (Microsoft Learn)
- [dcdiag command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/dcdiag) (Microsoft Learn)
- [Dynamic DNS Update in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dynamic-update) (Microsoft Learn)
- [nslookup command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup) (Microsoft Learn)

---

<a id="dns-07"></a>
## Explain the difference between a DNS forwarder and a conditional forwarder. Give an example of when you would use each.

**Level:** Practitioner  
**What they're testing:** Choosing a DNS resolution path based on the namespace being queried.

### Key points the interviewer listens for

- A server-level forwarder handles general unresolved queries
- A conditional forwarder handles queries for a specific DNS namespace
- A conditional forwarder is useful for partner, acquisition or separately managed internal domains
- Validate target DNS server reachability from the DNS server that will forward the query
- Understand fallback and recursion settings before changing production forwarding

### Model answer

> A normal, server-level forwarder is used for queries the DNS server cannot answer locally and that are not handled by a more specific resolution path. It is often used to send external lookups to an approved upstream resolver.
>
> A conditional forwarder is specific to a DNS namespace. For example, if our company needs to resolve partner.example, we can configure a conditional forwarder for that namespace that sends those queries to the partner's DNS servers. Other names continue to use the normal forwarding or resolution path.
>
> Before making a change, I would record the current settings, test the target DNS servers from the DNS server that will send the queries, and confirm the intended recursion and fallback behaviour. I would validate with a query for a name in the affected namespace.

### Explain it like I'm 10

A normal forwarder is like sending every question you cannot answer to the main help desk. A conditional forwarder is like sending questions about one named department to that department's own desk.

### In practice

Windows Server supports server-level forwarders and conditional forwarders. The DnsServer module includes Get-DnsServerForwarder and Add-DnsServerConditionalForwarderZone. Microsoft's guidance recommends recording current settings and testing the target forwarders from the DNS server itself before changing production configuration.

### Common mistakes

- Using a general forwarder when only one namespace should go to another DNS service
- Testing connectivity from an admin laptop instead of from the DNS server that will forward queries
- Changing recursion or fallback settings without understanding their effect

### Likely follow-up questions

- How would you verify the current forwarder configuration?
- What is the difference between forwarding and delegation?
- How would you replicate a conditional forwarder across domain controllers?

### Sources

- [DNS Forwarding and Fallback in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/forwarding) (Microsoft Learn)
- [Configure DNS forwarding in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/configure-dns-forwarding) (Microsoft Learn)
- [Get-DnsServerForwarder (DnsServer)](https://learn.microsoft.com/en-us/powershell/module/dnsserver/get-dnsserverforwarder) (Microsoft Learn)
- [Add-DnsServerConditionalForwarderZone (DnsServer)](https://learn.microsoft.com/en-us/powershell/module/dnsserver/add-dnsserverconditionalforwarderzone) (Microsoft Learn)

---

<a id="dns-08"></a>
## Compare primary, secondary, stub and Active Directory-integrated DNS zones. When would you use each?

**Level:** Practitioner  
**What they're testing:** Understanding Windows DNS zone storage, write behaviour, replication and appropriate use cases.

### Key points the interviewer listens for

- A primary zone is the writable source for zone data
- A secondary zone is a read-only copy maintained through zone transfers
- A stub zone contains records needed to identify authoritative DNS servers for a zone
- An AD-integrated zone stores zone data in AD DS and replicates through AD replication
- AD-integrated zones support multi-master updates and secure dynamic updates

### Model answer

> A primary zone is the writable source for the zone. A standard primary stores its data in a file, while an Active Directory-integrated primary stores the zone in AD DS. A secondary zone is a read-only copy of another zone and is updated through zone transfers. A stub zone contains the records needed to identify the authoritative DNS servers for another zone, rather than a full copy of all host records.
>
> In an AD environment, I would normally consider an AD-integrated zone for the internal AD namespace. It can replicate through Active Directory replication, supports multiple writable DNS servers that host the zone, and supports secure dynamic updates. I would use a secondary or stub zone where a separate DNS server needs a read-only copy or authoritative-server information for another namespace.
>
> The right choice depends on who owns the namespace, where updates should be made, the required replication scope and whether secure dynamic updates are needed.

### Explain it like I'm 10

A primary zone is the main editable notebook. A secondary zone is a read-only photocopy. A stub zone is a short index telling you which office keeps the full notebook. An AD-integrated zone stores the notebook in the company directory so the right domain controllers can share it.

### In practice

Windows Server supports primary, secondary and stub zones. AD-integrated zones store DNS data in AD DS and replicate through AD replication rather than relying on a separate standard DNS zone-transfer topology. AD-integrated zones also support secure dynamic updates.

### Common mistakes

- Calling a secondary zone writable
- Assuming every DNS server automatically receives every zone
- Confusing AD replication with conventional AXFR or IXFR zone transfers

### Likely follow-up questions

- What is the benefit of an AD-integrated zone?
- What is a zone transfer?
- What replication scope would you choose for an AD-integrated zone?

### Sources

- [DNS zones in DNS Server on Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/zone-types) (Microsoft Learn)
- [Active Directory-Integrated DNS Zones](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/active-directory-integrated-dns-zones) (Microsoft Learn)

---

<a id="dns-09"></a>
## Windows clients are not registering or updating their A and PTR records in an Active Directory DNS zone. What would you investigate?

**Level:** Practitioner  
**What they're testing:** Troubleshooting dynamic DNS registration, secure update settings and DHCP interactions.

### Key points the interviewer listens for

- Confirm the client has the correct DNS suffix and points to the intended internal DNS server
- Check that the zone is AD-integrated and configured for secure dynamic updates as intended
- Check record ownership and permissions, including DHCP credentials if DHCP registers records on behalf of clients
- Run ipconfig /registerdns and review DNS Client and DHCP event logs
- Verify the record appears on the authoritative server and replicates to other DNS servers

### Model answer

> I would first check the client's IP configuration, DNS suffix and DNS server. If it is querying the wrong server or using the wrong suffix, it may try to register in the wrong place.
>
> Next I would inspect the zone. For secure dynamic updates in Windows Server, the zone must be Active Directory-integrated and configured to allow secure updates. I would check permissions and record ownership, especially if DHCP is registering records on behalf of clients. A DHCP server may need dedicated credentials so it can update records consistently after leases are reused.
>
> On the client, I can run ipconfig /registerdns to request registration, then inspect the DNS Client and DHCP event logs. Finally, I would query the authoritative server and check that the record replicates to the other DNS servers. I would avoid changing the zone to allow unrestricted updates just to make registration work.

### Explain it like I'm 10

A student has a new desk, but the school directory will only accept changes from someone authorised to update it. You check that the student is using the right directory and has permission to update their entry.

### In practice

Windows Server secure dynamic updates are supported only for AD-integrated zones. The DNS update process is defined by RFC 2136. DHCP can register records on behalf of clients, so the DHCP DNS update configuration and credentials can affect record ownership and updates.

### Common mistakes

- Switching a production zone to nonsecure updates as a quick fix
- Forgetting that a DHCP server may register records on behalf of clients
- Assuming ipconfig /registerdns proves the server accepted the update

### Likely follow-up questions

- What is the difference between secure and nonsecure dynamic updates?
- How can DHCP register A and PTR records for clients?
- How would you investigate duplicate or incorrectly owned records?

### Sources

- [Dynamic DNS Update in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dynamic-update) (Microsoft Learn)
- [Active Directory-Integrated DNS Zones](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/active-directory-integrated-dns-zones) (Microsoft Learn)
- [Verify DNS Functionality to Support Directory Replication](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/troubleshoot/verify-dns-functionality-to-support-directory-replication) (Microsoft Learn)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)

---

<a id="dns-10"></a>
## Users can open a file server by its fully qualified domain name, but the short name fileserver fails. What would you check?

**Level:** Practitioner  
**What they're testing:** Understanding single-label names, primary DNS suffixes, connection-specific suffixes and the DNS suffix search list.

### Key points the interviewer listens for

- The FQDN working suggests the host record and basic DNS path may be healthy
- A short name depends on suffix-appending behaviour on the DNS client
- Check ipconfig /all for primary and connection-specific DNS suffixes and the search list
- Check whether a DNS suffix search list is set by policy
- Test using Resolve-DnsName or nslookup with the full name and each expected suffix

### Model answer

> Because the fully qualified name works, I would not immediately recreate the A record. A short name such as fileserver is not the same query as fileserver.company.local. Windows may append a primary DNS suffix, a connection-specific suffix or entries from a DNS suffix search list before sending the DNS query.
>
> I would run ipconfig /all and inspect the primary DNS suffix, connection-specific suffix and DNS suffix search list. I would also check whether a policy has configured a global suffix search list. Then I would test the full name and the expected short-name expansion with Resolve-DnsName or nslookup.
>
> If the suffix is missing or incorrect, I would correct the appropriate network or policy configuration and retest. I would not add duplicate short-name records as a workaround without understanding the intended namespace.

### Explain it like I'm 10

If you ask a receptionist for 'Alex' but there are several Alexes in different departments, the receptionist needs to know which department you mean. A DNS suffix is like adding the department name to make the request specific.

### In practice

Windows DNS clients can append the primary DNS suffix, connection-specific suffixes or a configured search list to unqualified names. Microsoft documents the DNS suffix search behaviour and troubleshooting steps using Resolve-DnsName.

### Common mistakes

- Assuming the short name and FQDN are identical DNS queries
- Changing the A record even though the FQDN resolves correctly
- Ignoring a long or incorrect suffix search list

### Likely follow-up questions

- Where can you inspect a DNS suffix search list?
- How could Group Policy configure the DNS client search list?
- What is the difference between a short name and an FQDN?

### Sources

- [DNS suffix search order](https://learn.microsoft.com/en-us/windows-hardware/customize/desktop/unattend/microsoft-windows-dns-client-dnssuffixsearchorder) (Microsoft Learn)
- [Troubleshoot DNS Client Name Resolution Issues](https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/troubleshoot-dns-client-resolution-issues) (Microsoft Learn)
- [DNS Queries and Lookups in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/queries-lookups) (Microsoft Learn)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)

---

<a id="dns-11"></a>
## An old workstation's A record remains in DNS months after the device was retired. What are DNS aging and scavenging, and how would you enable them safely?

**Level:** Practitioner  
**What they're testing:** Understanding stale dynamic records, timestamps, scavenging prerequisites and the operational risk of deleting valid records.

### Key points the interviewer listens for

- Aging tracks whether eligible dynamic records have been refreshed
- Scavenging removes records that meet the stale-record conditions
- Aging and scavenging are separate settings and are disabled by default
- Static records with a zero timestamp are not eligible in the same way as timestamped dynamic records
- Test intervals and scope, protect critical records, back up zones and monitor before broad rollout

### Model answer

> DNS aging and scavenging work together to identify and remove stale dynamic records. Aging uses record timestamps and the configured no-refresh and refresh intervals to determine when a record can be considered stale. Scavenging is the process that removes eligible stale records.
>
> They are separate settings: aging is enabled on a zone and automatic scavenging is enabled on a DNS server. They are disabled by default. I would first identify which zones and servers should participate, review the timestamps and intervals, and test the design in a lab or limited scope. I would protect important static records and take a backup before enabling it broadly.
>
> I would monitor the results and confirm that active clients continue to refresh their records. I would not simply enable scavenging on every DNS server with aggressive intervals, because a bad configuration can remove records that are still needed.

### Explain it like I'm 10

Imagine a school noticeboard. Aging marks notices that have not been refreshed for a long time. Scavenging is the caretaker who removes notices only after they meet the school's agreed rules. If the rules are wrong, a useful notice could be thrown away.

### In practice

Microsoft states that DNS aging and scavenging are disabled by default and warns that misconfiguration can delete legitimate records. Aging and scavenging also apply to AD-integrated zones; AD replication by itself does not remove stale records.

### Common mistakes

- Enabling scavenging without checking timestamps and intervals
- Assuming AD replication automatically removes stale DNS records
- Applying short intervals without testing whether clients can refresh records

### Likely follow-up questions

- What are the no-refresh and refresh intervals?
- Why might a static record not be scavenged?
- Does AD replication remove stale records automatically?

### Sources

- [DNS aging and scavenging in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/aging-scavenging) (Microsoft Learn)
- [Configure DNS aging and scavenging in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/configure-aging-scavenging) (Microsoft Learn)

---

<a id="dns-12"></a>
## nslookup returns the new IP address for a server, but ping by hostname still uses an old IP address. What would you check next?

**Level:** Practitioner  
**What they're testing:** Knowing that command-line tools can use different name-resolution paths and spotting local overrides.

### Key points the interviewer listens for

- nslookup queries DNS directly and may not reflect every local name-resolution source
- Check the Windows DNS client cache and clear it only if appropriate
- Inspect the hosts file at C:\Windows\System32\drivers\etc\hosts
- Check for local aliases, VPN-specific settings or multiple network adapters
- Compare the result with Resolve-DnsName and another known-good client

### Model answer

> I would compare the result from a direct DNS query with the normal Windows name-resolution path. nslookup sends a DNS query to the configured DNS server, while an application such as ping can also be affected by local name-resolution sources.
>
> I would inspect the local DNS cache with ipconfig /displaydns and clear it with ipconfig /flushdns if the cached entry is stale. If the problem remains, I would check the hosts file at C:\Windows\System32\drivers\etc\hosts for an old static mapping. I would also check VPN settings and other network adapters if the issue is isolated to one workstation.
>
> Then I would compare the same hostname from a known-good client and query the intended DNS server directly. That tells me whether the problem is local to the workstation or present in shared DNS infrastructure.

### Explain it like I'm 10

The receptionist's live directory says the new room number, but someone has an old note stuck to their desk. They keep using the note even though the central directory has been corrected.

### In practice

nslookup is useful for querying DNS servers directly. The Windows DNS client cache can be inspected and cleared with ipconfig. If a direct DNS query returns the new address but normal hostname resolution does not, inspect local overrides such as the hosts file and client-specific configuration.

### Common mistakes

- Assuming nslookup and ping always use identical resolution paths
- Clearing caches repeatedly without checking for a static hosts entry
- Treating a one-device issue as a DNS-server outage before comparing another client

### Likely follow-up questions

- Where is the Windows hosts file?
- What does ipconfig /displaydns show?
- How would you query a specific DNS server?

### Sources

- [nslookup command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup) (Microsoft Learn)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)
- [Troubleshoot DNS Client Name Resolution Issues](https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/troubleshoot-dns-client-resolution-issues) (Microsoft Learn)

---

<a id="dns-13"></a>
## Design a resilient DNS service for an organisation with multiple offices and an Active Directory domain. What would you consider?

**Level:** Senior  
**What they're testing:** DNS architecture, Active Directory site awareness, availability, replication, security and operational governance.

### Key points the interviewer listens for

- Provide more than one reliable internal DNS resolver and avoid single points of failure
- Domain-joined clients should use internal DNS servers that can resolve AD zones
- Use AD-integrated zones and an appropriate replication scope where suitable
- Align AD Sites and Services subnets and DNS/DC locator records with office locations
- Use controlled forwarders and conditional forwarders, monitoring, backups and documented change procedures

### Model answer

> I would start with the business requirements: how many sites there are, which applications depend on DNS, recovery objectives, connectivity between offices and whether any namespaces are separately managed.
>
> For Active Directory, I would deploy DNS on appropriately placed domain controllers or dedicated internal DNS servers and make sure clients use internal DNS resolvers. Each important site should have reliable access to more than one resolver, with the alternate path tested rather than simply configured on paper. I would use AD-integrated zones where they fit the design, choose the correct replication scope, and ensure the AD Sites and Services subnet definitions reflect the real office networks so DC Locator can make sensible site-aware choices.
>
> For external names, I would use approved server-level forwarders. For partner or separately managed internal namespaces, I would use conditional forwarders where appropriate. I would monitor DNS service health, query failures, replication and record registration, maintain backups and document changes. I would also test failure scenarios, including loss of a site's preferred DNS server, before calling the design resilient.

### Explain it like I'm 10

A company with many offices should not rely on one receptionist in one building. Each office needs a reliable way to reach the directory, and the directories must stay in sync. Special questions can be sent to the office that owns the information.

### In practice

AD-integrated DNS zones replicate through AD DS. DC Locator uses DNS SRV and A records to locate domain controllers and can use site-specific records. DNS forwarding design should match namespace ownership and the required fallback path.

### Common mistakes

- Using public DNS servers directly on domain clients
- Ignoring AD Sites and Services subnet definitions
- Treating two DNS server IPs as proof of availability without testing the alternate route
- Enabling scavenging or changing forwarding globally without a controlled change plan

### Likely follow-up questions

- How would you choose an AD-integrated zone replication scope?
- How would you test DNS failover at a branch office?
- What monitoring would you put in place?

### Sources

- [Active Directory-Integrated DNS Zones](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/active-directory-integrated-dns-zones) (Microsoft Learn)
- [Locating Active Directory Domain Controllers in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator) (Microsoft Learn)
- [DNS Forwarding and Fallback in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/forwarding) (Microsoft Learn)
- [DNS aging and scavenging in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/aging-scavenging) (Microsoft Learn)

---

<a id="dns-14"></a>
## Several offices report that users cannot log on to the domain or reach internal applications after a DNS change. How would you lead the incident?

**Level:** Senior  
**What they're testing:** Structured incident response, DNS fault isolation, risk-controlled recovery and clear communication.

### Key points the interviewer listens for

- Establish scope, business impact, timeline and the exact recent change
- Separate IP connectivity, client DNS configuration, server availability and record correctness
- Query more than one internal DNS server and test AD SRV records
- Check DNS service, forwarding, zone health and AD replication where relevant
- Use a safe rollback or known-good configuration, communicate progress and verify recovery from affected sites

### Model answer

> I would first establish the scope: which offices, users and services are affected, when it started, and exactly what DNS change was made. I would assign an incident owner, keep service owners informed and preserve the change details and logs.
>
> I would separate basic IP connectivity from name resolution. From affected clients I would check ipconfig /all, query the configured DNS server and another internal DNS server, and test both an internal application name and the AD locator SRV records. From the server side I would verify the DNS service, listening interfaces, zone availability, forwarding configuration and relevant event logs. If AD-integrated zone data differs between servers, I would investigate AD replication rather than manually editing records on multiple servers.
>
> If the recent change is clearly responsible and rollback is safe, I would restore the last known-good configuration through the change process. I would then validate domain-controller discovery and key applications from each affected office, monitor for recurring failures and document the root cause and prevention actions.

### Explain it like I'm 10

If several classrooms suddenly cannot find the school office after the signposts were changed, first find out which classrooms are affected and what changed. Check the signs and routes, restore the last working signposts if safe, and test that each classroom can find the office again.

### In practice

For AD DNS incidents, dcdiag /test:dns can test DNS configuration and record registration. DC Locator uses SRV and A records. AD-integrated zone data relies on AD replication, so inconsistent records across DNS servers may require replication investigation rather than manual record edits.

### Common mistakes

- Flushing every cache before identifying the failing layer
- Editing multiple DNS servers independently when the zone is AD-integrated
- Rolling back without validating the result at affected sites
- Failing to communicate the impact and recovery status

### Likely follow-up questions

- Which commands would you run first on an affected workstation?
- How would you distinguish DNS from routing or firewall failure?
- How would you verify AD replication health?

### Sources

- [dcdiag command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/dcdiag) (Microsoft Learn)
- [Verify DNS Functionality to Support Directory Replication](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/troubleshoot/verify-dns-functionality-to-support-directory-replication) (Microsoft Learn)
- [Locating Active Directory Domain Controllers in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator) (Microsoft Learn)
- [Active Directory-Integrated DNS Zones](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/active-directory-integrated-dns-zones) (Microsoft Learn)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)
- [nslookup command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup) (Microsoft Learn)

---

<a id="dns-15"></a>
## An organisation hosts a public website and private internal services under the same domain name. Explain split-horizon DNS and the risks you would manage.

**Level:** Senior  
**What they're testing:** Understanding different DNS answers for internal and external clients, namespace ownership and information exposure.

### Key points the interviewer listens for

- Split-horizon DNS provides different DNS answers depending on which DNS view or environment is queried
- Internal zones can return private addresses for internal services
- Public authoritative DNS should publish only records intended for external access
- Keep the internal and external zone data intentionally managed and avoid accidental divergence
- Test resolution from inside and outside the network and document ownership and change control

### Model answer

> Split-horizon DNS, sometimes called split-brain DNS, means internal and external clients can receive different DNS answers for the same domain name. For example, an internal client might receive a private address for intranet.company.com, while an external client receives the public address for the company website.
>
> I would define which records belong in the internal and public views, identify who owns each zone, and make sure private hostnames and addresses are not accidentally published externally. I would also avoid assuming that changes to the internal zone automatically update the public zone, or vice versa.
>
> I would test the same names from an internal client and an external test location, document the intended answers, protect zone transfers and administrative access, and use change control so both views remain consistent with the service design.

### Explain it like I'm 10

A building has a public entrance directory for visitors and a staff directory for people inside. The same room name can point visitors to reception while staff get directions through internal corridors.

### In practice

DNS supports authoritative zones and different resolution paths for different namespaces. A split-horizon design uses separately managed internal and external DNS data or views so clients receive answers appropriate to their location and access requirements. Careful ownership and testing are essential because the data is not automatically identical.

### Common mistakes

- Publishing private server names or addresses in public DNS
- Assuming internal and public zones update each other automatically
- Testing only from the corporate network and missing external resolution problems

### Likely follow-up questions

- How would you test a split-horizon record from outside the organisation?
- What are the risks of maintaining two copies of a zone?
- How would you control changes across internal and public DNS?

### Sources

- [DNS Architecture in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-architecture) (Microsoft Learn)
- [DNS zones in DNS Server on Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/zone-types) (Microsoft Learn)
- [RFC 1034: Domain Names - Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034) (IETF)

---
