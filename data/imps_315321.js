(function () {
  window.MSBTE_DATA = window.MSBTE_DATA || {};
  window.MSBTE_DATA.subjects = window.MSBTE_DATA.subjects || {};
  window.MSBTE_DATA.subjects["315321"] = window.MSBTE_DATA.subjects["315321"] || {};

  window.MSBTE_DATA.subjects["315321"].imps = [
    {
      id: "acn_imp_1",
      unit: "U1",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + Differentiate + W25 (Q5a) + S26 (Q3c)",
      tags: ["Super 25", "Repeated W25 & S26", "Differentiate"],
      question: "Compare IPv4 and IPv6 on the basis of address length, notation, header size, fragmentation, checksum, security, and configuration.",
      answer: [
        "Address Length & Notation: IPv4 uses 32-bit (4-byte) dotted-decimal notation (~4.29 billion addresses, e.g., 192.168.1.1), while IPv6 uses 128-bit (16-byte) colon-hexadecimal notation (~3.4 x 10^38 addresses, e.g., 2001:0db8::1).",
        "Header Size & Checksum: IPv4 has a variable header of 20 to 60 bytes with a header checksum recomputed at every hop; IPv6 uses a fixed 40-byte base header without a base header checksum.",
        "Fragmentation & Security: IPv4 allows fragmentation at both sender and intermediate routers with optional IPSec; IPv6 restricts fragmentation strictly to the sending host (via Path MTU Discovery) and includes native IPSec.",
        "Transmission & Auto-Configuration: IPv4 supports Unicast, Multicast, and Broadcast with manual/DHCP setup; IPv6 replaces Broadcast with Anycast/Multicast and supports Stateless Address Auto-Configuration (SLAAC)."
      ],
      formula: "IPv4 Space = 2^32 (~4.29 billion) | IPv6 Space = 2^128 (~3.4 x 10^38)",
      diagramTip: "Draw a 2-column comparison table covering Address Size, Notation, Header Size, Fragmentation, Checksum, IPSec, and Broadcast/Anycast.",
      topicId: "acn_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=XK7bYDsCdqE",
        label: "Unit 1 Network Layer Lecture",
        match: "exact"
      }
    },
    {
      id: "acn_imp_2",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + Differentiate + W25 (Q5b) + S26 (Q2c)",
      tags: ["Super 25", "Repeated W25 & S26", "Differentiate"],
      question: "Compare RIPv1, RIPv2, and OSPF routing protocols.",
      answer: [
        "Routing Type & Metric: RIPv1 and RIPv2 are Distance Vector protocols using Hop Count (max 15 hops; 16 = unreachable); OSPF is a Link-State protocol using a bandwidth-based Cost metric (1 to 65,535).",
        "Update Mechanism & Addresses: RIPv1 broadcasts full routing tables every 30s (255.255.255.255); RIPv2 multicasts full tables every 30s (224.0.0.9); OSPF sends triggered link-state updates via multicast (224.0.0.5 and 224.0.0.6).",
        "VLSM/CIDR & Authentication: RIPv1 is classful with no VLSM/CIDR or authentication; both RIPv2 and OSPF support VLSM/CIDR subnet masks and MD5 authentication.",
        "Network Hierarchy & Convergence: RIP uses a flat network layout with slow convergence; OSPF uses a two-tier hierarchical Area design (with Area 0 backbone) and delivers fast, loop-free convergence."
      ],
      formula: "RIP Max Hops = 15 (16 = Infinity) | OSPF Cost = 1 to 65,535 (bandwidth-based)",
      diagramTip: "Write a neat 3-column table (RIPv1 | RIPv2 | OSPF) comparing Type, Metric, Update Address, VLSM/CIDR, Authentication, and Convergence.",
      topicId: "acn_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_3",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + Differentiate + W25 (Q5c) + S26 (Q1c)",
      tags: ["Super 25", "Repeated W25 & S26", "Differentiate"],
      question: "Compare TCP and UDP transport layer protocols.",
      answer: [
        "Connection & Reliability: TCP is connection-oriented (uses a 3-way handshake) and provides reliable, ordered byte-stream delivery with ACKs and retransmissions; UDP is connectionless and offers unreliable, best-effort datagram delivery.",
        "Header Size & Overhead: TCP has a variable header size of 20 to 60 bytes with higher processing overhead; UDP has a fixed 8-byte header with minimal overhead and lower latency.",
        "Flow & Congestion Control: TCP implements sliding window flow control (rwnd) and dynamic congestion control (cwnd); UDP provides neither flow control nor congestion control.",
        "Common Applications: TCP is used by HTTP, HTTPS, FTP, SMTP, SSH, and Telnet; UDP is used by DNS, DHCP, VoIP, RTSP, SNMP, and live media streaming."
      ],
      formula: "TCP Header = 20–60 bytes | UDP Header = 8 bytes fixed",
      diagramTip: "Draw a 2-column table contrasting Connection Mode, Reliability, Header Size, Flow/Congestion Control, Speed, and Example Protocols.",
      topicId: "acn_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "Unit 3 Transport Layer & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_4",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + W25 (Q5b) + S26 (Q2d)",
      tags: ["Super 25", "Repeated W25 & S26"],
      question: "Explain OSPF architecture, hierarchical areas, four link types, and five packet types.",
      answer: [
        "Hierarchical Areas: OSPF divides a large Autonomous System into smaller Areas to limit flooding; Area 0 is the Backbone Area that connects all other areas through Area Border Routers (ABRs).",
        "Four OSPF Link Types: Point-to-Point (connects two routers directly), Transient (multi-access LAN with multiple routers), Stub (network attached to a single router), and Virtual Link (logical tunnel to Area 0).",
        "Five OSPF Packet Types: Hello (neighbor discovery and keepalive), Database Description (DBD, LSDB summary), Link State Request (LSR), Link State Update (LSU carrying LSAs), and Link State Acknowledgment (LSAck).",
        "SPF Route Calculation: Every router synchronizes its Link State Database (LSDB) with area peers and runs Dijkstra's Shortest Path First (SPF) algorithm to build a loop-free shortest-path tree."
      ],
      diagramTip: "Sketch Area 0 (Backbone) in the center connected to Area 1 and Area 2 via ABRs, and list all 4 link types and 5 packet types clearly.",
      topicId: "acn_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_5",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + W25 (Q3b) + S26 (Q4b)",
      tags: ["Super 25", "Repeated W25 & S26"],
      question: "Explain TCP flow control, error control, and open-loop vs. closed-loop congestion control.",
      answer: [
        "TCP Flow Control: Uses a byte-oriented Sliding Window protocol controlled by the receiver's advertised window (rwnd) so a fast sender never overflows the receiver's buffer.",
        "TCP Error Control: Ensures reliable delivery using a 16-bit Checksum for bit errors, Cumulative Acknowledgments (ACKs), and Retransmission Timers (RTO) triggered by timeout or 3 duplicate ACKs.",
        "Open-Loop Congestion Control: Preventive techniques applied before congestion occurs without dynamic network feedback, such as admission control and traffic shaping (Leaky Bucket and Token Bucket).",
        "Closed-Loop Congestion Control: Reactive techniques that dynamically adjust the congestion window (cwnd) using feedback through Slow Start (exponential growth), Congestion Avoidance (AIMD linear growth), and Fast Retransmit/Recovery."
      ],
      formula: "Effective Send Window = min(rwnd, cwnd)",
      diagramTip: "Draw the TCP cwnd congestion curve marking Slow Start (exponential rise), ssthresh, Congestion Avoidance (linear slope), and drop on packet loss.",
      topicId: "acn_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "Unit 3 Transport Layer & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_6",
      unit: "U1",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + W25 (Q5a) + S26 (Q1g)",
      tags: ["Super 25", "Repeated W25 & S26"],
      question: "Describe the IPv4 header format and explain IPv6 extension headers.",
      answer: [
        "IPv4 Core Control Fields: Version (4 bits), HLEN (4 bits, header length in 4-byte words from 5 to 15 -> 20–60 bytes), Total Length (16 bits, up to 65,535 bytes), TTL (8 bits, decremented each hop and dropped at 0 to stop loops), and Protocol (1=ICMP, 6=TCP, 17=UDP).",
        "IPv4 Fragmentation & Addressing: Uses Identification (16 bits), Flags (DF = Do Not Fragment, MF = More Fragments), and Fragment Offset (13 bits, in 8-byte blocks), plus 16-bit Header Checksum and 32-bit Source/Destination IP addresses.",
        "IPv6 Fixed Base Header: Simplifies routing by locking the base header at exactly 40 bytes, removing checksum and fragmentation fields for faster hardware forwarding.",
        "IPv6 Extension Headers: Optional functions (Hop-by-Hop, Routing, Fragment, Authentication Header AH, and Encapsulating Security Payload ESP) are chained as a linked list via the Next Header field between the base header and payload."
      ],
      formula: "IPv4 Header Size = HLEN x 4 bytes (20 to 60 bytes) | Fragment Offset Unit = 8 bytes",
      diagramTip: "Draw the 32-bit-wide IPv4 header grid (5 rows of 4 bytes) and a linked-list chain: IPv6 Base Header (40B) -> Next Header -> Extension Header -> Payload.",
      topicId: "acn_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=XK7bYDsCdqE",
        label: "Unit 1 Network Layer Lecture",
        match: "exact"
      }
    },
    {
      id: "acn_imp_7",
      unit: "U4",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + W25 (Q1f, Q3d) + S26 (Q4d)",
      tags: ["Super 25", "Repeated W25 & S26"],
      question: "Explain e-mail architecture and compare SMTP (MTA) with POP3 and IMAP (MAA).",
      answer: [
        "SMTP (Message Transfer Agent): A push protocol running on TCP port 25 that sends mail from the sender's client (MUA) to the sending mail server and relays mail between mail servers.",
        "POP3 (Message Access Agent): A pull protocol running on TCP port 110 that downloads messages to the local client and deletes them from the server by default, offering no multi-device sync.",
        "IMAP (Message Access Agent): A pull protocol running on TCP port 143 that retains emails on the server and synchronizes folders, read status, and mailboxes across multiple devices.",
        "End-to-End Mail Flow: Sender MUA -> (SMTP Push) -> Sender Mail Server -> (SMTP Push) -> Receiver Mail Server -> (POP3 or IMAP Pull) -> Receiver MUA."
      ],
      formula: "Ports: SMTP = TCP 25 | POP3 = TCP 110 | IMAP = TCP 143",
      diagramTip: "Draw the 4-step pipeline from Sender MUA to Receiver MUA, labeling SMTP (Push) between servers and POP3/IMAP (Pull) at the receiver end.",
      topicId: "acn_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_8",
      unit: "U5",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + W25 (Q1g) + S26 (Q5b)",
      tags: ["Super 25", "Repeated W25 & S26"],
      question: "Explain Software-Defined Networking (SDN) three-plane architecture and OpenFlow working.",
      answer: [
        "Control/Data Plane Decoupling: SDN separates the control plane (routing intelligence and decision-making) from the data plane (packet-forwarding hardware), centralizing control in programmable software.",
        "Application Plane & Northbound API: Network applications (load balancing, firewalls, traffic engineering) express high-level policies to the SDN Controller via Northbound RESTful APIs.",
        "Control Plane & Southbound API: The centralized SDN Controller translates policies into match-action flow rules and programs switches over the Southbound interface using the OpenFlow protocol.",
        "Data Plane Forwarding: Physical or virtual switches act as high-speed forwarding devices that match incoming packets against controller-installed flow tables."
      ],
      diagramTip: "Draw the 3-tier SDN stack: Application Plane --(Northbound REST API)--> Control Plane (SDN Controller) --(Southbound OpenFlow)--> Data Plane (Switches).",
      topicId: "acn_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_9",
      unit: "U5",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + W25 (Q4c) + S26 (Q1d, Q6a)",
      tags: ["Super 25", "Repeated W25 & S26"],
      question: "Explain VoIP working steps and the roles of multimedia protocols RTP, RTCP, and RTSP.",
      answer: [
        "VoIP 4-Step Working: (1) Phone connects to local switch/router; (2) SIP signaling establishes call setup and dialing; (3) Voice is digitized, compressed via codecs (G.711/G.729), and sent as IP packets; (4) Destination decodes packets back into analog audio.",
        "RTP (Real-Time Transport Protocol): Runs over UDP to deliver real-time audio and video streams, adding sequence numbers and timestamps to handle packet reordering and jitter.",
        "RTCP (Real-Time Control Protocol): Works alongside RTP to monitor Quality of Service (QoS), measure packet loss/delay, and send periodic participant feedback statistics.",
        "RTSP (Real-Time Streaming Protocol): An application-layer protocol on TCP/UDP port 554 that acts like a network remote control for streaming sessions using commands like PLAY, PAUSE, RECORD, and TEARDOWN."
      ],
      formula: "RTSP Control Port = TCP/UDP 554 | RTP runs over UDP",
      diagramTip: "Sketch the 4-stage VoIP pipeline (Local Switch -> SIP Signaling -> Digitization/Codec & IP Packets -> Decode) and show RTP + RTCP + RTSP roles.",
      topicId: "acn_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_10",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + W25 (Q1e) + S26 (Q1d)",
      tags: ["Super 25", "Repeated W25 & S26"],
      question: "Explain DNS architecture, hierarchical namespace, and recursive vs. iterative name resolution.",
      answer: [
        "DNS Protocol Role: A distributed hierarchical database over UDP/TCP port 53 that resolves human-readable domain names into IP addresses.",
        "Hierarchical Namespace: Structured as an inverted tree rooted at '.' (Root), branching into generic TLDs (.com, .edu, .org) and country-code TLDs (.in, .us), followed by second-level domains and subdomains.",
        "Recursive Resolution: The client sends one query to its local DNS server, which contacts the Root, TLD, and Authoritative servers on the client's behalf and returns the final IP answer.",
        "Iterative Resolution: Each queried DNS server returns the best available referral address if it lacks the answer, and the client directly queries the next server level step-by-step."
      ],
      formula: "DNS Port = UDP/TCP 53",
      diagramTip: "Draw the inverted DNS tree (Root '.' -> TLD -> Domain -> Subdomain) and side-by-side arrow diagrams contrasting Recursive vs. Iterative resolution.",
      topicId: "acn_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_11",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + W25 (Q2d) + S26 (Q2a, Q2b)",
      tags: ["Super 25", "Repeated W25 & S26"],
      question: "Explain SCTP key features (multi-streaming, multi-homing) and TLS protocol working.",
      answer: [
        "SCTP Multi-Streaming: Combines TCP reliability with UDP message boundaries by sending data chunks across multiple independent streams inside one association, eliminating Head-of-Line (HOL) blocking.",
        "SCTP Multi-Homing & Handshake: Allows each endpoint to bind multiple IP addresses for automatic failover if the primary path breaks, and secures setup via a cookie-backed 4-way handshake.",
        "TLS Handshake Protocol: Authenticates server (and optionally client) using asymmetric cryptography (RSA/ECC) and securely negotiates a shared symmetric session key.",
        "TLS Record Protocol: Splits application data into blocks and provides confidentiality and integrity using fast symmetric encryption (such as AES) with the agreed session key."
      ],
      diagramTip: "Sketch one SCTP association containing multiple parallel streams across dual-homed IP endpoints, plus the 2-layer TLS Handshake and Record stack.",
      topicId: "acn_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "Unit 3 Transport Layer & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_12",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + W25 (Q6c) + S26 (Q1f)",
      tags: ["Super 25", "Repeated W25 & S26"],
      question: "Explain FTP dual connections, transmission modes (Stream, Block, Compressed), and Anonymous FTP.",
      answer: [
        "Dual TCP Connections: FTP opens two separate channels—TCP Port 21 for the persistent Control Connection (commands and replies) and TCP Port 20 for the Data Connection (actual file transfer).",
        "Stream Mode: Default mode that transmits files as a continuous, unstructured byte stream and signals End-of-File (EOF) by closing the data connection (ideal for plain text).",
        "Block & Compressed Modes: Block mode packages data into blocks prefixed with byte-count headers for error detection and restart; Compressed mode applies Run-Length Encoding (RLE) to compress repeated characters.",
        "Anonymous FTP: Permits public users without a personal server account to log in using the username 'anonymous' and an email address as password for read-only public file downloads."
      ],
      formula: "FTP Ports: Control = TCP 21 | Data = TCP 20",
      diagramTip: "Draw FTP Client and Server connected by two parallel lines: Control Connection (Port 21) and Data Connection (Port 20).",
      topicId: "acn_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_13",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + Differentiate + W25 (Q2a) + S26 (Q4a)",
      tags: ["Super 25", "Repeated W25 & S26", "Differentiate"],
      question: "Explain Address Mapping and differentiate between ARP and RARP.",
      answer: [
        "ARP (Address Resolution Protocol): Maps a known 32-bit Logical IP address to an unknown 48-bit Physical MAC address needed for local LAN frame delivery.",
        "ARP Request & Reply: The sender broadcasts an ARP Request to all hosts on the LAN; only the matching target host sends back a unicast ARP Reply with its MAC address.",
        "RARP (Reverse ARP): Performs the opposite lookup by mapping a known 48-bit Physical MAC address to an unknown 32-bit Logical IP address.",
        "Primary Use Cases: ARP is used continuously during normal LAN communication between active hosts, whereas RARP is used by diskless workstations during boot-up to fetch their IP from a RARP server."
      ],
      diagramTip: "Draw a LAN broadcast ARP Request ('Who has IP X?') from Host A to all nodes, followed by a single unicast ARP Reply from Host B carrying its MAC.",
      topicId: "acn_u1_t2",
      video: {
        url: "https://www.youtube.com/watch?v=YKJn6Ba6D0k",
        label: "Unit 1 Network Layer Lecture",
        match: "exact"
      }
    },
    {
      id: "acn_imp_14",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + W25 (Q6a) + S26 (Q6b)",
      tags: ["Super 25", "Repeated W25 & S26"],
      question: "Explain Pretty Good Privacy (PGP) email security workflow for authentication and confidentiality.",
      answer: [
        "Digital Signature (Authentication): The sender computes a hash digest (e.g., SHA-1) of the email message and encrypts the hash using the sender's Private Key, providing authentication and non-repudiation.",
        "Symmetric Payload Encryption (Confidentiality): The original message and digital signature are compressed and encrypted using a one-time random symmetric session key.",
        "Asymmetric Session Key Exchange: The one-time session key is encrypted using the recipient's Public Key and attached to the encrypted payload.",
        "Receiver Decryption & Verification: The recipient decrypts the session key with their Private Key, decrypts the message using that session key, and verifies the signature using the sender's Public Key."
      ],
      diagramTip: "Draw the sender block pipeline: Message -> Hash -> Encrypt Hash (Sender Private Key) -> Encrypt Bundle (Session Key) -> Encrypt Session Key (Receiver Public Key).",
      topicId: "acn_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_15",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + Differentiate + Summer 2026 (Q2c)",
      tags: ["Super 25", "Repeated in S26", "Differentiate"],
      question: "Differentiate between Distance Vector Routing (DVR) and Link State Routing (LSR).",
      answer: [
        "Algorithm & Topology View: DVR runs the Bellman-Ford algorithm where each router knows only neighbor distance vectors (no global map); LSR runs Dijkstra's SPF algorithm using a complete topological map of the network.",
        "Information Shared & Scope: DVR periodically exchanges its entire routing table with immediate neighbors only; LSR floods the status of its own local links to all routers in the area only on topology change.",
        "Convergence & Loops: DVR converges slowly and is vulnerable to Count-to-Infinity routing loops; LSR converges rapidly and produces loop-free routes.",
        "Resources & Examples: DVR needs minimal CPU and memory (example: RIP); LSR requires higher CPU and memory to store the LSDB and run SPF calculations (example: OSPF)."
      ],
      formula: "DVR = Bellman-Ford (RIP) | LSR = Dijkstra's SPF (OSPF)",
      diagramTip: "Present a clean 2-column comparison table covering Algorithm, Topology View, Updates Shared, Convergence, Loop Risk, Resource Usage, and Example.",
      topicId: "acn_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_16",
      unit: "U1",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + 55Plus + Summer 2026 (Q6c)",
      tags: ["Super 25", "Repeated in S26", "Numerical"],
      question: "For the IPv4 address 193.168.10.1, determine its Class, Default Subnet Mask, Network ID, Host ID, First Address, and Last Address.",
      answer: [
        "Class Identification: Inspect the first octet (193). Since Class A = 1–126, Class B = 128–191, and Class C = 192–223, the IP belongs to Class C (similarly 24.46.8.95 is Class A and 132.7.21.84 is Class B).",
        "Default Subnet Mask & Prefix: For Class C, the first 3 octets identify the network, giving a default subnet mask of 255.255.255.0 (prefix /24).",
        "Network ID & Host ID: Performing bitwise AND between 193.168.10.1 and 255.255.255.0 yields Network Address = 193.168.10.0; the unmasked 4th octet (.1) is the Host ID.",
        "First & Last Addresses: First Address (Network/Subnet Address) = 193.168.10.0 (all host bits = 0); Last Address (Directed Broadcast) = 193.168.10.255 (all host bits = 1)."
      ],
      formula: "Network Address = IP BITWISE-AND Default Mask | Class A: 1–126, B: 128–191, C: 192–223",
      diagramTip: "Write each calculation step in numbered order: 1st Octet -> Class -> Default Mask -> Bitwise AND -> First Address -> Last Broadcast Address.",
      topicId: "acn_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=2XILzZbVfDk",
        label: "Unit 1 Network Layer Lecture",
        match: "exact"
      }
    },
    {
      id: "acn_imp_17",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP (6M) + 55Plus + Summer 2026 (Q3d)",
      tags: ["Super 25", "Repeated in S26"],
      question: "Draw and explain the TCP segment header format.",
      answer: [
        "Ports & Byte Tracking: Source Port (16 bits) and Destination Port (16 bits) identify communicating processes; Sequence Number (32 bits) numbers the first data byte, and Acknowledgment Number (32 bits) specifies the next expected byte.",
        "Header Length & 6 Control Flags: HLEN (4 bits) specifies header length in 4-byte words (20 to 60 bytes); six 1-bit flags manage connections and data: URG, ACK, PSH, RST, SYN, and FIN.",
        "Flow Control Field: Window Size (16 bits) carries the receiver's advertised buffer capacity (rwnd) in bytes to throttle the sender.",
        "Integrity, Urgent Data & Options: Checksum (16 bits) verifies header, pseudo-header, and payload; Urgent Pointer (16 bits) marks end of urgent bytes when URG=1; Options allow up to 40 extra bytes."
      ],
      formula: "TCP Header Size = HLEN x 4 bytes (20 bytes base + up to 40 bytes options)",
      diagramTip: "Draw the 32-bit-wide TCP header rectangle with 5 rows (20 bytes): Ports | Seq No | Ack No | HLEN + Reserved + 6 Flags + Window Size | Checksum + Urgent Pointer.",
      topicId: "acn_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "Unit 3 Transport Layer & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_18",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP (4M) + 55Plus + Summer 2026 (Q3d)",
      tags: ["Super 25", "Repeated in S26"],
      question: "Explain TCP connection establishment (three-way handshake) and connection termination.",
      answer: [
        "Step 1 (SYN): The client initiates an active open by sending a segment with SYN=1, ACK=0, and its Initial Sequence Number (Seq = ISN_C), consuming 1 sequence number.",
        "Step 2 (SYN+ACK): The server replies with SYN=1, ACK=1, its own Seq = ISN_S, Ack = ISN_C + 1, and its receiver window size (rwnd).",
        "Step 3 (ACK): The client confirms setup by sending SYN=0, ACK=1, Seq = ISN_C + 1, and Ack = ISN_S + 1; the full-duplex connection is now open for data transfer.",
        "Connection Termination (FIN): Either host sends FIN=1; the peer acknowledges it and sends its own FIN=1, followed by a final ACK (3-way or 4-way handshake supporting TCP half-close)."
      ],
      diagramTip: "Draw Client and Server vertical timelines with 3 diagonal arrows for Setup (SYN -> SYN+ACK -> ACK) and 3 or 4 arrows for Termination (FIN -> FIN+ACK -> ACK).",
      topicId: "acn_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "Unit 3 Transport Layer & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_19",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP (4M) + 55Plus + Summer 2026 (Q1b)",
      tags: ["Super 25", "Repeated in S26"],
      question: "Explain router architecture and compare Crossbar vs. Banyan switching fabrics.",
      answer: [
        "Four Core Router Components: Input Ports (physical/data-link processing and queuing), Routing Processor (runs RIP/OSPF/BGP and builds routing tables), Switching Fabric (internal packet transfer), and Output Ports (buffering and transmission).",
        "Crossbar Switching Fabric: Connects n inputs to n outputs via an n x n electronic grid; simple and fast, but requires n^2 microswitches, making it costly for large routers.",
        "Banyan Switching Fabric: A multistage fabric needing only log2(n) stages with n/2 microswitches per stage (e.g., an 8-input Banyan switch uses 3 stages of 4 switches = 12 switches instead of 64).",
        "Banyan Self-Routing: Packets steer automatically through each stage using successive binary bits of the destination output port address."
      ],
      formula: "Crossbar Crosspoints = n^2 | Banyan Stages = log2(n), Switches per Stage = n/2",
      diagramTip: "Sketch the 4-block router diagram (Input Ports -> Switching Fabric -> Output Ports, with Routing Processor above) plus an 8x8 3-stage Banyan switch.",
      topicId: "acn_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_20",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + 55Plus + Summer 2026 (Q2c)",
      tags: ["Super 25", "Repeated in S26"],
      question: "Explain the Distance Vector Routing (DVR) table updating mechanism using the Bellman-Ford equation.",
      answer: [
        "Phase 1 (Initialization): Each router initializes its table with direct link costs to immediate neighbors and sets unknown non-neighbor destinations to infinity.",
        "Phase 2 (Sharing): Routers periodically send a 2-column copy of their table [Destination, Cost] only to directly connected neighbors.",
        "Phase 3 (Cost Addition & Relabeling): Upon receiving neighbor V's table, router A adds link cost C(A, V) to every entry and marks V as the Next Hop router.",
        "Phase 4 (Updating Rules): Compare each modified entry against the old table—adopt the route with the smaller cost if Next Hop differs, keep the old route on a tie, and ALWAYS adopt the new cost if Next Hop is identical."
      ],
      formula: "D_A(Y) = min_V { C(A, V) + D_V(Y) }",
      diagramTip: "Show three side-by-side 3-column tables (Destination | Cost | Next Hop): Old Table, Neighbor's Modified Table, and Final Updated Table.",
      topicId: "acn_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_21",
      unit: "U4",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP (4M) + 55Plus + Summer 2026 (Q4e)",
      tags: ["Super 25", "Repeated in S26"],
      question: "Explain HTTP client-server transactions, request methods, and response status codes.",
      answer: [
        "Stateless Web Protocol: HTTP operates at the Application Layer over TCP port 80 (and encrypted HTTPS over TCP port 443) to exchange web resources between browsers and servers.",
        "HTTP Request Message: Consists of a Request Line (method such as GET to fetch or POST to submit data, target URL, and HTTP version), header lines, and an optional message body.",
        "HTTP Response Message: Contains a Status Line (HTTP version, 3-digit status code, and reason phrase), response headers, and the requested body payload.",
        "Common Status Codes: Indicate transaction outcomes clearly, such as 200 OK (request succeeded and resource returned) and 404 Not Found (requested resource does not exist on the server)."
      ],
      formula: "HTTP Port = TCP 80 | HTTPS Port = TCP 443",
      diagramTip: "Draw a Client-Server exchange diagram showing an HTTP Request (GET /page HTTP/1.1) and HTTP Response (HTTP/1.1 200 OK + Headers + Body).",
      topicId: "acn_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_22",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + Differentiate + Winter 2025 (Q4b)",
      tags: ["Super 25", "Repeated in W25", "Differentiate"],
      question: "Compare cellular generations: 1G, 2G, 3G, 4G (LTE), and 5G.",
      answer: [
        "1G vs. 2G: 1G used analog cellular (AMPS, ~2.4 kbps) for voice only; 2G moved to digital cellular (GSM/CDMA, ~64 kbps), introducing SMS and circuit/packet switching.",
        "3G vs. 4G (LTE): 3G brought mobile broadband (UMTS/WCDMA, up to 2 Mbps) for mobile web and video calls; 4G introduced all-IP LTE networks reaching up to 1 Gbps with 20–30 ms latency.",
        "5G Capabilities: Cloud-native architecture operating on Sub-6 GHz and mmWave (15–100 GHz) bands, delivering peak speeds up to 20 Gbps and ultra-low 1–4 ms latency.",
        "Application Evolution: Progressed from analog voice (1G) -> SMS (2G) -> mobile internet (3G) -> HD streaming and VoIP (4G) -> massive IoT, smart cities, AR, and autonomous systems (5G)."
      ],
      diagramTip: "Write a 5-column comparison table (1G | 2G | 3G | 4G | 5G) covering Technology, Peak Data Rate, Latency, Switching, and Core Services.",
      topicId: "acn_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_23",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + Differentiate + Winter 2025 (Q4d)",
      tags: ["Super 25", "Repeated in W25", "Differentiate"],
      question: "Differentiate between Software-Defined Networking (SDN) and Network Functions Virtualization (NFV).",
      answer: [
        "Primary Objective: SDN separates the control plane from the data plane to centrally program network traffic flows; NFV virtualizes dedicated hardware appliances (firewalls, routers, NAT) into software Virtual Network Functions (VNFs).",
        "Hardware Platform: SDN runs on OpenFlow-compatible programmable network switches; NFV runs software VNFs on standard commodity x86 servers.",
        "Management & Standards: SDN relies on a centralized SDN Controller standardized by ONF; NFV relies on the NFV MANO framework (NFVO, VNFM, VIM) standardized by ETSI.",
        "Complementary Synergy: SDN and NFV work together—NFV deploys virtualized network services rapidly, while SDN provides agile programmable connectivity between those VNFs."
      ],
      diagramTip: "Draw a 2-column table contrasting Scope, Hardware Required, Orchestration Layer, Standards Body (ONF vs ETSI), and Combined Synergy.",
      topicId: "acn_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_24",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP + Differentiate + Winter 2025 (Q4e)",
      tags: ["Super 25", "Repeated in W25", "Differentiate"],
      question: "Compare Edge Computing and Edge Networking with suitable examples.",
      answer: [
        "Core Purpose: Edge Computing processes and analyzes data close to the source device to slash response latency; Edge Networking provides the fast, low-latency connectivity infrastructure between edge devices and edge servers.",
        "Primary Focus: Edge Computing focuses on local computation, AI inference, and temporary storage; Edge Networking focuses on data transport, traffic steering, and reliable routing.",
        "Key Components: Edge Computing uses edge servers, micro-datacenters, and smart gateways; Edge Networking uses 5G base stations, SD-WAN appliances, and edge routers.",
        "Real-World Example: An autonomous car running local video analysis to apply emergency brakes uses Edge Computing, while its ultra-reliable low-latency 5G communication link relies on Edge Networking."
      ],
      diagramTip: "Draw a flow from IoT/Vehicle Devices -> Edge Networking (5G/SD-WAN links) -> Edge Computing (Local Edge Server/Gateway) -> Cloud.",
      topicId: "acn_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_25",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP (2M) + 55Plus + Winter 2025 (Q1a)",
      tags: ["Super 25", "Repeated in W25"],
      question: "State the role of ICANN and classify TCP/UDP port number ranges.",
      answer: [
        "Role of ICANN: A global non-profit organization responsible for coordinating DNS root servers, global IP address space allocation, and protocol port number assignments.",
        "Well-Known Ports (0 to 1023): Assigned and controlled directly by ICANN for core standard services such as FTP (20/21), SMTP (25), DNS (53), and HTTP (80).",
        "Registered Ports (1024 to 49,151): Registered with ICANN by software vendors for user-level applications and services to avoid port collisions.",
        "Dynamic / Private Ports (49,152 to 65,535): Ephemeral temporary ports assigned dynamically by the OS to client processes during active network sessions."
      ],
      formula: "Well-Known: 0–1023 | Registered: 1024–49151 | Dynamic/Private: 49152–65535",
      topicId: "acn_u1_t2",
      video: {
        url: "https://www.youtube.com/watch?v=YKJn6Ba6D0k",
        label: "Unit 1 Network Layer Lecture",
        match: "exact"
      }
    },
    {
      id: "acn_imp_26",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP (4M BGP) + 55Plus + Winter 2025",
      tags: ["Super 25", "Repeated in W25"],
      question: "Explain BGPv4 (Path Vector Routing), loop prevention via AS-Path, and its four message types.",
      answer: [
        "Inter-Domain Routing Protocol: BGPv4 is the standard Exterior Gateway Protocol (EGP) that exchanges reachability routes between different Autonomous Systems over TCP port 179.",
        "Path Vector Mechanism: Instead of hop counts or link costs, BGP advertises full path attributes including the explicit AS-Path listing every Autonomous System crossed.",
        "Automatic Loop Prevention: When a BGP router receives a route update whose AS-Path already contains its own Autonomous System number, it immediately discards the update to prevent loops.",
        "Four BGP Message Types: Uses a 32-bit header with Open (establishes neighbor peering), Update (advertises or withdraws routes), Notification (signals errors and closes session), and Keepalive (confirms peer availability)."
      ],
      formula: "BGP Transport = TCP Port 179 | 4 Messages: Open, Update, Notification, Keepalive",
      diagramTip: "Sketch three Autonomous Systems (AS1 -> AS2 -> AS3) showing how each border router prepends its AS number to the AS-Path attribute.",
      topicId: "acn_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_27",
      unit: "U2",
      marks: 2,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP (2M ICMP) + 55Plus + Winter 2025",
      tags: ["Super 25", "Repeated in W25"],
      question: "List and explain any four ICMP error-reporting messages.",
      answer: [
        "Destination Unreachable (Type 3): Sent by a router or host when an IP datagram cannot be delivered because the target network, host, or port is unreachable.",
        "Time Exceeded (Type 11): Sent back to the source when a packet's TTL (Time-To-Live) value reaches 0 in transit, preventing infinite routing loops.",
        "Parameter Problem (Type 12): Reports an ambiguous, corrupted, or missing required field detected inside the IP packet header.",
        "Redirection (Type 5): Sent by a router to notify a host on the same LAN that a shorter, better next-hop router exists for that destination."
      ],
      formula: "ICMP IP Protocol Number = 1 | Types: 3, 5, 11, 12",
      topicId: "acn_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    },
    {
      id: "acn_imp_28",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VIMP (4M) + Differentiate Bank",
      tags: ["Super 25", "Repeated in VIMP + Super 25", "Differentiate"],
      question: "Differentiate between Subnetting and Supernetting (CIDR).",
      answer: [
        "Core Operation: Subnetting divides one large physical network into multiple smaller logical sub-networks; Supernetting (CIDR) aggregates multiple contiguous smaller network blocks into one larger block.",
        "Subnet Mask Bit Shift: Subnetting borrows host bits by shifting mask '1' bits to the right (increasing network bits); Supernetting shifts mask '1' bits to the left (reducing network bits).",
        "Primary Objective: Subnetting isolates broadcast domains, improves security, and prevents IP address wastage; Supernetting shrinks router forwarding tables and speeds up routing lookups.",
        "Addressing Context: Subnetting is used inside an organization's internal LAN segments, while Supernetting (CIDR route aggregation) is used by ISPs and backbone routers."
      ],
      diagramTip: "Draw a 2-column table contrasting Operation (Split vs Combine), Mask Bit Shift (Right vs Left), Primary Goal, and Use Case.",
      topicId: "acn_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=2XILzZbVfDk",
        label: "Unit 1 Network Layer Lecture",
        match: "exact"
      }
    },
    {
      id: "acn_imp_29",
      unit: "U1",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 Numericals + VIMP Bank",
      tags: ["Super 25", "Repeated in VIMP + Super 25", "Numerical"],
      question: "Solve CIDR and Subnetting Numericals: (a) Find the subnet address of 190.240.34.95/19; (b) Extract mask, first/last address, and usable hosts for 205.16.37.39/28; (c) Detect syntax errors in invalid IPv4 addresses.",
      answer: [
        "Bitwise Subnet Calculation (190.240.34.95/19): Mask /19 is 255.255.224.0; convert 3rd octet to binary: IP 34 (00100010) AND Mask 224 (11100000) = 00100000 (32), giving Subnet Address = 190.240.32.0.",
        "CIDR Block Extraction (205.16.37.39/28): Prefix n=28, suffix=32-28=4 bits, Mask=255.255.255.240; First Address=205.16.37.32 (suffix 0s), Last Address=205.16.37.47 (suffix 1s), Usable Hosts = 2^4 - 2 = 14.",
        "Second CIDR Quick Check (64.32.16.8/27): Suffix = 32 - 27 = 5 bits -> Total Addresses = 2^5 = 32; First Address = 64.32.16.0 and Last Address = 64.32.16.31.",
        "IPv4 Syntax Error Detection: 111.56.054.78 (invalid leading zero), 222.34.7.8.20 (5 octets instead of 4), 75.45.301.14 (octet > 255), and 11100101.23.14.67 (mixed binary and decimal)."
      ],
      formula: "Total Addresses N = 2^(32 - n) | Usable Hosts = 2^(32 - n) - 2 | Subnet = IP BITWISE-AND Mask",
      diagramTip: "Write only the masked octet in 8-bit binary, align IP and Mask bits vertically for column-by-column AND, then convert the result back to decimal.",
      topicId: "acn_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=2XILzZbVfDk",
        label: "Unit 1 Network Layer Lecture",
        match: "exact"
      }
    },
    {
      id: "acn_imp_30",
      unit: "U5",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 25 Core IMP (Unit 5)",
      tags: ["Super 25", "High Priority"],
      question: "Explain Network Functions Virtualization (NFV) and the ETSI MANO architecture.",
      answer: [
        "NFV Core Concept: Decouples network functions (such as firewalls, NAT, DNS, and routers) from proprietary hardware appliances and runs them as software Virtual Network Functions (VNFs).",
        "Standard Hardware Platform: VNFs execute on high-volume, commodity x86 servers (NFV Infrastructure / NFVI), lowering capital cost and accelerating service rollout.",
        "NFV MANO Framework: Management and Orchestration (MANO) under ETSI handles automated provisioning, scaling, resource allocation, and full lifecycle management of VNFs.",
        "Three MANO Components: NFV Orchestrator (NFVO) coordinates end-to-end network services, VNF Manager (VNFM) manages individual VNF lifecycles, and Virtualized Infrastructure Manager (VIM) controls compute, storage, and network resources."
      ],
      diagramTip: "Draw the 3 horizontal NFV layers (NFVI Hardware -> Virtualization Layer -> VNFs) beside the vertical MANO stack (NFVO, VNFM, VIM).",
      topicId: "acn_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=eV8Uidf3MWA",
        label: "ACN Exam-Special Revision Lecture",
        match: "unit"
      }
    }
  ];
})();
