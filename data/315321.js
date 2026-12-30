/* ==========================================================================
   315321 — Advance Computer Network (ACN)
   MSBTE Sem 5 AIML ('K' Scheme) — 100% Grounded in NotebookLM + V2V Catalog
   ========================================================================== */

window.MSBTE_DATA.subjects["315321"] = {
  code: "315321",
  short: "ACN",
  name: "Advance Computer Network",
  icon: "🌐",
  accent: "#2563eb",
  examPattern: "70 Marks Theory (3 Hrs) • 2 Actual PYQs (S26 & W25) + 3 Practice Papers",

  videos: [
    { id: "acn_u1_a", title: "ACN Unit 1: Internet Architecture & IPv4 (Exact Clip)", url: "https://www.youtube.com/watch?v=YKJn6Ba6D0k", duration: "Clip", kind: "Exact Topic", scope: "Unit I" },
    { id: "acn_u1_b", title: "ACN Unit 1: IPv4 vs IPv6 & Subnetting (Exact Clip)", url: "https://www.youtube.com/watch?v=XK7bYDsCdqE", duration: "Clip", kind: "Exact Topic", scope: "Unit I" },
    { id: "acn_u1_c", title: "ACN Unit 1: ARP, RARP & ICANN Ports (Exact Clip)", url: "https://www.youtube.com/watch?v=2XILzZbVfDk", duration: "Clip", kind: "Exact Topic", scope: "Unit I" },
    { id: "acn_maha", title: "ACN Full Maha Revision (All 5 Units)", url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", duration: "Full", kind: "Maha Revision", scope: "All 5 Units" }
  ],

  units: [
    {
      id: "U1",
      num: 1,
      title: "Internet Architecture & Network Layer",
      marks: 12,
      topics: [
        {
          id: "acn_u1_t1",
          title: "IPv4 vs IPv6, Fragmentation & Subnetting",
          badges: ["imp", "repeat"],
          marks: 6,
          analogy: "IPv4 is like 4-digit phone numbers (running out!). IPv6 is 128-bit — enough addresses for every grain of sand on Earth.",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="18" width="150" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
            <text x="93" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">IPv4 (32-bit)</text>
            <text x="93" y="58" text-anchor="middle" font-size="8.5" fill="#1d4ed8">192.168.1.1 (20-60B hdr)</text>
            <rect x="192" y="18" width="150" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="267" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">IPv6 (128-bit)</text>
            <text x="267" y="58" text-anchor="middle" font-size="8.5" fill="#166534">2001:0db8::1 (Fixed 40B)</text>
          </svg>`,
          bullets: [
            "IPv4: 32-bit dotted decimal, 20-60B variable header, optional IPSec.",
            "IPv6: 128-bit hex colon, fixed 40B base header + extension headers, built-in IPSec.",
            "Subnet Address = IP Address AND Subnet Mask (e.g. 192.168.10.65 & 255.255.255.192 = 192.168.10.64)."
          ],
          formula: "Subnet Address = IP & Subnet Mask",
          tip: "In IPv4 Fragmentation, reassembly happens ONLY at the destination host.",
          video: { url: "https://www.youtube.com/watch?v=XK7bYDsCdqE", label: "Exact Topic Lecture", match: "exact" }
        },
        {
          id: "acn_u1_t2",
          title: "ARP, RARP & ICANN Port Ranges",
          badges: ["imp"],
          marks: 4,
          analogy: "ARP is shouting in a room: 'Who has IP 192.168.1.5? Tell me your MAC address!'",
          svg: `<svg viewBox="0 0 360 90" width="100%" height="90" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="22" width="102" height="46" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="63" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7f1d1d">Well-Known</text>
            <text x="63" y="58" text-anchor="middle" font-size="8.5" fill="#991b1b">0 - 1023</text>
            <rect x="129" y="22" width="102" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="180" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Registered</text>
            <text x="180" y="58" text-anchor="middle" font-size="8.5" fill="#92400e">1024 - 49151</text>
            <rect x="246" y="22" width="102" height="46" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
            <text x="297" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Dynamic</text>
            <text x="297" y="58" text-anchor="middle" font-size="8.5" fill="#1d4ed8">49152 - 65535</text>
          </svg>`,
          bullets: [
            "ARP: Resolves 32-bit IP -> 48-bit MAC (Broadcast request, Unicast reply).",
            "RARP: Resolves MAC -> IP for diskless workstations.",
            "ICANN Port Ranges: Well-Known (0-1023), Registered (1024-49151), Dynamic (49152-65535)."
          ],
          tip: "Watch the exact Unit I V2V clip for ARP/RARP & ICANN.",
          video: { url: "https://www.youtube.com/watch?v=2XILzZbVfDk", label: "Exact Topic Lecture", match: "exact" }
        }
      ]
    },
    {
      id: "U2",
      num: 2,
      title: "Routing Protocols (Highest Weightage)",
      marks: 16,
      topics: [
        {
          id: "acn_u2_t1",
          title: "DVR (Bellman-Ford) vs LSR (Dijkstra) & RIP vs OSPF",
          badges: ["imp", "fav"],
          marks: 6,
          analogy: "DVR is asking neighbors for directions (slow, rumors). LSR is having the full Google Map of every road (fast, loop-free).",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="18" width="150" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="93" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">DVR (Bellman-Ford)</text>
            <text x="93" y="58" text-anchor="middle" font-size="8.5" fill="#92400e">RIP (Max 15 hops)</text>
            <rect x="192" y="18" width="150" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="267" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">LSR (Dijkstra SPF)</text>
            <text x="267" y="58" text-anchor="middle" font-size="8.5" fill="#166534">OSPF (Area 0 Backbone)</text>
          </svg>`,
          bullets: [
            "DVR (RIP): Bellman-Ford, hop count metric (max 15), slow convergence.",
            "LSR (OSPF): Dijkstra SPF, bandwidth cost metric, Area 0 Backbone, fast convergence.",
            "BGPv4: Inter-domain (EGP) Path Vector routing over TCP port 179."
          ],
          tip: "Memorize OSPF's 5 packet types: Hello, DBD, LSR, LSU, LSAck.",
          video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U3",
      num: 3,
      title: "Transport Layer Protocols",
      marks: 14,
      topics: [
        {
          id: "acn_u3_t1",
          title: "TCP 3-Way Handshake, Flow/Congestion Control & UDP/SCTP",
          badges: ["imp", "repeat"],
          marks: 6,
          analogy: "TCP 3-way handshake is a phone call: 'Hello?' (SYN) -> 'Yes, I hear you!' (SYN+ACK) -> 'Great, talking now!' (ACK).",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="15" y="20" width="90" height="55" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
            <text x="60" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Client</text>
            <line x1="105" y1="32" x2="255" y2="32" stroke="#2563eb" stroke-width="2"/>
            <text x="180" y="27" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">1. SYN</text>
            <line x1="255" y1="50" x2="105" y2="50" stroke="#16a34a" stroke-width="2"/>
            <text x="180" y="46" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15803d">2. SYN + ACK</text>
            <line x1="105" y1="68" x2="255" y2="68" stroke="#2563eb" stroke-width="2"/>
            <text x="180" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">3. ACK</text>
            <rect x="255" y="20" width="90" height="55" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="300" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Server</text>
          </svg>`,
          bullets: [
            "TCP: Connection-oriented, 20-60B header, Sliding Window flow control, Slow Start congestion control.",
            "UDP: Connectionless, 8B fixed header, used in DNS (53), DHCP (67/68), VoIP.",
            "SCTP: Multi-streaming + Multi-homing + 4-way cookie handshake."
          ],
          tip: "Always draw the 3 arrows (SYN, SYN+ACK, ACK) for TCP handshake.",
          video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U4",
      num: 4,
      title: "Application Layer Protocols",
      marks: 14,
      topics: [
        {
          id: "acn_u4_t1",
          title: "DNS, Email (SMTP/POP3/IMAP), FTP & PGP",
          badges: ["imp"],
          marks: 4,
          analogy: "DNS is your phone's contact list (Name -> IP). SMTP is the postman sending mail; IMAP/POP3 is you reading it from your mailbox.",
          svg: `<svg viewBox="0 0 360 90" width="100%" height="90" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="22" width="76" height="46" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
            <text x="48" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">DNS</text>
            <text x="48" y="58" text-anchor="middle" font-size="8" fill="#1d4ed8">Port 53</text>
            <rect x="98" y="22" width="76" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="136" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">SMTP</text>
            <text x="136" y="58" text-anchor="middle" font-size="8" fill="#166534">Port 25 (Push)</text>
            <rect x="186" y="22" width="76" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="224" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">POP3/IMAP</text>
            <text x="224" y="58" text-anchor="middle" font-size="8" fill="#92400e">110 / 143</text>
            <rect x="274" y="22" width="76" height="46" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="312" y="44" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">FTP</text>
            <text x="312" y="58" text-anchor="middle" font-size="8" fill="#5b21b6">21 Ctrl / 20 Data</text>
          </svg>`,
          bullets: [
            "DNS (Port 53): Recursive vs Iterative resolution.",
            "SMTP (25) pushes mail; POP3 (110) downloads & deletes; IMAP (143) syncs on server.",
            "FTP: Port 21 (Control) + Port 20 (Data); Modes: Stream, Block, Compressed."
          ],
          tip: "Remember FTP uses TWO ports: 21 for Control, 20 for Data.",
          video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U5",
      num: 5,
      title: "Wireless Network Technologies & Security",
      marks: 14,
      topics: [
        {
          id: "acn_u5_t1",
          title: "SDN, NFV, TLS & 1G-5G Evolution",
          badges: ["imp", "fav"],
          marks: 4,
          analogy: "SDN separates the brain (Control Plane) from the muscles (Data Plane) of a router using OpenFlow.",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="60" y="10" width="240" height="22" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>
            <text x="180" y="25" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Application Plane</text>
            <rect x="60" y="38" width="240" height="22" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
            <text x="180" y="53" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Control Plane (SDN Controller)</text>
            <rect x="60" y="66" width="240" height="22" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
            <text x="180" y="81" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Data Plane (Switches via OpenFlow)</text>
          </svg>`,
          bullets: [
            "SDN 3 Planes: Application, Control (Controller), Data (Switches via OpenFlow).",
            "TLS: Handshake Protocol (auth + keys) + Record Protocol (HMAC + AES-GCM) for HTTPS (443).",
            "VoIP: Converts voice to IP packets using RTP/RTSP."
          ],
          tip: "Draw the 3-layer SDN stack with OpenFlow between Control and Data planes.",
          video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    }
  ],

  imps: [
    { id: "acn_imp1", unit: "U1", marks: 6, tags: ["Super 25"], question: "Compare IPv4 and IPv6.", answer: ["Length: 32-bit vs 128-bit.", "Format: Dotted decimal vs Hex colon.", "Header: 20-60B variable vs 40B fixed.", "Security: Optional IPSec vs Built-in IPSec."], topicId: "acn_u1_t1", video: { url: "https://www.youtube.com/watch?v=XK7bYDsCdqE", label: "Exact Topic Lecture", match: "exact" } },
    { id: "acn_imp2", unit: "U1", marks: 4, tags: ["Super 25"], question: "Explain ARP vs RARP & ICANN Port Ranges.", answer: ["ARP: 32-bit IP -> 48-bit MAC (Broadcast req, Unicast reply).", "RARP: MAC -> IP.", "Ports: Well-Known (0-1023), Registered (1024-49151), Dynamic (49152-65535)."], topicId: "acn_u1_t2", video: { url: "https://www.youtube.com/watch?v=2XILzZbVfDk", label: "Exact Topic Lecture", match: "exact" } },
    { id: "acn_imp3", unit: "U2", marks: 6, tags: ["Super 25"], question: "Differentiate Distance Vector Routing (DVR) and Link State Routing (LSR).", answer: ["Algorithm: Bellman-Ford vs Dijkstra SPF.", "View: Neighbors only vs Full network map.", "Convergence: Slow (loop-prone) vs Fast (loop-free)."], topicId: "acn_u2_t1", video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "acn_imp4", unit: "U3", marks: 6, tags: ["Super 25"], question: "Explain TCP Three-Way Handshake (Connection Establishment & Termination).", answer: ["Establishment: 1. Client SYN -> 2. Server SYN+ACK -> 3. Client ACK.", "Termination: FIN & ACK exchange; supports half-close."], topicId: "acn_u3_t1", video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "acn_imp5", unit: "U4", marks: 4, tags: ["Super 25"], question: "Compare Mail Protocols: SMTP vs POP3 vs IMAP.", answer: ["SMTP (Port 25): MTA, pushes mail.", "POP3 (Port 110): MAA, downloads & deletes from server.", "IMAP (Port 143): MAA, syncs mailbox across devices."], topicId: "acn_u4_t1", video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "acn_imp6", unit: "U5", marks: 4, tags: ["Super 25"], question: "Explain working of TLS along with its applications.", answer: ["TLS Handshake (cipher, X.509 cert, Pre-Master Secret) + TLS Record (HMAC + AES-GCM).", "Apps: HTTPS (443), SMTPS, FTPS, TLS VPN."], topicId: "acn_u5_t1", video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } }
  ],

  papers: [
    {
      id: "acn_s26",
      type: "pyq",
      title: "MSBTE Summer 2026 (Actual PYQ)",
      subtitle: "Official Model Solution • 315321",
      questions: [
        { id: "acn_s26_q1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U1", topicId: "acn_u1_t1", prompt: "State the Subnet Address.", answer: ["Unique network identifier of a sub-network.", "Subnet Address = IP Address & Subnet Mask (e.g. 192.168.10.65 & 255.255.255.192 = 192.168.10.64)."], video: { url: "https://www.youtube.com/watch?v=XK7bYDsCdqE", label: "Exact Topic Lecture", match: "exact" } },
        { id: "acn_s26_q1b", qGroup: "Q.1", label: "Q.1 (b)", marks: 2, unit: "U2", topicId: "acn_u2_t1", prompt: "Define Routing table.", answer: ["In-memory database in a router containing paths and metrics to network destinations (Dest Network, Mask, Next-Hop, Interface, Metric)."], video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "acn_s26_q1c", qGroup: "Q.1", label: "Q.1 (c)", marks: 2, unit: "U3", topicId: "acn_u3_t1", prompt: "State different applications of UDP.", answer: ["Real-time Audio/Video (VoIP), DNS (Port 53), DHCP (Ports 67/68), TFTP (69) & NTP (123)."], video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "acn_s26_q1f", qGroup: "Q.1", label: "Q.1 (f)", marks: 2, unit: "U4", topicId: "acn_u4_t1", prompt: "State the transmission modes of FTP.", answer: ["Stream Mode (default), Block Mode (3-byte header), Compressed Mode (RLE)."], video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "acn_s26_q1g", qGroup: "Q.1", label: "Q.1 (g)", marks: 2, unit: "U1", topicId: "acn_u1_t1", prompt: "State the concept of fragmentation in IPv4.", answer: ["Dividing IP datagram exceeding link MTU into smaller fragments using Identification, Flags (DF/MF), and Fragment Offset. Reassembled ONLY at destination."], video: { url: "https://www.youtube.com/watch?v=YKJn6Ba6D0k", label: "Exact Topic Lecture", match: "exact" } },
        { id: "acn_s26_q2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U5", topicId: "acn_u5_t1", prompt: "Explain working of TLS along with its applications.", answer: ["TLS Handshake (ClientHello, ServerHello+Cert, Pre-Master Secret) + TLS Record (HMAC + AES-GCM). Apps: HTTPS (443), SMTPS, FTPS."], video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "acn_w25",
      type: "pyq",
      title: "MSBTE Winter 2025 (Actual PYQ)",
      subtitle: "Official Solved Paper • 315321",
      questions: [
        { id: "acn_w25_q1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 4, unit: "U1", topicId: "acn_u1_t1", prompt: "Compare IPv4 and IPv6 (Any four points).", answer: ["32-bit vs 128-bit; Dotted decimal vs Hex colon; 20-60B vs 40B fixed header; Optional vs Built-in IPSec."], video: { url: "https://www.youtube.com/watch?v=XK7bYDsCdqE", label: "Exact Topic Lecture", match: "exact" } },
        { id: "acn_w25_q2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U3", topicId: "acn_u3_t1", prompt: "Compare TCP and UDP.", answer: ["Connection-oriented vs Connectionless; Reliable/ordered vs Unreliable; 20-60B header vs 8B header."], video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "acn_p1",
      type: "practice",
      title: "Practice Paper 1 (Super 25 High-Yield)",
      subtitle: "70 Marks Model Paper • Routing & Transport Focus",
      questions: [
        { id: "acn_p1_q1", qGroup: "Q.1", label: "Q.1 (a)", marks: 4, unit: "U1", topicId: "acn_u1_t2", prompt: "Explain ARP vs RARP.", answer: ["ARP: 32-bit IP -> 48-bit MAC.", "RARP: MAC -> IP for diskless workstations."], video: { url: "https://www.youtube.com/watch?v=2XILzZbVfDk", label: "Exact Topic Lecture", match: "exact" } },
        { id: "acn_p1_q2", qGroup: "Q.2", label: "Q.2 (a)", marks: 6, unit: "U2", topicId: "acn_u2_t1", prompt: "Differentiate DVR and LSR routing protocols.", answer: ["Bellman-Ford vs Dijkstra SPF; Neighbors only vs Full map; Slow vs Fast convergence."], video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "acn_p2",
      type: "practice",
      title: "Practice Paper 2 (Application & Security)",
      subtitle: "70 Marks Model Paper • DNS, SMTP/IMAP, SDN & TLS",
      questions: [
        { id: "acn_p2_q1", qGroup: "Q.1", label: "Q.1 (a)", marks: 4, unit: "U4", topicId: "acn_u4_t1", prompt: "Compare SMTP, POP3, and IMAP.", answer: ["SMTP (25) pushes mail; POP3 (110) downloads & deletes; IMAP (143) syncs on server."], video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "acn_p3",
      type: "practice",
      title: "Practice Paper 3 (Full Revision)",
      subtitle: "70 Marks Model Paper • Subnetting, OSPF, TCP 3-Way Handshake",
      questions: [
        { id: "acn_p3_q1", qGroup: "Q.1", label: "Q.1 (a)", marks: 6, unit: "U3", topicId: "acn_u3_t1", prompt: "Draw and explain TCP 3-Way Handshake.", answer: ["1. Client SYN -> 2. Server SYN+ACK -> 3. Client ACK."], video: { url: "https://www.youtube.com/watch?v=eV8Uidf3MWA", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    }
  ],

  quizzes: [
    {
      id: "acn_q1",
      unit: "ALL",
      title: "ACN Quick Diagnostic (All 5 Units)",
      questions: [
        { id: "acn_qz1", unit: "U1", topicId: "acn_u1_t1", q: "What is the fixed base header size of IPv6?", options: ["20 bytes", "32 bytes", "40 bytes", "60 bytes"], ans: 2, explain: "IPv6 has a fixed 40-byte base header." },
        { id: "acn_qz2", unit: "U2", topicId: "acn_u2_t1", q: "Which algorithm does OSPF use?", options: ["Bellman-Ford", "Dijkstra SPF", "Path Vector", "Flooding"], ans: 1, explain: "OSPF is a Link-State protocol using Dijkstra's Shortest Path First (SPF)." },
        { id: "acn_qz3", unit: "U3", topicId: "acn_u3_t1", q: "What is the fixed header size of UDP?", options: ["8 bytes", "16 bytes", "20 bytes", "40 bytes"], ans: 0, explain: "UDP has a fixed 8-byte header." },
        { id: "acn_qz4", unit: "U4", topicId: "acn_u4_t1", q: "Which ports does FTP use for Control and Data?", options: ["20 & 21", "25 & 110", "80 & 443", "53 & 67"], ans: 0, explain: "FTP uses Port 21 for Control and Port 20 for Data." },
        { id: "acn_qz5", unit: "U5", topicId: "acn_u5_t1", q: "Which protocol connects SDN Control Plane to Data Plane?", options: ["BGP", "OpenFlow", "OSPF", "ARP"], ans: 1, explain: "OpenFlow is the southbound protocol between SDN Controller and switches." }
      ]
    }
  ]
};
