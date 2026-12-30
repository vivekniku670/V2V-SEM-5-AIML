/* ==========================================================================
   315325 — Cloud Computing (CLC)
   MSBTE Sem 5 AIML ('K' Scheme) — 100% Grounded in NotebookLM + V2V Catalog
   ========================================================================== */

window.MSBTE_DATA.subjects["315325"] = {
  code: "315325",
  short: "CLC",
  name: "Cloud Computing",
  icon: "☁️",
  accent: "#0284c7",
  examPattern: "70 Marks Theory (3 Hrs) • 0 PYQs in NotebookLM • 2 Pre-Generated 70M Practice Papers",

  videos: [
    { id: "clc_maha", title: "Cloud Computing Full Maha Revision", url: "https://www.youtube.com/watch?v=elULe57pJ9I", duration: "Full", kind: "Maha Revision", scope: "All 5 Units" },
    { id: "clc_u1", title: "CLC Unit 1: Cloud Basics & Delivery Models", url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", duration: "Unit", kind: "Unit Lecture", scope: "Unit I" },
    { id: "clc_u2", title: "CLC Unit 2: Virtualization & Hypervisors", url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", duration: "Unit", kind: "Unit Lecture", scope: "Unit II" },
    { id: "clc_u3", title: "CLC Unit 3: Cloud File Systems (GFS, HDFS, VDC)", url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", duration: "Unit", kind: "Unit Lecture", scope: "Unit III" },
    { id: "clc_u4", title: "CLC Unit 4: SLA, Security & Identity Management", url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", duration: "Unit", kind: "Unit Lecture", scope: "Unit IV" },
    { id: "clc_u5", title: "CLC Unit 5: Cloud Platforms & IoT/Applications", url: "https://www.youtube.com/watch?v=elULe57pJ9I", duration: "Unit", kind: "Unit Lecture", scope: "Unit V" }
  ],

  units: [
    {
      id: "U1",
      num: 1,
      title: "Cloud Computing Fundamentals & Delivery Models",
      marks: 14,
      topics: [
        {
          id: "clc_u1_t1",
          title: "Cloud Characteristics & Architecture",
          badges: ["imp", "fav"],
          marks: 6,
          analogy: "Cloud computing is like electricity from a power grid: you don't buy a generator (server); you just plug in, use what you need, and pay the monthly meter bill.",
          svg: `<svg viewBox="0 0 360 105" width="100%" height="105" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="25" width="95" height="55" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="59" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">Front-End</text>
            <text x="59" y="65" text-anchor="middle" font-size="8.5" fill="#0369a1">Browser / App</text>
            <line x1="107" y1="52" x2="145" y2="52" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>
            <rect x="145" y="25" width="70" height="55" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="180" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Internet</text>
            <line x1="215" y1="52" x2="253" y2="52" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>
            <rect x="253" y="25" width="95" height="55" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="300" y="49" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Back-End</text>
            <text x="300" y="65" text-anchor="middle" font-size="8.5" fill="#166534">Servers + Storage</text>
          </svg>`,
          bullets: [
            "5 NIST Characteristics: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service.",
            "Architecture: Front-End (Client UI) <-> Internet <-> Back-End (Servers, Storage, Virtualization, Management/Security).",
            "Cost Benefits: Lower CapEx, Pay-as-you-go, zero hardware maintenance."
          ],
          tip: "Always list all 5 NIST characteristics for 4/6 marks.",
          video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "clc_u1_t2",
          title: "Cloud Delivery Models: IaaS, PaaS, SaaS",
          badges: ["imp", "repeat"],
          marks: 6,
          analogy: "Pizza analogy: IaaS = renting a kitchen; PaaS = ordering pizza dough & toppings to bake; SaaS = eating pizza delivered to your table.",
          svg: `<svg viewBox="0 0 360 105" width="100%" height="105" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="18" width="104" height="68" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="64" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">IaaS</text>
            <text x="64" y="58" text-anchor="middle" font-size="8.5" fill="#0369a1">VMs, Storage (EC2)</text>
            <rect x="128" y="18" width="104" height="68" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="180" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">PaaS</text>
            <text x="180" y="58" text-anchor="middle" font-size="8.5" fill="#5b21b6">Runtime (App Engine)</text>
            <rect x="244" y="18" width="104" height="68" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="296" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">SaaS</text>
            <text x="296" y="58" text-anchor="middle" font-size="8.5" fill="#166534">Ready Apps (Gmail)</text>
          </svg>`,
          bullets: [
            "IaaS: Virtual hardware (EC2, Azure VMs). User manages OS, apps, data.",
            "PaaS: Runtime platform (Google App Engine). Developer manages app code only.",
            "SaaS: Ready-to-use software (Google Workspace, Zoom). Provider manages everything."
          ],
          tip: "Draw a 3-column comparison table (Control, Provider Manages, Examples).",
          video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U2",
      num: 2,
      title: "Virtualization & Hypervisors",
      marks: 14,
      topics: [
        {
          id: "clc_u2_t1",
          title: "Hypervisors (Type 1 vs Type 2) & Xen Architecture",
          badges: ["imp", "fav"],
          marks: 6,
          analogy: "Type 1 Hypervisor is like a building's foundation (directly on hardware). Type 2 is like a tent pitched inside a room (runs on top of a Host OS).",
          svg: `<svg viewBox="0 0 360 105" width="100%" height="105" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="18" width="150" height="68" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="93" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Type 1 (Bare-Metal)</text>
            <text x="93" y="58" text-anchor="middle" font-size="8.5" fill="#166534">ESXi, Hyper-V, Xen, KVM</text>
            <rect x="192" y="18" width="150" height="68" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="267" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Type 2 (Hosted)</text>
            <text x="267" y="58" text-anchor="middle" font-size="8.5" fill="#92400e">VirtualBox, Workstation</text>
          </svg>`,
          bullets: [
            "Core Virtualization Components: Host Machine, Guest VM, Hypervisor (VMM), Virtual Hardware.",
            "Full Virtualization: Unmodified Guest OS (VMware ESXi). Para-Virtualization: Modified Guest OS using hypercalls (Xen).",
            "Xen Architecture: Hardware -> Xen Hypervisor -> Dom0 (privileged) + DomU (guest VMs)."
          ],
          tip: "In Xen diagram, clearly label Dom0 (backend drivers) and DomU (frontend drivers).",
          video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "clc_u2_t2",
          title: "Live VM Migration Steps",
          badges: ["imp"],
          marks: 4,
          analogy: "Moving a family to a new house while they are still living in it: pack most boxes first (Pre-Copy), move the last essentials quickly (Stop-and-Copy), then switch the address.",
          svg: `<svg viewBox="0 0 360 90" width="100%" height="90" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="25" width="75" height="40" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="47" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#0c4a6e">1. Pre-Mig</text>
            <rect x="98" y="25" width="75" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="135" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">2. Pre-Copy</text>
            <rect x="186" y="25" width="80" height="40" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="226" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#7f1d1d">3. Stop&amp;Copy</text>
            <rect x="279" y="25" width="71" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="314" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#14532d">4. Commit</text>
          </svg>`,
          bullets: [
            "1. Pre-Migration -> 2. Reservation -> 3. Pre-Copy (iterative memory transfer).",
            "4. Stop-and-Copy (brief pause) -> 5. Commit & Activation -> 6. Completion (free source)."
          ],
          tip: "List all 6 phases in exact sequence.",
          video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U3",
      num: 3,
      title: "Cloud File Systems & Virtual Data Centres",
      marks: 14,
      topics: [
        {
          id: "clc_u3_t1",
          title: "GFS, HDFS & Virtual Data Centre (VDC)",
          badges: ["imp", "fav"],
          marks: 6,
          analogy: "GFS/HDFS is like a library where the Librarian (Master/NameNode) knows which shelf holds each chapter (64MB/128MB chunks) stored across many bookshelves (Chunkservers/DataNodes).",
          svg: `<svg viewBox="0 0 360 105" width="100%" height="105" xmlns="http://www.w3.org/2000/svg">
            <rect x="115" y="10" width="130" height="34" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="180" y="31" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">Master / NameNode</text>
            <line x1="150" y1="44" x2="70" y2="66" stroke="#7c3aed" stroke-width="2"/>
            <line x1="210" y1="44" x2="290" y2="66" stroke="#7c3aed" stroke-width="2"/>
            <rect x="18" y="66" width="110" height="30" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="73" y="85" text-anchor="middle" font-size="9" font-weight="700" fill="#0c4a6e">Chunk / DataNode 1</text>
            <rect x="232" y="66" width="110" height="30" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="287" y="85" text-anchor="middle" font-size="9" font-weight="700" fill="#0c4a6e">Chunk / DataNode 2</text>
          </svg>`,
          bullets: [
            "GFS: Single Master (metadata) + Chunkservers (64MB chunks, 3-way replication).",
            "HDFS: NameNode (metadata) + DataNodes (128MB/256MB blocks, 3x replication).",
            "VDC: Virtualized compute, storage (SAN/NAS), networking (SDN), and security pool."
          ],
          tip: "Mention 64MB chunks for GFS and 128MB/256MB blocks for HDFS.",
          video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U4",
      num: 4,
      title: "SLA Management, Security & Identity",
      marks: 14,
      topics: [
        {
          id: "clc_u4_t1",
          title: "SLA Types, Life Cycle & Federated Cloud",
          badges: ["imp"],
          marks: 4,
          analogy: "SLA is like a pizza delivery guarantee: 'Delivered in 30 mins or it's free' — it defines uptime, metrics, and penalties.",
          svg: `<svg viewBox="0 0 360 90" width="100%" height="90" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="25" width="76" height="40" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="48" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#0c4a6e">Define</text>
            <rect x="98" y="25" width="76" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="136" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">Negotiate</text>
            <rect x="186" y="25" width="76" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="224" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#14532d">Monitor</text>
            <rect x="274" y="25" width="76" height="40" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="312" y="49" text-anchor="middle" font-size="9" font-weight="700" fill="#4c1d95">Review</text>
          </svg>`,
          bullets: [
            "3 SLA Types: Customer-Based, Service-Based, Multi-Level SLA.",
            "SLA Life Cycle: Definition -> Negotiation -> Implementation -> Monitoring -> Review.",
            "Federated Cloud: Interconnects multiple independent clouds via a Cloud Broker."
          ],
          tip: "Draw the Cloud Broker in the center for Federated Cloud.",
          video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "clc_u4_t2",
          title: "Cloud Security (CIA), SSE & Identity Life Cycle",
          badges: ["imp", "repeat"],
          marks: 6,
          analogy: "Shared Responsibility: Cloud provider locks the building doors (hardware); you lock your apartment door (your data, passwords, and OS).",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="15" y="20" width="100" height="55" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="65" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">Confidentiality</text>
            <text x="65" y="61" text-anchor="middle" font-size="8.5" fill="#991b1b">Encryption, IAM</text>
            <rect x="130" y="20" width="100" height="55" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="180" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Integrity</text>
            <text x="180" y="61" text-anchor="middle" font-size="8.5" fill="#92400e">Hashes, Signatures</text>
            <rect x="245" y="20" width="100" height="55" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="295" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Availability</text>
            <text x="295" y="61" text-anchor="middle" font-size="8.5" fill="#166534">Redundancy, Failover</text>
          </svg>`,
          bullets: [
            "CIA Triad: Confidentiality (Encryption/IAM), Integrity (Hashes), Availability (Failover).",
            "Server-Side Encryption (SSE): SSE-S3 (provider keys), SSE-CMK (KMS), SSE-C (customer key).",
            "Secure Data Deletion: Cryptographic Erasure (destroy KMS key), Overwriting, Shredding APIs."
          ],
          tip: "Always mention Cryptographic Erasure for secure cloud deletion.",
          video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U5",
      num: 5,
      title: "Cloud Platforms, IoT & Applications",
      marks: 14,
      topics: [
        {
          id: "clc_u5_t1",
          title: "AWS EC2/S3, OpenStack & Google App Engine",
          badges: ["imp"],
          marks: 4,
          analogy: "EC2 is renting a computer's brain (CPU/RAM); S3 is renting an unlimited digital warehouse (buckets for files).",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="20" width="150" height="55" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="93" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Amazon EC2</text>
            <text x="93" y="60" text-anchor="middle" font-size="8.5" fill="#92400e">Elastic Compute (IaaS)</text>
            <rect x="192" y="20" width="150" height="55" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="267" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0c4a6e">Amazon S3</text>
            <text x="267" y="60" text-anchor="middle" font-size="8.5" fill="#0369a1">Object Buckets Storage</text>
          </svg>`,
          bullets: [
            "Amazon EC2: Elastic virtual compute instances (IaaS). Amazon S3: Scalable object storage in buckets.",
            "OpenStack: Modular open-source cloud OS (Nova=compute, Neutron=network, Cinder/Swift=storage, Keystone=IAM).",
            "Google App Engine: Fully managed PaaS with auto-scaling."
          ],
          tip: "Memorize OpenStack's 4 modules: Nova, Neutron, Cinder/Swift, Keystone.",
          video: { url: "https://www.youtube.com/watch?v=elULe57pJ9I", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "clc_u5_t2",
          title: "IoT Technologies, ECG in Cloud & CRM/ERP",
          badges: ["imp"],
          marks: 4,
          analogy: "IoT sensors (RFID, ZigBee, GPS) are the eyes and ears; the Cloud is the brain that stores and analyzes ECG or business data.",
          svg: `<svg viewBox="0 0 360 90" width="100%" height="90" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="25" width="76" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="48" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">RFID</text>
            <rect x="98" y="25" width="76" height="40" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="136" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Sensors</text>
            <rect x="186" y="25" width="76" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="224" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">ZigBee</text>
            <rect x="274" y="25" width="76" height="40" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="312" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">GPS</text>
          </svg>`,
          bullets: [
            "IoT Enablers: RFID (radio tracking), Sensor Networks, ZigBee (IEEE 802.15.4 low-power mesh), GPS.",
            "ECG in Cloud: Sensor -> Mobile Gateway -> Cloud Analysis (arrhythmia detection) -> Doctor.",
            "Cloud CRM (Salesforce) & Cloud ERP (SAP S/4HANA Cloud)."
          ],
          tip: "Mention IEEE 802.15.4 for ZigBee and HIPAA compliance for ECG.",
          video: { url: "https://www.youtube.com/watch?v=elULe57pJ9I", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    }
  ],

  imps: [
    { id: "clc_imp1", unit: "U1", marks: 4, tags: ["Super 25"], question: "List the Characteristics of Cloud Computing and Explain Them Briefly.", answer: ["1. On-Demand Self-Service: Automatic provisioning without human intervention.", "2. Broad Network Access: Accessible over internet from any device.", "3. Resource Pooling: Multi-tenant dynamic assignment.", "4. Rapid Elasticity: Scale up/down quickly.", "5. Measured Service: Pay-as-you-go metering."], topicId: "clc_u1_t1", video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp2", unit: "U1", marks: 6, tags: ["Super 25"], question: "Compare the Various Cloud Delivery Models (IaaS, PaaS, SaaS).", answer: ["IaaS: Virtual hardware (EC2). User controls OS, apps, data.", "PaaS: Runtime platform (App Engine). User controls app code.", "SaaS: Ready software (Gmail, Zoom). Provider manages everything."], topicId: "clc_u1_t2", video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp3", unit: "U1", marks: 6, tags: ["Super 25"], question: "Describe the Architecture of Cloud Computing with Neat Diagram.", answer: ["Front-End: Client devices, browsers, UI.", "Back-End: Servers, Storage, Virtualization, Application, Management/Security.", "Cloud Network (Internet): Connects Front-End to Back-End."], diagramTip: "Draw Front-End -> Internet Cloud -> Back-End stack.", topicId: "clc_u1_t1", video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp4", unit: "U2", marks: 4, tags: ["Super 25"], question: "Compare Type 1 (Bare-Metal) and Type 2 (Hosted) Hypervisors.", answer: ["Type 1: Installed directly on physical hardware; high performance (ESXi, Hyper-V, Xen, KVM).", "Type 2: Installed on top of a host OS; slightly lower performance (VirtualBox, VMware Workstation)."], topicId: "clc_u2_t1", video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp5", unit: "U2", marks: 4, tags: ["Super 25"], question: "Explain Steps Involved in Live VM Migration.", answer: ["1. Pre-Migration -> 2. Reservation -> 3. Memory Transfer (Pre-Copy) -> 4. Stop-and-Copy -> 5. Commit & Activation -> 6. Completion."], topicId: "clc_u2_t2", video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp6", unit: "U2", marks: 6, tags: ["Super 25"], question: "Explain Xen Architecture and Guest OS Management with a Neat Diagram.", answer: ["Open-source Type-1 hypervisor.", "Xen Hypervisor: Microkernel on hardware.", "Domain 0 (Dom0): Privileged management domain with backend drivers.", "Domain U (DomU): Unprivileged guest VMs with frontend drivers."], topicId: "clc_u2_t1", video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp7", unit: "U3", marks: 6, tags: ["Super 25"], question: "Explain the Architecture of GFS (Google File System) and HDFS.", answer: ["GFS: Single Master (metadata) + Chunkservers (64MB chunks, 3-way replication).", "HDFS: NameNode (metadata) + DataNodes (128MB/256MB blocks, 3x replication)."], topicId: "clc_u3_t1", video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp8", unit: "U4", marks: 4, tags: ["Super 25"], question: "List and Explain Types of SLA & SLA Life Cycle.", answer: ["Types: Customer-Based, Service-Based, Multi-Level SLA.", "Life Cycle: Definition -> Negotiation -> Implementation -> Monitoring -> Review."], topicId: "clc_u4_t1", video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp9", unit: "U4", marks: 6, tags: ["Super 25"], question: "Explain Security and Privacy aspects in Cloud (CIA + Shared Responsibility).", answer: ["Confidentiality (Encryption/IAM), Integrity (Hashes/Signatures), Availability (Redundancy/Failover).", "Shared Responsibility: CSP secures physical hardware; customer secures data, OS, and apps."], topicId: "clc_u4_t2", video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp10", unit: "U4", marks: 4, tags: ["Super 25"], question: "How Can You Securely Delete Data in Cloud?", answer: ["Cryptographic Erasure (destroy KMS keys), Overwriting (sanitization), File Shredding APIs, Data Lifecycle Management (DLM)."], topicId: "clc_u4_t2", video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp11", unit: "U5", marks: 4, tags: ["Super 25"], question: "Explain Amazon EC2 and Amazon S3 as cloud platform services.", answer: ["Amazon EC2: IaaS offering elastic virtual compute instances.", "Amazon S3: Object storage service storing files in buckets with high durability."], topicId: "clc_u5_t1", video: { url: "https://www.youtube.com/watch?v=elULe57pJ9I", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "clc_imp12", unit: "U5", marks: 4, tags: ["Super 25"], question: "Explain enabling technologies of IoT: RFID, Sensor Networks, ZigBee and GPS.", answer: ["RFID: Radio tracking.", "Sensor Networks: Detect temperature/motion.", "ZigBee: Low-power IEEE 802.15.4 mesh.", "GPS: Satellite location & timing."], topicId: "clc_u5_t2", video: { url: "https://www.youtube.com/watch?v=elULe57pJ9I", label: "Unit / Exam-Special Lecture", match: "unit" } }
  ],

  papers: [
    {
      id: "clc_p1",
      type: "practice",
      title: "Practice Paper 1 (MSBTE 70M Pattern)",
      subtitle: "Pre-generated from Cloud Computing Super 25/32 Bank",
      questions: [
        { id: "clc_p1_q1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U1", topicId: "clc_u1_t1", prompt: "Define Cloud Computing with two examples.", answer: ["On-demand delivery of computing resources over the internet on a pay-as-you-go basis. Examples: Google Drive, Netflix."], video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p1_q1b", qGroup: "Q.1", label: "Q.1 (b)", marks: 2, unit: "U2", topicId: "clc_u2_t1", prompt: "What is a Hypervisor (VMM)?", answer: ["Software layer that creates, manages, and isolates Virtual Machines on physical host hardware."], video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p1_q1c", qGroup: "Q.1", label: "Q.1 (c)", marks: 2, unit: "U4", topicId: "clc_u4_t2", prompt: "What is Server-Side Encryption (SSE)?", answer: ["Mechanism where the cloud provider automatically encrypts data at rest when received and decrypts it when retrieved."], video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p1_q2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U1", topicId: "clc_u1_t1", prompt: "List and explain the 5 Characteristics of Cloud Computing.", answer: ["On-Demand Self-Service, Broad Network Access, Resource Pooling, Rapid Elasticity, Measured Service."], video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p1_q2b", qGroup: "Q.2", label: "Q.2 (b)", marks: 4, unit: "U2", topicId: "clc_u2_t2", prompt: "Explain Steps Involved in Live VM Migration.", answer: ["Pre-Migration -> Reservation -> Pre-Copy -> Stop-and-Copy -> Commit & Activation -> Completion."], video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p1_q3a", qGroup: "Q.3", label: "Q.3 (a)", marks: 4, unit: "U4", topicId: "clc_u4_t1", prompt: "List and explain Types of SLA.", answer: ["Customer-Based SLA, Service-Based SLA, Multi-Level SLA."], video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p1_q3b", qGroup: "Q.3", label: "Q.3 (b)", marks: 4, unit: "U5", topicId: "clc_u5_t1", prompt: "Explain Amazon EC2 and Amazon S3.", answer: ["EC2: Elastic virtual compute instances (IaaS). S3: Scalable object storage in buckets."], video: { url: "https://www.youtube.com/watch?v=elULe57pJ9I", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p1_q4a", qGroup: "Q.4", label: "Q.4 (a)", marks: 6, unit: "U1", topicId: "clc_u1_t2", prompt: "Compare IaaS, PaaS, and SaaS.", answer: ["Compare User Control, Provider Manages, and Examples (EC2, App Engine, Gmail)."], video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p1_q5a", qGroup: "Q.5", label: "Q.5 (a)", marks: 6, unit: "U2", topicId: "clc_u2_t1", prompt: "Explain Xen Architecture with a neat diagram.", answer: ["Hardware -> Xen Hypervisor -> Dom0 (privileged management) + DomU (unprivileged guest VMs)."], video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p1_q6a", qGroup: "Q.6", label: "Q.6 (a)", marks: 6, unit: "U3", topicId: "clc_u3_t1", prompt: "Explain Architecture of GFS (Google File System).", answer: ["Single Master (metadata) + Chunkservers (64MB chunks, 3-way replication)."], video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "clc_p2",
      type: "practice",
      title: "Practice Paper 2 (Security, VDC & IoT Focus)",
      subtitle: "Covers Virtualization, HDFS, Security, OpenStack & IoT",
      questions: [
        { id: "clc_p2_q1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U1", topicId: "clc_u1_t1", prompt: "Write a short note on On-Demand Self-Service.", answer: ["Allows users to provision computing resources automatically via web portal/API without human approval."], video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p2_q2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U2", topicId: "clc_u2_t1", prompt: "Compare Full Virtualization and Para-Virtualization.", answer: ["Full: Unmodified Guest OS (ESXi). Para: Modified Guest OS using hypercalls (Xen)."], video: { url: "https://www.youtube.com/watch?v=TtX7GaIOEBk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p2_q3a", qGroup: "Q.3", label: "Q.3 (a)", marks: 4, unit: "U4", topicId: "clc_u4_t2", prompt: "How can you securely delete data in Cloud?", answer: ["Cryptographic Erasure (destroy KMS keys), Overwriting, File Shredding APIs, DLM."], video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p2_q4a", qGroup: "Q.4", label: "Q.4 (a)", marks: 4, unit: "U5", topicId: "clc_u5_t2", prompt: "Explain ECG Analysis in Cloud.", answer: ["ECG sensors -> Mobile Gateway -> Cloud processing (arrhythmia detection) -> Doctor remote review."], video: { url: "https://www.youtube.com/watch?v=elULe57pJ9I", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p2_q5a", qGroup: "Q.5", label: "Q.5 (a)", marks: 6, unit: "U4", topicId: "clc_u4_t2", prompt: "Explain Security and Privacy aspects in Cloud.", answer: ["CIA Triad (Confidentiality, Integrity, Availability) + Auth/RBAC + Shared Responsibility Model."], video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "clc_p2_q6a", qGroup: "Q.6", label: "Q.6 (a)", marks: 6, unit: "U3", topicId: "clc_u3_t1", prompt: "Explain Virtual Data Centre (VDC) and HDFS.", answer: ["VDC: Virtualized compute, storage, SDN, security pool.", "HDFS: NameNode + DataNodes (128MB/256MB blocks)."], video: { url: "https://www.youtube.com/watch?v=IxsZM0zNdgg", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    }
  ],

  quizzes: [
    {
      id: "clc_q1",
      unit: "ALL",
      title: "Cloud Computing Quick Diagnostic",
      questions: [
        { id: "clc_qz1", unit: "U1", topicId: "clc_u1_t2", q: "Google App Engine is an example of:", options: ["IaaS", "PaaS", "SaaS", "DaaS"], ans: 1, explain: "Google App Engine is a Platform as a Service (PaaS)." },
        { id: "clc_qz2", unit: "U2", topicId: "clc_u2_t1", q: "Which is a Type 1 (Bare-Metal) Hypervisor?", options: ["Oracle VirtualBox", "VMware Workstation", "VMware ESXi", "Docker"], ans: 2, explain: "VMware ESXi runs directly on physical hardware." },
        { id: "clc_qz3", unit: "U3", topicId: "clc_u3_t1", q: "In GFS, files are divided into fixed-size chunks of:", options: ["4 MB", "16 MB", "64 MB", "512 MB"], ans: 2, explain: "GFS stores data in 64 MB chunks with 3-way replication." },
        { id: "clc_qz4", unit: "U4", topicId: "clc_u4_t2", q: "Destroying encryption keys in KMS so data becomes unreadable is called:", options: ["Overwriting", "Cryptographic Erasure", "Sharding", "Pooling"], ans: 1, explain: "Cryptographic Erasure destroys the KMS key." },
        { id: "clc_qz5", unit: "U5", topicId: "clc_u5_t2", q: "ZigBee is based on which IEEE standard?", options: ["IEEE 802.11", "IEEE 802.15.4", "IEEE 802.3", "IEEE 802.16"], ans: 1, explain: "ZigBee is a low-power mesh protocol based on IEEE 802.15.4." }
      ]
    }
  ]
};
