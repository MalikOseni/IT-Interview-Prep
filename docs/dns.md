# DNS and name resolution

DNS fundamentals, Windows DNS Server, Active Directory, Linux, DNS security, Azure hybrid resolution and enterprise incident response.

[Back to all topics](README.md)

| # | Level | Question |
|---|---|---|
| 1 | Foundation | [Explain what DNS does and walk me through a typical lookup when a user opens a website for the first time.](#dns-01) |
| 2 | Foundation | [Which DNS record types should an IT support or infrastructure engineer recognise, and what is each one used for?](#dns-02) |
| 3 | Foundation | [A DNS A record has been changed to a new IP address, but some users still reach the old server. Explain why this can happen and how you would handle it.](#dns-03) |
| 4 | Foundation | [What is reverse DNS, and what is a PTR record used for?](#dns-04) |
| 5 | Foundation | [A user receives NXDOMAIN when opening an internal application. What does NXDOMAIN mean, and how is it different from SERVFAIL or a timeout?](#dns-16) |
| 6 | Foundation | [Does DNS use UDP or TCP port 53? Explain when each transport is used.](#dns-17) |
| 7 | Foundation | [How do DHCP and DNS work together when a workstation joins a network?](#dns-18) |
| 8 | Foundation | [Which Windows commands would you use to investigate a DNS problem on a workstation, and what does each one tell you?](#dns-19) |
| 9 | Foundation | [What is the difference between a recursive DNS query and an iterative DNS query?](#dns-20) |
| 10 | Foundation | [Why can a fully qualified domain name work while a short hostname fails?](#dns-21) |
| 11 | Practitioner | [A domain-joined workstation is configured to use only a public DNS resolver. Users can browse external websites, but domain-controller discovery and some internal applications fail. What would you change and why?](#dns-05) |
| 12 | Practitioner | [A new domain controller is reachable by IP address, but clients cannot discover it for logon or LDAP. How would you troubleshoot missing Active Directory DNS records?](#dns-06) |
| 13 | Practitioner | [Explain the difference between a DNS forwarder and a conditional forwarder. Give an example of when you would use each.](#dns-07) |
| 14 | Practitioner | [Compare primary, secondary, stub and Active Directory-integrated DNS zones. When would you use each?](#dns-08) |
| 15 | Practitioner | [Windows clients are not registering or updating their A and PTR records in an Active Directory DNS zone. What would you investigate?](#dns-09) |
| 16 | Practitioner | [Users can open a file server by its fully qualified domain name, but the short name fileserver fails. What would you check?](#dns-10) |
| 17 | Practitioner | [An old workstation's A record remains in DNS months after the device was retired. What are DNS aging and scavenging, and how would you enable them safely?](#dns-11) |
| 18 | Practitioner | [nslookup returns the new IP address for a server, but ping by hostname still uses an old IP address. What would you check next?](#dns-12) |
| 19 | Practitioner | [How would you use PowerShell to inspect DNS zones and records on a Windows DNS server?](#dns-22) |
| 20 | Practitioner | [A secondary DNS server is not receiving updates from its primary zone. How do you troubleshoot zone transfers?](#dns-23) |
| 21 | Practitioner | [A Windows DNS server is intermittently failing queries. What logs and diagnostics would you collect before changing its configuration?](#dns-24) |
| 22 | Practitioner | [A DNS server is running, but clients report that it does not answer queries sent to one of its IP addresses. What would you inspect?](#dns-25) |
| 23 | Practitioner | [When would you use root hints instead of a DNS forwarder, and how can the two settings work together?](#dns-26) |
| 24 | Practitioner | [Explain the difference between DNS delegation, a conditional forwarder and a stub zone.](#dns-27) |
| 25 | Practitioner | [How can Windows DNS policies and client subnets be used to return different answers to different groups of clients?](#dns-28) |
| 26 | Practitioner | [How would you troubleshoot DNS resolution on an Ubuntu or other systemd-based Linux server?](#dns-29) |
| 27 | Practitioner | [A domain controller has two network adapters and registers an unwanted IP address in DNS. How would you investigate and correct it?](#dns-30) |
| 28 | Practitioner | [A DHCP scope is handing out correct IP addresses, but client A records and PTR records become inconsistent after devices are renamed or reimaged. What would you check?](#dns-31) |
| 29 | Practitioner | [A monitoring tool can resolve a server name to an IP address, but reverse lookup returns no hostname. How do you troubleshoot it?](#dns-32) |
| 30 | Practitioner | [A site uses a different DNS resolver from headquarters, and only that site fails to resolve a new internal application name. What is your investigation path?](#dns-33) |
| 31 | Senior | [Design a resilient DNS service for an organisation with multiple offices and an Active Directory domain. What would you consider?](#dns-13) |
| 32 | Senior | [Several offices report that users cannot log on to the domain or reach internal applications after a DNS change. How would you lead the incident?](#dns-14) |
| 33 | Senior | [An organisation hosts a public website and private internal services under the same domain name. Explain split-horizon DNS and the risks you would manage.](#dns-15) |
| 34 | Senior | [How would you design a DNSSEC deployment for public DNS zones, and what operational risks would you plan for?](#dns-34) |
| 35 | Senior | [Compare DNSSEC and DNS over HTTPS. What security problem does each solve, and what should an enterprise consider before enabling encrypted DNS?](#dns-35) |
| 36 | Senior | [Design hybrid DNS resolution between an on-premises Active Directory environment and Azure private DNS zones.](#dns-36) |
| 37 | Senior | [What security controls would you apply to an enterprise DNS service exposed to internal clients and external networks?](#dns-37) |
| 38 | Senior | [Your SOC detects a workstation making frequent DNS requests with unusually long, encoded-looking subdomains. How would you investigate possible DNS tunnelling?](#dns-38) |
| 39 | Senior | [How would you plan a DNS migration for a critical application with users across several offices and remote VPN users?](#dns-39) |
| 40 | Senior | [How would you design DNS availability for a multi-office organisation, and how would you prove that the design survives a server or site failure?](#dns-40) |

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

<a id="dns-16"></a>
## A user receives NXDOMAIN when opening an internal application. What does NXDOMAIN mean, and how is it different from SERVFAIL or a timeout?

**Level:** Foundation  
**What they're testing:** Reading common DNS failure responses and choosing the next diagnostic step.

### Key points the interviewer listens for

- NXDOMAIN means the queried name does not exist in the DNS response context
- SERVFAIL means the server could not complete the query, often because of an upstream, authoritative or validation problem
- A timeout means no usable response arrived from the DNS server within the wait period
- Query the intended DNS server directly and confirm the exact fully qualified name
- Compare affected and known-good clients before changing records

### Model answer

> NXDOMAIN means the DNS server is saying that the queried name does not exist. I would first confirm the spelling and exact FQDN, then query the organisation's internal DNS server directly with nslookup or Resolve-DnsName. I would check whether the record exists in the expected zone and whether the client is using the correct DNS suffix.
>
> SERVFAIL is different: the server could not complete the lookup. That can point to an upstream resolution problem, a broken delegation, an unavailable authoritative server or DNSSEC validation failure. A timeout means the client did not receive a response in time, so I would check server reachability, the DNS service and firewall paths.
>
> I would avoid creating a record until I know whether the name is genuinely missing or the server is failing to resolve it.

### Explain it like I'm 10

NXDOMAIN is like asking reception for a person who is not in the directory. SERVFAIL is reception saying the directory system is broken. A timeout is reception not answering at all.

### In practice

Use nslookup <name> <DNS-server-IP> or Resolve-DnsName -Name <name> -Server <DNS-server-IP>. Compare the response code and query more than one internal resolver before making a change.

### Common mistakes

- Treating every DNS error as a missing A record
- Restarting a DNS service without checking whether the problem is name, server or network
- Failing to query the DNS server configured on the affected client

### Likely follow-up questions

- What does REFUSED mean?
- How would you distinguish NXDOMAIN from a missing record in the wrong zone?
- What can cause SERVFAIL when DNSSEC validation is enabled?

### Sources

- [DNS Queries and Lookups in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/queries-lookups) (Microsoft Learn)
- [Troubleshooting DNS Servers](https://learn.microsoft.com/en-us/windows-server/networking/dns/troubleshoot/troubleshoot-dns-server) (Microsoft Learn)
- [Resolve-DnsName (DnsClient)](https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname) (Microsoft Learn)

---

<a id="dns-17"></a>
## Does DNS use UDP or TCP port 53? Explain when each transport is used.

**Level:** Foundation  
**What they're testing:** Understanding DNS transport and basic firewall troubleshooting.

### Key points the interviewer listens for

- DNS commonly uses UDP port 53 for ordinary queries
- DNS implementations must also support TCP port 53
- TCP is used for full zone transfers and can be used for larger responses or retry after truncation
- A firewall must not assume DNS is UDP-only
- Test the actual query path instead of relying only on a generic TCP port test

### Model answer

> DNS commonly uses UDP port 53 for normal queries because it has low overhead. DNS also uses TCP port 53. Full zone transfers use TCP, and TCP is also needed for larger DNS responses or when a response is truncated and the client retries over TCP.
>
> For troubleshooting, I would check both UDP and TCP paths between the relevant DNS servers and clients. Test-NetConnection can test TCP connectivity to port 53, but it does not prove that UDP DNS traffic is working. I would also run a real DNS query against the specific server and inspect firewall or packet-capture evidence if needed.

### Explain it like I'm 10

UDP is like sending a quick postcard. TCP is like making a reliable phone call when the message is too large or needs a confirmed conversation.

### In practice

RFC 7766 requires general-purpose DNS implementations to support both UDP and TCP. Zone transfers such as AXFR use TCP. Firewall rules should allow the transports required by the service design.

### Common mistakes

- Saying DNS only uses UDP
- Assuming Test-NetConnection -Port 53 verifies UDP
- Blocking TCP 53 and then wondering why transfers or large DNS replies fail

### Likely follow-up questions

- What does a truncated DNS response look like?
- How can you force a TCP query with dig?
- Why are zone transfers performed over TCP?

### Sources

- [RFC 7766: DNS Transport over TCP - Implementation Requirements](https://www.rfc-editor.org/rfc/rfc7766) (IETF)
- [Troubleshooting DNS Servers](https://learn.microsoft.com/en-us/windows-server/networking/dns/troubleshoot/troubleshoot-dns-server) (Microsoft Learn)
- [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection) (Microsoft Learn)

---

<a id="dns-18"></a>
## How do DHCP and DNS work together when a workstation joins a network?

**Level:** Foundation  
**What they're testing:** Understanding how clients receive DNS server and suffix settings and how dynamic registration can follow.

### Key points the interviewer listens for

- DHCP option 006 supplies DNS server addresses
- DHCP option 015 supplies the DNS domain name when configured
- Clients use the supplied DNS servers for name resolution
- Dynamic DNS registration may update A and PTR records
- Wrong DHCP DNS settings can affect many clients at once

### Model answer

> DHCP gives a workstation its IP configuration and can also provide DNS settings. In a Windows DHCP scope, option 006 supplies DNS server addresses and option 015 supplies the DNS domain name. The client then uses those DNS servers and can append the DNS suffix when resolving short names.
>
> Depending on the configuration, the client or DHCP server can register A and PTR records through dynamic DNS. If many users on one subnet suddenly use the wrong DNS server, I would check the DHCP scope and any option overrides before changing individual workstations.
>
> I would compare ipconfig /all on an affected client with a known-good client and then test resolution against the configured server.

### Explain it like I'm 10

DHCP is the person who gives you your desk, the building directory address and the department name. DNS is the directory you use after that.

### In practice

Review DHCP scope options 006 and 015, lease details and the DNS dynamic update settings. Validate client settings with ipconfig /all and query the DNS server directly.

### Common mistakes

- Changing DNS manually on one PC when DHCP is distributing the wrong server to an entire subnet
- Confusing option 006 with the default gateway option
- Assuming DHCP always registers every record itself

### Likely follow-up questions

- What DHCP option supplies the default gateway?
- How can DHCP register records on behalf of clients?
- What would you check if only PTR records are missing?

### Sources

- [RFC 2131: Dynamic Host Configuration Protocol](https://www.rfc-editor.org/rfc/rfc2131) (IETF)
- [Dynamic DNS Update in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dynamic-update) (Microsoft Learn)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)

---

<a id="dns-19"></a>
## Which Windows commands would you use to investigate a DNS problem on a workstation, and what does each one tell you?

**Level:** Foundation  
**What they're testing:** Selecting useful client-side DNS tools rather than running commands at random.

### Key points the interviewer listens for

- ipconfig /all shows configured DNS servers and DNS suffixes
- Resolve-DnsName performs a DNS lookup and supports record types and a specified server
- nslookup queries DNS servers directly and can target a particular server
- ipconfig /displaydns shows the local DNS client cache
- ipconfig /flushdns clears the local Windows DNS client cache only

### Model answer

> I would start with ipconfig /all to confirm the workstation's IP configuration, DNS server addresses and DNS suffix. Then I would use Resolve-DnsName to query the name, and I can specify a server with -Server to compare resolvers. nslookup is also useful for direct queries and for checking record types such as SRV or MX.
>
> If the result looks stale, ipconfig /displaydns shows the local DNS client cache. I can clear that cache with ipconfig /flushdns, then repeat the test. I would remember that this only clears the workstation's cache, not the cache on a central DNS server.
>
> The key is to record the result before changing anything, then compare the affected device with a known-good one.

### Explain it like I'm 10

These are different ways to ask the directory a question: check which directory you have, ask a specific directory, and inspect or refresh your own saved notes.

### In practice

Microsoft documents ipconfig and nslookup as Windows networking tools. Resolve-DnsName is the PowerShell equivalent for DNS-only queries and can target a specific DNS server.

### Common mistakes

- Running ipconfig /flushdns before recording the original result
- Assuming nslookup uses every local name-resolution mechanism
- Confusing the client cache with the DNS server cache

### Likely follow-up questions

- How would you query an SRV record?
- How do you query a particular DNS server?
- What is the difference between Clear-DnsClientCache and Clear-DnsServerCache?

### Sources

- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)
- [nslookup command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup) (Microsoft Learn)
- [Resolve-DnsName (DnsClient)](https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname) (Microsoft Learn)

---

<a id="dns-20"></a>
## What is the difference between a recursive DNS query and an iterative DNS query?

**Level:** Foundation  
**What they're testing:** Understanding what the client asks its resolver to do and how resolvers follow referrals.

### Key points the interviewer listens for

- A recursive query asks the resolver to return a final answer or an error
- An iterative query allows a DNS server to return the best referral or answer it has
- A stub client typically sends a recursive query to its configured resolver
- The resolver may use iterative queries to root, TLD and authoritative servers
- Caching can let the resolver answer without contacting the hierarchy

### Model answer

> A recursive query asks the DNS server to take responsibility for finding the final answer or returning an error. A normal workstation usually sends this type of query to its configured recursive resolver.
>
> An iterative query allows a server to return the best information it has, often a referral to another DNS server. The recursive resolver can use iterative queries to follow the DNS hierarchy from root servers to TLD and authoritative servers.
>
> I would explain the distinction by separating what the client asks its resolver to do from how the resolver obtains the answer. The resolver may also have the answer cached, so it does not always need to contact other servers.

### Explain it like I'm 10

A recursive question is asking one person to find the full answer for you. An iterative question is asking each desk where to go next until you reach the right person.

### In practice

RFC 1034 describes recursive and iterative query behaviour. Microsoft DNS architecture documentation explains how Windows DNS servers perform recursion and use root hints or forwarders.

### Common mistakes

- Saying a workstation normally contacts root servers directly
- Calling a referral a final answer
- Forgetting that a recursive resolver can answer from cache

### Likely follow-up questions

- What is a referral?
- What is the role of root hints?
- How does caching reduce DNS traffic?

### Sources

- [RFC 1034: Domain Names - Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034) (IETF)
- [DNS Architecture in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-architecture) (Microsoft Learn)
- [DNS Queries and Lookups in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/queries-lookups) (Microsoft Learn)

---

<a id="dns-21"></a>
## Why can a fully qualified domain name work while a short hostname fails?

**Level:** Foundation  
**What they're testing:** Understanding short-name expansion and DNS suffix configuration.

### Key points the interviewer listens for

- A short single-label name is not the same query as an FQDN
- Windows can append the primary DNS suffix or connection-specific suffix
- A DNS suffix search list can define multiple suffixes
- ipconfig /all helps inspect the suffix configuration
- Correct the client, DHCP or policy source instead of duplicating records

### Model answer

> A fully qualified domain name contains the complete DNS name, such as fileserver.branch.example. A short name such as fileserver does not tell DNS which domain should be searched.
>
> Windows can append the primary DNS suffix, a connection-specific suffix or entries in a configured DNS suffix search list. If the FQDN works but the short name does not, I would inspect ipconfig /all and check whether Group Policy or DHCP is supplying the intended suffix.
>
> I would test the full name and each expected suffix before creating any new records. That avoids duplicate or ambiguous host records that hide the real client configuration problem.

### Explain it like I'm 10

Asking for 'Alex' is vague if a company has several people called Alex. Adding the department name tells reception which Alex you mean.

### In practice

Short-name resolution depends on client suffix configuration. Windows can use primary and connection-specific DNS suffixes and a configured suffix search list.

### Common mistakes

- Assuming a short name and FQDN are identical
- Adding an unnecessary short-name DNS record before checking suffix settings
- Ignoring VPN-specific DNS suffix behaviour

### Likely follow-up questions

- Where does Windows show the primary DNS suffix?
- How can Group Policy configure a suffix search list?
- What is the risk of a very long suffix search list?

### Sources

- [DNS suffix search order](https://learn.microsoft.com/en-us/windows-hardware/customize/desktop/unattend/microsoft-windows-dns-client-dnssuffixsearchorder) (Microsoft Learn)
- [Troubleshoot DNS Client Name Resolution Issues](https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/troubleshoot-dns-client-resolution-issues) (Microsoft Learn)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)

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

<a id="dns-22"></a>
## How would you use PowerShell to inspect DNS zones and records on a Windows DNS server?

**Level:** Practitioner  
**What they're testing:** Using the DnsServer module to investigate authoritative data safely.

### Key points the interviewer listens for

- Get-DnsServerZone lists configured zones
- Get-DnsServerResourceRecord reads records from a selected zone
- -ComputerName can target a remote DNS server
- Compare the same record on more than one authoritative server where appropriate
- Use read commands before modifying production records

### Model answer

> I would use the DnsServer PowerShell module. Get-DnsServerZone lists the zones hosted by a DNS server. To inspect records, I would run Get-DnsServerResourceRecord -ZoneName 'corp.example' and optionally specify -Name or -RRType to narrow the results.
>
> For a remote DNS server, I can use -ComputerName. I would first identify whether the zone is AD-integrated, file-backed, primary or secondary, then compare the record on the relevant servers. I would keep the initial checks read-only and export or document the existing record before making any change.
>
> For repeatable work, PowerShell is useful because the output can be filtered, compared and captured in a change record.

### Explain it like I'm 10

Instead of walking through every page of the directory, PowerShell lets you ask for a particular section or entry and get the result in a consistent format.

### In practice

Get-DnsServerZone and Get-DnsServerResourceRecord are read operations in the DnsServer module. They support specifying the server with -ComputerName.

### Common mistakes

- Editing records before checking the zone and existing value
- Forgetting that a secondary zone is read-only
- Querying the local DNS server when the client uses a different resolver

### Likely follow-up questions

- How do you list only forward lookup zones?
- How do you retrieve one A record?
- Which cmdlet adds a resource record?

### Sources

- [Get-DnsServerZone](https://learn.microsoft.com/en-us/powershell/module/dnsserver/get-dnsserverzone) (Microsoft Learn)
- [Get-DnsServerResourceRecord](https://learn.microsoft.com/en-us/powershell/module/dnsserver/get-dnsserverresourcerecord) (Microsoft Learn)
- [DnsServer PowerShell Module Reference](https://learn.microsoft.com/en-us/powershell/module/dnsserver/) (Microsoft Learn)

---

<a id="dns-23"></a>
## A secondary DNS server is not receiving updates from its primary zone. How do you troubleshoot zone transfers?

**Level:** Practitioner  
**What they're testing:** Troubleshooting AXFR/IXFR, transfer permissions, notifications and TCP reachability.

### Key points the interviewer listens for

- A secondary zone receives read-only copies through zone transfers
- Full transfers use AXFR and incremental transfers can use IXFR
- Zone transfers use TCP port 53
- The primary must permit the secondary server to transfer the zone
- Check master server address, Name Servers/transfer settings, notifications and event logs

### Model answer

> I would first confirm which server is primary and which is secondary, and verify that the secondary points to the correct master server. A secondary zone is a read-only copy and relies on zone transfers to receive updates. Full transfers use AXFR and incremental transfers can use IXFR. These transfers use TCP port 53.
>
> On the primary, I would check the zone's transfer settings and confirm the secondary is explicitly authorised. I would check the Name Servers tab, the transfer allow-list, notifications and firewall rules. On both servers I would review DNS Server events for transfer failures.
>
> I would not enable unrestricted zone transfers to solve the issue. I would allow only the intended secondary servers and then verify the serial number and records on the secondary.

### Explain it like I'm 10

The primary directory is the master copy. The secondary office gets an authorised copy. If the photocopier cannot connect or is not on the approved list, it never receives updates.

### In practice

Windows DNS supports secondary zones and zone transfer controls. RFC 7766 explains TCP support requirements; Microsoft troubleshooting guidance lists transfer permissions, server lists, logs and network access as checks.

### Common mistakes

- Opening zone transfers to any server
- Testing only UDP 53 and forgetting TCP 53
- Assuming a secondary zone should accept manual record edits

### Likely follow-up questions

- What is the difference between AXFR and IXFR?
- What does the SOA serial number help you determine?
- Why should zone transfers be restricted?

### Sources

- [Add-DnsServerSecondaryZone](https://learn.microsoft.com/en-us/powershell/module/dnsserver/add-dnsserversecondaryzone) (Microsoft Learn)
- [Troubleshooting DNS Servers](https://learn.microsoft.com/en-us/windows-server/networking/dns/troubleshoot/troubleshoot-dns-server) (Microsoft Learn)
- [RFC 7766: DNS Transport over TCP - Implementation Requirements](https://www.rfc-editor.org/rfc/rfc7766) (IETF)

---

<a id="dns-24"></a>
## A Windows DNS server is intermittently failing queries. What logs and diagnostics would you collect before changing its configuration?

**Level:** Practitioner  
**What they're testing:** Structured server-side DNS troubleshooting and safe use of debug logging.

### Key points the interviewer listens for

- Check DNS Server, System and Application event logs
- Record the exact query, client, resolver and time of failure
- Test server responsiveness with nslookup against the DNS server IP
- Check authoritative data, recursion, zone transfers and server interfaces
- Enable packet debug logging only temporarily because it can consume resources

### Model answer

> I would capture the scope and timing first: which clients, which names, which DNS server and whether failures are timeouts, SERVFAIL or REFUSED. I would inspect the DNS Server, System and Application logs in Event Viewer and test a known query with nslookup against the server's IP address.
>
> I would then separate authoritative-data problems from recursion, forwarding, zone-transfer and network issues. If the event logs do not give enough detail, I may enable DNS debug logging temporarily for the specific packet directions and query types I need. I would monitor disk and CPU impact, capture the evidence, then disable verbose logging when the test is complete.
>
> I would avoid restarting the service or changing recursion before I understand the failure pattern.

### Explain it like I'm 10

A doctor checks the symptoms, time and test results before changing the treatment. DNS logs are the patient's history, not a reason to randomly restart the server.

### In practice

Microsoft recommends checking Application, System and DNS Server logs and using targeted nslookup queries. DNS debug logging can be resource intensive and should be temporary.

### Common mistakes

- Turning on verbose debug logging indefinitely
- Capturing logs without timestamps or affected client details
- Treating a server timeout the same as an authoritative NXDOMAIN response

### Likely follow-up questions

- Where is the default DNS debug log located?
- What does REFUSED suggest?
- How do you safely stop collecting debug logs?

### Sources

- [Troubleshooting DNS Servers](https://learn.microsoft.com/en-us/windows-server/networking/dns/troubleshoot/troubleshoot-dns-server) (Microsoft Learn)
- [Enable DNS Logging and Diagnostics in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-logging-and-diagnostics) (Microsoft Learn)
- [DNS troubleshooting guidance](https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/troubleshoot-dns-guidance) (Microsoft Learn)

---

<a id="dns-25"></a>
## A DNS server is running, but clients report that it does not answer queries sent to one of its IP addresses. What would you inspect?

**Level:** Practitioner  
**What they're testing:** Separating service state, listener interfaces, firewall paths and routing.

### Key points the interviewer listens for

- Confirm the DNS Server service is running
- Check the server's configured listening interfaces
- Verify the client is querying the correct server address
- Test UDP and TCP 53 paths and inspect firewall rules
- Check routing, VLAN and network interface configuration

### Model answer

> I would confirm the DNS Server service is running, then check whether it is configured to listen on the IP address the client is querying. A server may have multiple network adapters or addresses, and DNS can be restricted to selected interfaces.
>
> I would verify the client's configured DNS address with ipconfig /all and run a query directly against that address. I would test TCP 53 separately, remembering that Test-NetConnection does not prove UDP is working. I would then check the Windows firewall, network firewall, routing and VLAN configuration between the client and server.
>
> I would compare another client and another server IP to establish whether the fault is listener-specific or network-wide.

### Explain it like I'm 10

The receptionist may be at work but only answering the phone at one of the office numbers. You need to make sure you are calling the number that is actually connected.

### In practice

Microsoft's DNS troubleshooting guidance recommends verifying IP configuration, server responsiveness and whether the DNS service is listening on the queried address. DNS requires UDP and TCP transport support.

### Common mistakes

- Assuming a running service listens on every interface
- Checking only TCP 53 and concluding UDP works
- Changing client DNS settings without recording the original values

### Likely follow-up questions

- How would you inspect a server's listening interfaces?
- Which event logs would you inspect?
- How would you isolate a network firewall issue?

### Sources

- [Troubleshooting DNS Servers](https://learn.microsoft.com/en-us/windows-server/networking/dns/troubleshoot/troubleshoot-dns-server) (Microsoft Learn)
- [RFC 7766: DNS Transport over TCP - Implementation Requirements](https://www.rfc-editor.org/rfc/rfc7766) (IETF)
- [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection) (Microsoft Learn)

---

<a id="dns-26"></a>
## When would you use root hints instead of a DNS forwarder, and how can the two settings work together?

**Level:** Practitioner  
**What they're testing:** Understanding the resolver's upstream path and fallback behaviour.

### Key points the interviewer listens for

- Root hints identify DNS root servers for iterative resolution
- A forwarder sends unresolved queries to a designated upstream resolver
- Forwarders centralise policy, filtering or logging at an upstream resolver
- Windows DNS can be configured to use root hints if forwarders are unavailable
- Validate recursion and the intended fallback path rather than assuming it

### Model answer

> Root hints are the list of root DNS servers that a recursive DNS server can contact to begin iterative resolution. A forwarder is another DNS server that receives unresolved queries and performs resolution on behalf of the local server.
>
> An organisation may use forwarders to centralise internet DNS resolution through a security appliance or approved resolver. Root hints can provide a fallback if the server is configured to use them when forwarders are unavailable. The right design depends on policy, security and availability requirements.
>
> I would inspect the configured forwarders, root hints and fallback setting, then test a public name and a private name separately. I would also confirm that recursion is restricted to authorised internal clients.

### Explain it like I'm 10

Root hints are a map to the top of the DNS hierarchy. A forwarder is a trusted colleague who looks up the answer for you. You can choose which route the office uses when the usual helper is unavailable.

### In practice

Windows DNS supports both forwarders and root hints. The configured fallback behaviour controls whether root hints are used if forwarders cannot be reached.

### Common mistakes

- Assuming a forwarder is authoritative for every domain
- Leaving recursion open to untrusted networks
- Not documenting whether root-hint fallback is enabled

### Likely follow-up questions

- What is recursion?
- How do you inspect forwarders with PowerShell?
- Why might an organisation force all external DNS through a filtering resolver?

### Sources

- [DNS Forwarding and Fallback in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/forwarding) (Microsoft Learn)
- [Configure DNS forwarding in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/configure-dns-forwarding) (Microsoft Learn)
- [Get-DnsServerForwarder (DnsServer)](https://learn.microsoft.com/en-us/powershell/module/dnsserver/get-dnsserverforwarder) (Microsoft Learn)
- [DNS Architecture in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-architecture) (Microsoft Learn)

---

<a id="dns-27"></a>
## Explain the difference between DNS delegation, a conditional forwarder and a stub zone.

**Level:** Practitioner  
**What they're testing:** Choosing the correct mechanism for separate namespaces and administrative ownership.

### Key points the interviewer listens for

- Delegation in a parent zone uses NS records to point to a child zone's authoritative servers
- A conditional forwarder sends queries for a namespace to specified DNS servers
- A stub zone stores records that identify the authoritative servers for another zone
- Delegation is part of the DNS namespace hierarchy
- The choice depends on who owns the child zone and how the resolver should locate it

### Model answer

> Delegation is part of the DNS hierarchy. A parent zone contains NS records that identify the authoritative name servers for a child zone, and glue records may be needed when the name server is inside the delegated child domain.
>
> A conditional forwarder is a local resolver configuration. It tells a DNS server to send queries for a particular namespace to specified DNS servers. A stub zone holds a limited set of records, including SOA and NS information, so the server can discover the authoritative servers for another zone.
>
> I would choose delegation when I am designing the namespace hierarchy, a conditional forwarder when I need to route queries for a known partner or remote namespace, and a stub zone when I want DNS to maintain authoritative-server information for another zone.

### Explain it like I'm 10

Delegation is like officially creating a new department and listing its office. A conditional forwarder is like sending every question about one department to its desk. A stub zone is a small directory card showing where that department's full records are kept.

### In practice

Windows DNS supports stub zones and conditional forwarders. DNS delegation uses NS records in the parent zone. The mechanisms have different ownership and update behaviours.

### Common mistakes

- Calling a conditional forwarder a DNS delegation
- Expecting a stub zone to contain every host record in the remote zone
- Forgetting glue records when a delegated name server is inside the child namespace

### Likely follow-up questions

- When is a glue record required?
- What records are held in a stub zone?
- How do you test a conditional forwarder?

### Sources

- [DNS zones in DNS Server on Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/zone-types) (Microsoft Learn)
- [DNS Forwarding and Fallback in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/forwarding) (Microsoft Learn)
- [Add-DnsServerConditionalForwarderZone (DnsServer)](https://learn.microsoft.com/en-us/powershell/module/dnsserver/add-dnsserverconditionalforwarderzone) (Microsoft Learn)
- [RFC 1034: Domain Names - Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034) (IETF)

---

<a id="dns-28"></a>
## How can Windows DNS policies and client subnets be used to return different answers to different groups of clients?

**Level:** Practitioner  
**What they're testing:** Understanding DNS query resolution policies and location-aware responses.

### Key points the interviewer listens for

- A client subnet object represents a range of client IP addresses
- DNS policies can match client subnet, transport, FQDN or other query conditions
- Zone scopes can hold different versions of records
- Policies can return different responses for internal, branch or external clients
- Test policy matching carefully to avoid unexpected DNS answers

### Model answer

> Windows DNS policies allow a DNS administrator to apply rules to queries. For example, I can define client subnet objects and use a query resolution policy to return a record from a particular zone scope based on where the client is located.
>
> This can support split-brain DNS or location-aware resolution. A branch office might receive the IP of a local service, while another network receives a central service address. I would document the client subnet ranges, zone scopes, policy order and default behaviour. I would test with clients from each intended subnet and also from a subnet that should match no special policy.
>
> I would not make a production policy change without recording the current answers and defining a rollback path.

### Explain it like I'm 10

A company can have different reception desks for different offices. The caller's location determines which office directory they are given.

### In practice

Windows Server DNS policies can use client subnet objects and zone scopes to influence query responses. The DnsServer PowerShell module contains cmdlets for client subnets and query resolution policies.

### Common mistakes

- Assuming DNS policies automatically know a user's physical office
- Creating overlapping client subnet definitions without testing precedence
- Forgetting the default response when no policy matches

### Likely follow-up questions

- What is a zone scope?
- How would you test the policy from two subnets?
- What risks come with split-brain DNS?

### Sources

- [DnsServer PowerShell Module Reference](https://learn.microsoft.com/en-us/powershell/module/dnsserver/) (Microsoft Learn)
- [DNS Architecture in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-architecture) (Microsoft Learn)

---

<a id="dns-29"></a>
## How would you troubleshoot DNS resolution on an Ubuntu or other systemd-based Linux server?

**Level:** Practitioner  
**What they're testing:** Using Linux resolver configuration and query tools to isolate local and upstream DNS issues.

### Key points the interviewer listens for

- resolvectl status shows per-link DNS servers and search domains when systemd-resolved is used
- resolvectl query asks the system resolver to resolve a name
- dig can query a selected DNS server and record type directly
- /etc/resolv.conf may be a symlink or managed file, not always the source of truth
- Compare the system resolver with a direct query to isolate local configuration

### Model answer

> On a systemd-based Linux system, I would start with resolvectl status to see the DNS servers and search domains configured for each interface. I would use resolvectl query to test the system resolver. Then I would use dig, for example dig @10.0.0.53 app.internal.example A, to query a particular DNS server directly.
>
> I would inspect /etc/resolv.conf, but first check whether it is a symlink managed by systemd-resolved or NetworkManager. I would not overwrite it blindly because network tooling may regenerate it. If the direct query works but the system resolver fails, I would focus on the local resolver configuration. If both fail, I would inspect the upstream DNS server and network path.

### Explain it like I'm 10

Your Linux machine may have a local receptionist who forwards questions to the DNS server. Check both the receptionist's settings and the directory they call.

### In practice

systemd-resolved exposes DNS status and queries through resolvectl. The resolver configuration file is described in the resolv.conf manual page. dig can target a chosen DNS server for direct testing.

### Common mistakes

- Editing a managed /etc/resolv.conf file without checking its owner
- Using only ping, which may not show the DNS query path
- Assuming resolvectl is installed on every Linux distribution

### Likely follow-up questions

- What does a nameserver line in resolv.conf mean?
- How do you force dig to use TCP?
- How do you inspect DNS search domains?

### Sources

- [resolvectl manual](https://www.freedesktop.org/software/systemd/man/latest/resolvectl.html) (freedesktop.org)
- [resolv.conf(5) Linux manual page](https://man7.org/linux/man-pages/man5/resolv.conf.5.html) (man7.org)
- [RFC 7766: DNS Transport over TCP - Implementation Requirements](https://www.rfc-editor.org/rfc/rfc7766) (IETF)

---

<a id="dns-30"></a>
## A domain controller has two network adapters and registers an unwanted IP address in DNS. How would you investigate and correct it?

**Level:** Practitioner  
**What they're testing:** Understanding multi-homed domain controller registration and avoiding misleading DNS records.

### Key points the interviewer listens for

- Confirm the unwanted A record and which adapter owns the IP
- Check whether the second adapter is intended for domain client traffic
- Inspect adapter DNS registration settings and DNS server configuration
- Use dcdiag /test:dns and targeted Resolve-DnsName or nslookup queries
- Remove stale incorrect records only after correcting the source of registration

### Model answer

> I would identify the incorrect address and map it to the network adapter that owns it. Then I would confirm whether that adapter should be used by domain clients. A multi-homed domain controller can register addresses from more than one interface, which may cause clients to select an unreachable or inappropriate address.
>
> I would review the adapter's DNS registration setting, the DNS server addresses configured on each interface and the domain controller's intended network design. I would run dcdiag /test:dns and query the A records from the same resolver used by clients. After correcting the registration source, I would remove only the stale incorrect record and verify that it does not reappear.
>
> I would not delete records repeatedly while leaving the underlying adapter registration unchanged.

### Explain it like I'm 10

The directory has two addresses for the same office, but one address points to a staff-only door. Visitors keep being sent to the wrong entrance.

### In practice

Windows domain controllers register DNS records for DC Locator and host access. Troubleshooting should verify the intended network interfaces and then test DNS registration and resolution.

### Common mistakes

- Deleting the incorrect record without fixing registration
- Disabling registration on every adapter without understanding the design
- Assuming the DNS A record is wrong when routing or firewall access may be the real issue

### Likely follow-up questions

- Which command checks domain controller DNS registration?
- How can you inspect a DNS record's IP address?
- What happens if a client tries an unreachable DC address?

### Sources

- [Verify DNS Functionality to Support Directory Replication](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/troubleshoot/verify-dns-functionality-to-support-directory-replication) (Microsoft Learn)
- [dcdiag command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/dcdiag) (Microsoft Learn)
- [Locating Active Directory Domain Controllers in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator) (Microsoft Learn)

---

<a id="dns-31"></a>
## A DHCP scope is handing out correct IP addresses, but client A records and PTR records become inconsistent after devices are renamed or reimaged. What would you check?

**Level:** Practitioner  
**What they're testing:** Troubleshooting DHCP dynamic DNS updates, credentials, record ownership and stale data.

### Key points the interviewer listens for

- Review DHCP DNS update settings for A and PTR records
- Check whether clients or DHCP register records and whether dedicated credentials are configured
- Review secure dynamic update permissions and record ownership
- Check lease reuse, timestamping, aging and scavenging behaviour
- Test a new lease and verify both forward and reverse records

### Model answer

> I would check the DHCP server's DNS update settings first. The organisation may have DHCP registering A and PTR records on behalf of clients, or the clients may register some records themselves. If DHCP uses secure dynamic updates, I would check whether dedicated credentials are configured and whether the records are owned by the account expected to update them.
>
> I would inspect the forward and reverse zones, record timestamps and the aging and scavenging settings. Reimaging or renaming devices can leave stale records if updates are not handled correctly. I would test with a lab lease, verify the A and PTR records, and review DHCP and DNS event logs before changing production permissions.
>
> I would not enable nonsecure dynamic updates as a shortcut.

### Explain it like I'm 10

The school directory has a student record, but after a name change the old card remains and the new card cannot be updated because the wrong person owns it.

### In practice

Windows DHCP can register DNS records on behalf of clients. Secure dynamic update settings, credentials and record ownership influence whether records can be updated. DNS aging and scavenging should be configured deliberately.

### Common mistakes

- Assuming the DHCP lease alone removes old DNS records
- Changing a secure zone to nonsecure updates without security review
- Ignoring record ownership and DHCP update credentials

### Likely follow-up questions

- Why might DHCP use dedicated credentials for DNS updates?
- How do aging and scavenging help?
- How would you prove the new client can update both A and PTR records?

### Sources

- [Dynamic DNS Update in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dynamic-update) (Microsoft Learn)
- [DNS aging and scavenging in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/aging-scavenging) (Microsoft Learn)
- [Configure DNS aging and scavenging in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/configure-aging-scavenging) (Microsoft Learn)

---

<a id="dns-32"></a>
## A monitoring tool can resolve a server name to an IP address, but reverse lookup returns no hostname. How do you troubleshoot it?

**Level:** Practitioner  
**What they're testing:** Understanding reverse lookup zones and distinguishing PTR issues from forward DNS issues.

### Key points the interviewer listens for

- Confirm the forward A or AAAA record is correct
- Check whether the subnet has a reverse lookup zone
- Query the corresponding PTR record directly
- Verify the reverse-zone network ID and reversed octet naming for IPv4
- Confirm who owns reverse DNS if it is managed by a network or ISP team

### Model answer

> I would first verify the forward record because reverse DNS is separate. Then I would check whether the reverse lookup zone exists for the server's subnet and query the expected PTR record directly. For IPv4, the reverse zone uses in-addr.arpa and the octets in the network portion are reversed in the zone name.
>
> If the reverse zone is missing or hosted elsewhere, I would identify who administers that range. In some environments the network or ISP team owns reverse DNS. I would add or correct the PTR only in the correct reverse zone and then test with nslookup or Resolve-DnsName -Type PTR.
>
> I would not change the forward A record if it is already correct.

### Explain it like I'm 10

You can find someone's desk from their name, but the reverse directory that maps desk numbers back to names has not been filled in.

### In practice

PTR records live in reverse lookup zones. Microsoft DNS documentation describes reverse zones and record management; Resolve-DnsName can query PTR records.

### Common mistakes

- Changing a valid A record to fix a missing PTR
- Creating the reverse zone with the wrong network ID
- Assuming reverse DNS is hosted by the same team as forward DNS

### Likely follow-up questions

- What is the IPv4 reverse namespace?
- How does IPv6 reverse DNS differ?
- Who may own reverse DNS for a public IP range?

### Sources

- [Manage DNS resource records using DNS server on Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/manage-resource-records) (Microsoft Learn)
- [DNS Architecture in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-architecture) (Microsoft Learn)
- [Resolve-DnsName (DnsClient)](https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname) (Microsoft Learn)

---

<a id="dns-33"></a>
## A site uses a different DNS resolver from headquarters, and only that site fails to resolve a new internal application name. What is your investigation path?

**Level:** Practitioner  
**What they're testing:** Isolating resolver-specific data, replication, forwarding and site network configuration.

### Key points the interviewer listens for

- Confirm the client DNS server and exact query name at the affected site
- Query the headquarters and branch resolvers directly for the same record
- Check whether the zone is AD-integrated and whether replication has converged
- Review conditional forwarding, delegation or stub-zone configuration if the namespace is remote
- Check site connectivity, firewall paths and DNS Server event logs

### Model answer

> I would query the same FQDN directly against the branch resolver and the headquarters resolver. If headquarters returns the new record but the branch does not, I would focus on the branch resolver's zone data, replication or forwarding configuration.
>
> If the zone is AD-integrated, I would check the relevant AD replication scope and replication health. If the name belongs to another namespace, I would check the conditional forwarder, stub zone or delegation used by the branch. I would also verify the branch subnet and firewall path to the authoritative server.
>
> I would not manually create a second copy of the record on the branch server until I understand why the normal source of data is not reaching it.

### Explain it like I'm 10

Two branch offices use the same company directory, but one copy has not received the latest page. Check how that copy is updated before writing a separate version by hand.

### In practice

Compare direct queries against the resolver at each site. For AD-integrated zones, check AD replication. For separately managed namespaces, verify the intended forwarding or delegation path.

### Common mistakes

- Creating duplicate manual records on one resolver
- Assuming every DNS server hosts every zone
- Failing to compare exact query names and DNS server IPs

### Likely follow-up questions

- What replication scope can an AD-integrated zone use?
- How would you check AD replication health?
- When would a conditional forwarder be better than an AD-integrated zone?

### Sources

- [Active Directory-Integrated DNS Zones](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/active-directory-integrated-dns-zones) (Microsoft Learn)
- [Verify DNS Functionality to Support Directory Replication](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/troubleshoot/verify-dns-functionality-to-support-directory-replication) (Microsoft Learn)
- [DNS Forwarding and Fallback in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/forwarding) (Microsoft Learn)
- [Troubleshooting DNS Servers](https://learn.microsoft.com/en-us/windows-server/networking/dns/troubleshoot/troubleshoot-dns-server) (Microsoft Learn)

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

<a id="dns-34"></a>
## How would you design a DNSSEC deployment for public DNS zones, and what operational risks would you plan for?

**Level:** Senior  
**What they're testing:** DNS integrity architecture, delegation chain of trust, key management and validation failure handling.

### Key points the interviewer listens for

- DNSSEC adds origin authentication, data integrity and authenticated denial of existence, not confidentiality
- Zone signing creates DNSKEY, RRSIG and NSEC/NSEC3 records
- A DS record in the parent establishes the chain of trust to a child zone
- Key rollover, registrar/parent DS updates and monitoring must be planned
- Test validation from multiple DNSSEC-validating resolvers before and after deployment

### Model answer

> I would start by identifying the authoritative DNS platform, registrar and parent-zone responsibilities, because DNSSEC needs a working chain of trust. Signing a zone creates DNSSEC records such as DNSKEY and RRSIG, and authenticated denial-of-existence records such as NSEC or NSEC3. The parent zone must publish the correct DS record to connect the chain of trust.
>
> I would document the key-signing and zone-signing key design, rollover process, provider responsibilities, backup and recovery steps, and monitoring for signature expiry or DS mismatch. I would test validation through more than one validating recursive resolver before and after signing.
>
> DNSSEC provides authenticity and integrity, not encryption. It does not hide DNS queries. A broken chain of trust can cause validating resolvers to return SERVFAIL, so rollback and support procedures are essential.

### Explain it like I'm 10

A sealed letter proves that the message has not been changed and comes from the right sender. It does not hide what is written inside the envelope.

### In practice

Microsoft's DNSSEC documentation covers signing, validation, DNSKEY, DS, RRSIG and authenticated denial-of-existence records. DNSSEC deployment must preserve a valid chain of trust from the parent zone.

### Common mistakes

- Claiming DNSSEC encrypts DNS traffic
- Forgetting the parent DS record and chain of trust
- Changing signing keys without coordinating rollover and parent-side DS data

### Likely follow-up questions

- What is the difference between DNSKEY and DS?
- What is RRSIG used for?
- Why can a bad DS record cause SERVFAIL?

### Sources

- [What is DNSSEC on DNS Server in Windows Server?](https://learn.microsoft.com/en-us/windows-server/networking/dns/dnssec-overview) (Microsoft Learn)
- [Validate and secure DNS responses using DNSSEC on DNS Server in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/validate-dnssec-responses) (Microsoft Learn)
- [Sign DNS Zones with DNSSEC on Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/sign-dnssec-zone) (Microsoft Learn)

---

<a id="dns-35"></a>
## Compare DNSSEC and DNS over HTTPS. What security problem does each solve, and what should an enterprise consider before enabling encrypted DNS?

**Level:** Senior  
**What they're testing:** Separating DNS data validation from transport encryption and understanding version-specific Windows capabilities.

### Key points the interviewer listens for

- DNSSEC validates origin and integrity of DNS data using signatures
- DoH encrypts DNS messages in an HTTPS transport between a client and a DoH server
- DoH does not replace DNSSEC and DNSSEC does not encrypt queries
- Enterprise design must account for visibility, policy enforcement, logging and supported clients/servers
- Windows Server 2025 DNS Server DoH support requires the June 2026 security update KB5094125 or later

### Model answer

> DNSSEC and DNS over HTTPS solve different problems. DNSSEC uses digital signatures to let a validating resolver check that DNS data is authentic and has not been modified. DoH carries DNS messages inside HTTPS, encrypting the connection between the client and the DoH server so the queries are harder to observe or alter in transit.
>
> DoH does not automatically validate the authenticity of the DNS data, and DNSSEC does not conceal the query. In an enterprise, I would consider whether encrypted DNS bypasses corporate resolver controls, filtering and monitoring, and how managed devices are configured. I would pilot the change and document exception handling.
>
> For current Windows Server planning, Microsoft documents DNS Server-side DoH for Windows Server 2025 with the June 2026 security update KB5094125 or later. I would verify the exact OS build and client support before designing around it.

### Explain it like I'm 10

DNSSEC is like a tamper-evident signature on a letter. DoH is like putting the letter inside an encrypted courier bag. One checks the message; the other protects the journey.

### In practice

Microsoft documents DNSSEC validation separately from DoH transport. Current Windows Server 2025 DNS Server DoH guidance lists the 2026-06 Security Update KB5094125 or later as a prerequisite.

### Common mistakes

- Saying DoH makes DNS records trustworthy without DNSSEC
- Assuming DoH support is identical across Windows Server versions and builds
- Enabling encrypted DNS without considering corporate logging and policy requirements

### Likely follow-up questions

- Can DNSSEC and DoH be used together?
- What does a validating resolver do?
- How would you pilot encrypted DNS in a managed estate?

### Sources

- [What is DNSSEC on DNS Server in Windows Server?](https://learn.microsoft.com/en-us/windows-server/networking/dns/dnssec-overview) (Microsoft Learn)
- [Validate and secure DNS responses using DNSSEC on DNS Server in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/validate-dnssec-responses) (Microsoft Learn)
- [DNS Encryption using DNS over HTTPS in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-encryption-dns-over-https) (Microsoft Learn)
- [Enable DNS over HTTPS in DNS Server on Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/enable-dns-over-https-server) (Microsoft Learn)

---

<a id="dns-36"></a>
## Design hybrid DNS resolution between an on-premises Active Directory environment and Azure private DNS zones.

**Level:** Senior  
**What they're testing:** Understanding Azure private-zone links and DNS Private Resolver inbound/outbound flows.

### Key points the interviewer listens for

- Azure Private DNS zones resolve only from linked virtual networks
- An inbound resolver endpoint lets on-premises DNS forward queries into Azure
- An outbound endpoint and forwarding ruleset let Azure workloads resolve on-premises or other namespaces
- On-premises conditional forwarders should target the inbound endpoint for Azure private zones
- Custom DNS settings can change the normal Azure-provided private-zone resolution path

### Model answer

> I would map the namespaces and the direction in which each side needs to resolve names. Azure Private DNS zones are private and are resolved from virtual networks linked to the zone. For on-premises clients to resolve those names, I would deploy an Azure DNS Private Resolver with an inbound endpoint and configure an on-premises conditional forwarder to that endpoint.
>
> For Azure workloads that need to resolve on-premises names, I would use an outbound endpoint with a DNS forwarding ruleset that forwards the relevant suffixes to on-premises DNS servers. I would ensure the networks are connected, the dedicated resolver subnets are correctly delegated and firewall rules permit DNS traffic.
>
> I would test from on-premises, each linked VNet and a VNet that is not linked, so I can confirm private names are not unintentionally exposed.

### Explain it like I'm 10

It is like having a private office directory in Azure. The inbound desk lets headquarters ask for Azure entries; the outbound desk lets Azure offices ask headquarters for its entries.

### In practice

Azure Private DNS zones require virtual network links for name resolution. Azure DNS Private Resolver uses inbound endpoints for queries coming into Azure and outbound endpoints with forwarding rulesets for queries sent to other DNS systems.

### Common mistakes

- Assuming an Azure private zone is automatically visible to every VNet
- Reversing the purpose of inbound and outbound endpoints
- Forgetting that custom DNS configuration can override default Azure name-resolution behaviour

### Likely follow-up questions

- Which endpoint should an on-premises conditional forwarder target?
- What does an outbound forwarding ruleset do?
- How would you resolve Azure Private Endpoint names from on-premises?

### Sources

- [Azure Private DNS Zone Overview](https://learn.microsoft.com/en-us/azure/dns/private-dns-privatednszone/) (Microsoft Learn)
- [Azure DNS Private Resolver Overview](https://learn.microsoft.com/en-us/azure/dns/dns-private-resolver-overview/) (Microsoft Learn)
- [DNS security and private name resolution](https://learn.microsoft.com/en-us/azure/networking/design-guide/dns-security) (Microsoft Learn)

---

<a id="dns-37"></a>
## What security controls would you apply to an enterprise DNS service exposed to internal clients and external networks?

**Level:** Senior  
**What they're testing:** Protecting recursion, zone data, transfers, administration and the resolver's availability.

### Key points the interviewer listens for

- Restrict recursion to trusted internal clients and avoid an open recursive resolver on the internet
- Allow zone transfers only to approved secondary servers
- Use secure dynamic updates for AD-integrated zones and least-privilege administration
- Monitor DNS Server events, query patterns, changes and service availability
- Separate public authoritative DNS from internal resolver responsibilities where appropriate

### Model answer

> I would define the roles of the DNS servers first. Public authoritative servers should not provide unrestricted recursion to the internet. Internal recursive resolvers should accept queries only from trusted networks and should be protected from becoming open resolvers that can be abused for reflection or amplification attacks.
>
> I would restrict zone transfers to approved secondary servers, secure administrative access, use secure dynamic updates for AD-integrated zones and apply least privilege. I would monitor configuration changes, query volume, failed lookups, transfer errors and service health. I would also keep public authoritative DNS separate from internal resolver functions where the architecture allows it.
>
> Finally, I would test the controls from both permitted and untrusted networks and document the expected behaviour.

### Explain it like I'm 10

A company directory should be available to employees, but strangers should not be able to ask it to look up unlimited addresses or copy the whole book.

### In practice

Microsoft DNS guidance covers recursion, zone transfer permissions, secure dynamic updates and event logging. Secure configuration should be validated from trusted and untrusted network locations.

### Common mistakes

- Leaving recursion enabled for arbitrary internet clients
- Allowing zone transfers to any host
- Using broad DNS administration permissions or nonsecure updates without a documented reason

### Likely follow-up questions

- What is DNS amplification?
- How would you test whether recursion is exposed?
- How do you restrict a Windows zone transfer?

### Sources

- [Troubleshooting DNS Servers](https://learn.microsoft.com/en-us/windows-server/networking/dns/troubleshoot/troubleshoot-dns-server) (Microsoft Learn)
- [Dynamic DNS Update in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dynamic-update) (Microsoft Learn)
- [Active Directory-Integrated DNS Zones](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/active-directory-integrated-dns-zones) (Microsoft Learn)
- [Enable DNS Logging and Diagnostics in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-logging-and-diagnostics) (Microsoft Learn)

---

<a id="dns-38"></a>
## Your SOC detects a workstation making frequent DNS requests with unusually long, encoded-looking subdomains. How would you investigate possible DNS tunnelling?

**Level:** Senior  
**What they're testing:** Recognising DNS abuse indicators and coordinating endpoint, network and resolver investigation.

### Key points the interviewer listens for

- Long or high-entropy subdomain labels and unusual query volume can be indicators, not proof
- Identify the process and user generating the queries
- Correlate DNS logs with endpoint telemetry, destination domains, timing and data volume
- Check whether TXT or other record types are being used unusually
- Contain according to incident procedure and preserve evidence before remediation

### Model answer

> I would treat the pattern as suspicious, not automatically malicious. I would identify the workstation, logged-on user and process generating the queries, then correlate endpoint telemetry with DNS logs and network flow data. I would look at query rate, label length and entropy, unusual record types such as TXT, domain age or reputation, and whether the process normally needs external DNS access.
>
> I would compare the activity with the device's baseline and other devices in the same role. If the evidence supports malicious tunnelling, I would follow the incident process to contain the endpoint and block the destination through approved controls while preserving evidence for investigation.
>
> I would avoid relying on a single indicator because legitimate software can also create high-volume or long DNS queries.

### Explain it like I'm 10

A normal directory request asks for a name. A tunnel can hide chunks of a message inside many unusual directory questions. One strange question is not proof; the pattern and the program asking matter.

### In practice

MITRE ATT&CK documents DNS as an application-layer channel for command and control and provides behavioral detection analytics for long or frequent subdomains, encoded labels and unusual processes.

### Common mistakes

- Treating one long DNS label as proof of compromise
- Blocking all DNS traffic and disrupting business services
- Failing to identify the process and endpoint responsible for the queries

### Likely follow-up questions

- What telemetry would you collect from Sysmon or an EDR?
- Why might TXT records be interesting?
- How would you distinguish normal telemetry from tunnelling?

### Sources

- [Application Layer Protocol: DNS (T1071.004)](https://attack.mitre.org/techniques/T1071/004/) (MITRE ATT&CK)
- [Behavioral Detection of DNS Tunneling and Application Layer Abuse](https://attack.mitre.org/detectionstrategies/DET0400/) (MITRE ATT&CK)
- [Enable DNS Logging and Diagnostics in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-logging-and-diagnostics) (Microsoft Learn)

---

<a id="dns-39"></a>
## How would you plan a DNS migration for a critical application with users across several offices and remote VPN users?

**Level:** Senior  
**What they're testing:** Change planning, TTL management, client resolver behaviour, validation and rollback.

### Key points the interviewer listens for

- Inventory all records, aliases, dependencies, resolvers and client locations
- Lower TTL sufficiently ahead of the change and account for previously cached values
- Validate new destination from each resolver, office and VPN path
- Use staged change, monitoring and an explicit rollback plan
- Keep old service available during the overlap period where possible

### Model answer

> I would start with an inventory of the current records, aliases, service dependencies, DNS hosting and all resolver paths used by offices and VPN clients. I would identify whether internal and external DNS views differ and whether applications cache names beyond the DNS TTL.
>
> Ahead of the migration, I would lower the TTL and allow the previous higher TTL to expire. I would test the new destination from each resolver and network location, then make the record change through change control. I would keep the old service available during the overlap where possible and monitor application health, DNS query results and user impact.
>
> I would define the rollback trigger and restore the old record if validation fails. After the change, I would verify from known-good and affected clients rather than relying on one workstation.

### Explain it like I'm 10

Changing the address on the signpost is not enough. Some people have old maps in their cars, so you need to give them time to refresh and keep the old route available during the switch.

### In practice

DNS TTL controls cache duration, but applications may have their own caches. A safe migration includes pre-change TTL planning, distributed validation and a rollback window.

### Common mistakes

- Changing records without identifying VPN and split-DNS resolvers
- Assuming all clients stop using the old address exactly when TTL expires
- Closing the old service before validating all locations

### Likely follow-up questions

- How far in advance would you lower the TTL?
- How would you test internal versus external DNS?
- What is your rollback criterion?

### Sources

- [RFC 1035: Domain Names - Implementation and Specification](https://www.rfc-editor.org/rfc/rfc1035) (IETF)
- [DNS Architecture in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-architecture) (Microsoft Learn)
- [Troubleshooting DNS Servers](https://learn.microsoft.com/en-us/windows-server/networking/dns/troubleshoot/troubleshoot-dns-server) (Microsoft Learn)

---

<a id="dns-40"></a>
## How would you design DNS availability for a multi-office organisation, and how would you prove that the design survives a server or site failure?

**Level:** Senior  
**What they're testing:** Availability planning, resolver placement, failover validation, monitoring and recovery.

### Key points the interviewer listens for

- Provide multiple internal resolvers and avoid a single point of failure
- Place DNS resolution close to critical offices or use resilient network paths
- Ensure domain clients use internal DNS that can resolve AD zones
- Align AD Sites and Services subnets and DC locator with actual network locations
- Test loss of a resolver, a site link and a domain controller while monitoring client impact

### Model answer

> I would identify the availability requirements for each office and the services that depend on DNS. I would provide more than one internal DNS resolver and make sure clients can reach an alternate resolver over a genuinely independent path. For Active Directory, the resolvers must host or resolve the AD zones, and AD Sites and Services subnets must reflect the actual network ranges so DC Locator can find appropriate domain controllers.
>
> I would monitor service health, query latency, failure rates, replication and record registration. To prove resilience, I would simulate loss of a DNS server and a site connection during a planned test, then verify that clients can still resolve internal and external names and discover domain controllers. I would document recovery objectives and keep a tested configuration backup.
>
> Two DNS IP addresses in DHCP do not prove resilience unless the alternate is reachable and has the required data.

### Explain it like I'm 10

A school should have more than one office directory and a backup route between buildings. You prove the backup works by testing it when the main route is unavailable.

### In practice

DNS resiliency combines resolver redundancy, AD DNS availability, correct site/subnet configuration, monitoring and failure testing. Replication and forwarding design must match the namespace and recovery requirements.

### Common mistakes

- Counting DNS servers without testing independent paths
- Using public DNS as a domain client's alternate resolver
- Assuming an available DNS server necessarily has the correct AD zone data

### Likely follow-up questions

- How do AD sites influence DC Locator?
- How would you test failover without causing an outage?
- What metrics would you monitor?

### Sources

- [Locating Active Directory Domain Controllers in Windows and Windows Server](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator) (Microsoft Learn)
- [Active Directory-Integrated DNS Zones](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/active-directory-integrated-dns-zones) (Microsoft Learn)
- [DNS Forwarding and Fallback in Windows Server](https://learn.microsoft.com/en-us/windows-server/networking/dns/forwarding) (Microsoft Learn)
- [Verify DNS Functionality to Support Directory Replication](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/troubleshoot/verify-dns-functionality-to-support-directory-replication) (Microsoft Learn)

---
