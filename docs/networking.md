# Networking

IP addressing, DHCP, DNS, routing, VPN, firewalls and Azure hybrid networking.

[Back to all topics](README.md)

| # | Level | Question |
|---|---|---|
| 1 | Foundation | [A laptop says 'No internet' and has a 169.254.x.x address, while the user's phone works fine. What's going on?](#net-01) |
| 2 | Foundation | [Users can reach websites by IP address but not by name. Walk me through it.](#net-02) |
| 3 | Foundation | [Explain how DHCP gives a device its IP address.](#net-03) |
| 4 | Foundation | [What happens when you type a website address into a browser and press Enter?](#net-04) |
| 5 | Foundation | [How do subnet masks and default gateways affect connectivity?](#net-07) |
| 6 | Practitioner | [A user's VPN connects, but they can't reach the file server. How do you troubleshoot?](#net-05) |
| 7 | Practitioner | [One user says 'the network is slow'. How do you narrow it down?](#net-06) |
| 8 | Practitioner | [A user connects to VPN but cannot access internal applications. How do you troubleshoot?](#net-08) |
| 9 | Practitioner | [A new office cannot obtain IP addresses, while existing devices still work. What might be wrong?](#net-09) |
| 10 | Senior | [How would you design private connectivity between on-premises and Azure?](#net-10) |

<a id="net-01"></a>
## A laptop says 'No internet' and has a 169.254.x.x address, while the user's phone works fine. What's going on?

**Level:** Foundation  
**What they're testing:** Basic IP addressing and DHCP diagnosis.

### Key points the interviewer listens for

- 169.254 is a link-local address: DHCP gave no answer
- The device can't reach beyond its own link
- Check cable, Wi-Fi network, port
- ipconfig /release and /renew
- Others affected: DHCP server or scope exhausted
- Only this laptop: driver, port, VLAN

### Model answer

> A 169.254 address means the laptop didn't get an address from DHCP, so Windows assigned itself a link-local one. It can't reach anything beyond its local link.
>
> I'd check the basics first: the cable, the Wi-Fi network it's joined, or the wall port. Then I'd run ipconfig /release and ipconfig /renew.
>
> If it still fails, I check whether other people on the same network have the same problem. If they do, the DHCP server may be down or the scope may have run out of addresses. If it's only this laptop, I look at the network driver, the switch port or VLAN, or try another connection.
>
> Since the phone works, the internet itself is fine, so I'd focus on the laptop and the local network.

### Explain it like I'm 10

When you join a new class, the teacher normally gives you a desk number. If the teacher doesn't answer, you just sit anywhere and write your own number on a sticky note. You're in the room, but nobody knows where to send your post.

### In practice

The 169.254.0.0/16 range is reserved for IPv4 link-local addressing, which a device uses when no address is assigned by DHCP. Knowing the DHCP process (discover, offer, request, acknowledge) helps explain where it broke.

### Common mistakes

- Blaming the internet connection
- Not checking whether others are affected

### Likely follow-up questions

- What are the four DHCP steps?
- How would you check a DHCP scope?

### Sources

- [RFC 3927: Dynamic Configuration of IPv4 Link-Local Addresses](https://www.rfc-editor.org/rfc/rfc3927) (IETF)
- [RFC 2131: Dynamic Host Configuration Protocol](https://www.rfc-editor.org/rfc/rfc2131) (IETF)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)

---

<a id="net-02"></a>
## Users can reach websites by IP address but not by name. Walk me through it.

**Level:** Foundation  
**What they're testing:** DNS troubleshooting.

### Key points the interviewer listens for

- It's a DNS problem
- nslookup to test resolution and see which server answers
- ipconfig /all to see configured DNS servers
- Flush the DNS cache
- Is the DNS server up and reachable
- Check DHCP options, hosts file, VPN, recent changes

### Model answer

> If IP addresses work but names don't, it's DNS.
>
> I'd run nslookup for a website to see whether it resolves and which DNS server answers. ipconfig /all shows which DNS servers the device is using, which tells me whether DHCP is handing out the wrong ones.
>
> I'd flush the DNS cache and test again. If it affects everyone, I check the DNS server itself, whether it's up, reachable and forwarding correctly, and ask what changed recently, like a firewall or DHCP change. If it's one device, it could be a hosts file entry, a VPN, or a manually set DNS server.

### Explain it like I'm 10

DNS is the phone book of the internet. You know your friend's name but not their number. If the phone book is missing, you can still call them if you happen to know the number by heart, which is what typing the IP address is like.

### In practice

The Domain Name System turns names into addresses. nslookup is the standard Windows tool for querying DNS, and ipconfig /all and ipconfig /flushdns show and clear the client's DNS configuration and cache.

### Common mistakes

- Restarting the router without checking which DNS server is configured
- Forgetting the hosts file

### Likely follow-up questions

- What's the difference between an A record and a CNAME?
- What is DNS TTL?

### Sources

- [RFC 1034: Domain Names, Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034) (IETF)
- [nslookup command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup) (Microsoft Learn)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)

---

<a id="net-03"></a>
## Explain how DHCP gives a device its IP address.

**Level:** Foundation  
**What they're testing:** Networking fundamentals explained clearly.

### Key points the interviewer listens for

- Discover: the client broadcasts asking for an address
- Offer: a server offers an address
- Request: the client asks for that address
- Acknowledge: the server confirms, with lease time and options
- Options include gateway and DNS servers
- Leases renew before they expire

### Model answer

> DHCP works in four steps, often called DORA. The device broadcasts a Discover message asking for an address. A DHCP server replies with an Offer. The device sends a Request for that offered address, and the server confirms with an Acknowledge.
>
> Along with the address, the server sends options such as the default gateway, DNS servers and the lease length. The device renews the lease before it runs out.
>
> In troubleshooting, knowing these steps tells you where it broke. No offer usually means the server is down, the scope is full, or the broadcast isn't reaching the server, for example because a DHCP relay isn't configured on that VLAN.

### Explain it like I'm 10

You walk into a hotel and shout 'I need a room!' (discover). Reception says 'You can have room 12' (offer). You say 'Yes please, room 12' (request). Reception says 'Done, here's your key for three nights, and the restaurant is on floor 2' (acknowledge).

### In practice

DHCP is defined in RFC 2131. Interviewers often follow up by asking what happens when the server doesn't respond, which links to link-local 169.254 addresses.

### Common mistakes

- Forgetting that DHCP also hands out DNS and gateway
- Not mentioning relays across VLANs

### Likely follow-up questions

- What is a DHCP reservation?
- What is a DHCP relay or IP helper?

### Sources

- [RFC 2131: Dynamic Host Configuration Protocol](https://www.rfc-editor.org/rfc/rfc2131) (IETF)

---

<a id="net-04"></a>
## What happens when you type a website address into a browser and press Enter?

**Level:** Foundation  
**What they're testing:** End-to-end fundamentals and the ability to link them to troubleshooting.

### Key points the interviewer listens for

- DNS resolves the name to an IP address
- TCP connection to the server
- TLS handshake for HTTPS, certificate check
- HTTP request and response
- Browser renders the page and loads other resources
- Each step maps to a type of fault

### Model answer

> First the browser needs the IP address, so it checks its cache, then the operating system, then asks a DNS server, which resolves the name.
>
> With the IP address, it opens a TCP connection to the server, usually on port 443. Because it's HTTPS, there's a TLS handshake where the server proves its identity with a certificate and they agree on encryption.
>
> The browser then sends an HTTP request, the server sends back a response with the page, and the browser renders it, fetching images, scripts and stylesheets as it goes.
>
> In support, knowing these steps tells you where to look. A name not resolving is DNS, a certificate warning is TLS, and a 500 error is the server.

### Explain it like I'm 10

You want to visit a friend. You look up their address in the phone book (DNS), walk to their door and knock (TCP), they check it's really you through the peephole and you agree a secret handshake (TLS), you ask 'can I come in?' and they let you in (HTTP), and then you look around their house (the page loading).

### In practice

TCP, TLS 1.3 and HTTP semantics are defined in IETF RFCs 9293, 8446 and 9110. Linking each stage to a symptom is what makes this answer useful in a support interview.

### Common mistakes

- Going so deep you lose the interviewer
- Not tying it back to troubleshooting

### Likely follow-up questions

- What's the difference between HTTP and HTTPS?
- Where would a proxy fit in?

### Sources

- [RFC 1034: Domain Names, Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034) (IETF)
- [RFC 9293: Transmission Control Protocol (TCP)](https://www.rfc-editor.org/rfc/rfc9293) (IETF)
- [RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3](https://www.rfc-editor.org/rfc/rfc8446) (IETF)
- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110) (IETF)

---

<a id="net-07"></a>
## How do subnet masks and default gateways affect connectivity?

**Level:** Foundation  
**What they're testing:** IP addressing and local versus remote traffic.

### Key points the interviewer listens for

- Subnet mask/prefix identifies the local network range
- Local traffic is sent directly on the network
- Remote traffic is sent to the default gateway
- Incorrect mask or gateway causes partial connectivity

### Model answer

> The IP address identifies a device, while the subnet mask tells it which addresses are local. When the destination is local, the device sends traffic directly. When it is outside its subnet, the device sends traffic to the default gateway so a router can forward it. A wrong mask can cause it to misidentify local and remote addresses.

### Explain it like I'm 10

The subnet is like your street. You can walk to nearby houses directly, but you need the main road to reach another town.

### In practice

Use ipconfig or ip addr to inspect configuration, then verify routes and test local and remote destinations.

### Common mistakes

- Saying the gateway is the DNS server
- Assuming an IP address proves end-to-end connectivity

### Likely follow-up questions

- What does a /24 prefix mean?
- What if two devices share an IP address?

### Sources

- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)
- [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection) (Microsoft Learn)
- [RFC 2131: Dynamic Host Configuration Protocol](https://www.rfc-editor.org/rfc/rfc2131) (IETF)

---

<a id="net-05"></a>
## A user's VPN connects, but they can't reach the file server. How do you troubleshoot?

**Level:** Practitioner  
**What they're testing:** Separating name resolution, connectivity and permissions.

### Key points the interviewer listens for

- Three questions: resolve, reach, permitted
- Internal DNS over the VPN
- Test-NetConnection to port 445
- Routes and split tunnelling
- Firewall rules for the VPN range
- Check other VPN users

### Model answer

> I split it into three questions: can they resolve the name, can they reach the server, and do they have permission.
>
> First, name resolution. Internal DNS often isn't pushed properly over the VPN, so I'd check with nslookup. Then reachability, with ping and Test-NetConnection to the server on port 445. If that fails, I look at the VPN routes or split tunnelling, and firewall rules for the VPN address range.
>
> If they can reach it but get access denied, it's permissions, not the network.
>
> I'd also check whether other VPN users have the same problem, which tells me whether it's this user or the VPN configuration.

### Explain it like I'm 10

You've got through the school gate (VPN connected) but can't get into the library. Either you don't know where the library is (name), the corridor to it is blocked (network), or the librarian won't let you in (permission). You check each one in turn.

### In practice

Test-NetConnection shows whether a TCP port on a remote host is reachable, which quickly separates a network block from a permissions problem.

### Common mistakes

- Assuming 'connected' means everything is reachable
- Treating access denied as a network fault

### Likely follow-up questions

- What's split tunnelling and why use it?
- How would you check the routes on the client?

### Sources

- [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection) (Microsoft Learn)
- [nslookup command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup) (Microsoft Learn)

---

<a id="net-06"></a>
## One user says 'the network is slow'. How do you narrow it down?

**Level:** Practitioner  
**What they're testing:** Scoping vague complaints into testable facts.

### Key points the interviewer listens for

- Clarify: which app, since when, all the time or certain times
- One user or many
- Wired versus Wi-Fi, location
- Test the basics: ipconfig, ping gateway, DNS, Test-NetConnection to the app
- Compare with a known good device
- Check for changes and heavy usage

### Model answer

> 'Slow' could mean many things, so I start by asking which app, since when, and whether it's all the time or only at certain times.
>
> Then I scope it. If it's one user, I compare wired versus Wi-Fi and their location, and test from a known good device in the same spot. If many people in one area are affected, I look at the switch, the access point or the internet link.
>
> On the device I check ipconfig for the right network and DNS, ping the gateway for latency and loss, and use Test-NetConnection to the specific app's server and port. That tells me whether it's the local network, DNS, the path to the app, or the app itself.
>
> I'd also ask what changed recently and check for heavy usage, like large uploads or backups running during the day.

### Explain it like I'm 10

If someone says 'my bike is slow', you ask: is it slow uphill, all the time, or only since you fixed the brakes? Then you try another bike on the same road. If that's slow too, it's the road. If not, it's the bike.

### In practice

Most 'slow network' tickets turn out to be one specific app, one location or one change. Showing that you turn a vague complaint into measurable tests is the point of the question.

### Common mistakes

- Running a speed test and stopping there
- Not asking which application is slow

### Likely follow-up questions

- How would you tell Wi-Fi interference from a bandwidth problem?
- What tools would you use for a wider network issue?

### Sources

- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)
- [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection) (Microsoft Learn)

---

<a id="net-08"></a>
## A user connects to VPN but cannot access internal applications. How do you troubleshoot?

**Level:** Practitioner  
**What they're testing:** VPN tunnel, routes, DNS and access policy diagnosis.

### Key points the interviewer listens for

- Inspect assigned IP, DNS servers and route table
- Check split-tunnel routes and internal DNS suffix
- Test hostname resolution and required TCP port separately
- Check firewall and application listener

### Model answer

> I would confirm the VPN is connected and inspect the assigned IP, DNS servers and routes. A connected tunnel does not prove that the correct internal routes or DNS settings are present. I would test an internal hostname and its IP separately, then test the required port with Test-NetConnection. If the IP works but the name does not, I would focus on internal DNS. If neither works, I would check routes, firewall rules and the server listener.

### Explain it like I'm 10

The tunnel may be open, but the road signs or route to the destination can still be wrong.

### In practice

Separate tunnel connectivity, routing, DNS, firewall and application health into different tests.

### Common mistakes

- Treating a connected VPN icon as proof of end-to-end access
- Changing several settings before isolating the failing layer

### Likely follow-up questions

- What is split tunnelling?
- How would you identify a route conflict?

### Sources

- [Test-NetConnection](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection) (Microsoft Learn)
- [ipconfig command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig) (Microsoft Learn)
- [Troubleshoot DNS Client Name Resolution Issues](https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/troubleshoot-dns-client-resolution-issues) (Microsoft Learn)
- [About VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways) (Microsoft Learn)

---

<a id="net-09"></a>
## A new office cannot obtain IP addresses, while existing devices still work. What might be wrong?

**Level:** Practitioner  
**What they're testing:** DHCP scope, relay and address allocation diagnosis.

### Key points the interviewer listens for

- Check scope utilisation and free leases
- Verify DHCP relay/IP helper on routed VLANs
- Check server authorisation and failover state
- Inspect VLAN tagging and helper configuration

### Model answer

> I would compare a new device on the affected VLAN with an existing working device. The scope may be exhausted, a new VLAN may lack a DHCP relay/IP helper, or the lease process may fail only on that subnet. I would inspect scope utilisation, DHCP service and failover state, server authorisation and relay configuration. I would use DHCP logs or a packet capture to check Discover, Offer, Request and Acknowledge messages.

### Explain it like I'm 10

The office already has people with desks, but the receptionist is not assigning desks to new arrivals. Check the desk list and the route from the new floor to reception.

### In practice

DHCP relay is needed when clients and the DHCP server are on different subnets.

### Common mistakes

- Restarting DHCP before checking scope exhaustion or relay
- Creating an overlapping scope

### Likely follow-up questions

- What are the four DHCP exchange messages?
- What does DHCP failover protect against?

### Sources

- [RFC 2131: Dynamic Host Configuration Protocol](https://www.rfc-editor.org/rfc/rfc2131) (IETF)

---

<a id="net-10"></a>
## How would you design private connectivity between on-premises and Azure?

**Level:** Senior  
**What they're testing:** Hybrid cloud networking architecture.

### Key points the interviewer listens for

- Avoid overlapping IP address spaces
- Choose VPN Gateway or ExpressRoute based on requirements
- Define routes, DNS and segmentation
- Use NSGs for scoped network filtering
- Monitor tunnel health and failover

### Model answer

> I would establish requirements for bandwidth, latency, availability, recovery and data sensitivity. I would confirm address spaces do not overlap, then select VPN Gateway or ExpressRoute based on connectivity and performance needs. I would define routes, DNS forwarding and segmentation, apply narrowly scoped NSG rules, monitor tunnel health and test failover.

### Explain it like I'm 10

It is like building a private road between the office and a new campus, with gates and traffic rules at each entrance.

### In practice

A successful tunnel is only one part of the design. Addressing, routes, DNS, security and monitoring must work together.

### Common mistakes

- Ignoring overlapping CIDR ranges
- Using broad NSG allow rules

### Likely follow-up questions

- What is the role of a hub VNet?
- How do NSGs differ from Azure Firewall?

### Sources

- [What is Azure Virtual Network?](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview) (Microsoft Learn)
- [About VPN Gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways) (Microsoft Learn)
- [Network security groups](https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview) (Microsoft Learn)

---
