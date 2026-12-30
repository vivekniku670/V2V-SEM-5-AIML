(function () {
  window.MSBTE_DATA = window.MSBTE_DATA || {};
  window.MSBTE_DATA.subjects = window.MSBTE_DATA.subjects || {};
  window.MSBTE_DATA.subjects["315325"] = window.MSBTE_DATA.subjects["315325"] || {};

  window.MSBTE_DATA.subjects["315325"].imps = [
    {
      id: "clc_imp_1",
      unit: "U1",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated twice in Super 32 (Q4 & Q6 Overlap)",
      tags: ["Super 32", "Repeated in Super 32", "High Priority"],
      question: "Explain and compare the various Cloud Delivery Models (IaaS, PaaS, SaaS) based on their characteristics.",
      answer: [
        "IaaS (Infrastructure as a Service): Rents virtualized computing hardware (VMs, storage, networks) over the internet. The provider manages physical hardware and virtualization while the user controls the OS, apps, and data (Target: IT admins; Examples: AWS EC2, Azure VMs, GCE).",
        "PaaS (Platform as a Service): Delivers a complete hardware + OS + runtime platform to build, test, and deploy apps without server maintenance overhead. Users manage only application code and data (Target: Developers; Examples: Google App Engine, Azure App Service, AWS Elastic Beanstalk).",
        "SaaS (Software as a Service): Delivers ready-to-use software over a web browser on a subscription basis. The provider manages infrastructure, OS, runtime, and application code; users only configure and use the app (Target: End-users; Examples: Google Workspace, Microsoft 365, Salesforce, Zoom).",
        "Control vs Management Trade-off: User control decreases from High (IaaS) → Medium (PaaS) → Low (SaaS), while provider management responsibility increases in the exact opposite order."
      ],
      diagramTip: "Draw a 3-column stacked responsibility chart (IaaS, PaaS, SaaS) across layers: Hardware → Virtualization → OS → Runtime → Application & Data, shading 'Provider Managed' vs 'User Managed' for each model.",
      topicId: "clc_u1_t2",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "CLC Exam-Special Lecture (Cloud Platforms & Models)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_2",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated twice in Super 32 (Q16 & Q18 Overlap)",
      tags: ["Super 32", "Repeated in Super 32", "High Priority"],
      question: "Explain SLA Management, its objectives, and the phases of the SLA Life Cycle.",
      answer: [
        "SLA Management ensures cloud providers meet agreed performance targets (uptime, response time, security) and resolves violations transparently through defined Service Level Objectives (SLOs) and penalties.",
        "Phase 1 – Service Definition & Creation: Establish baseline service requirements, measurable KPIs, availability percentages, and security expectations.",
        "Phase 2 – SLA Negotiation: Provider and customer finalize service terms, SLO thresholds, support response times, and penalty/credit clauses.",
        "Phase 3 – SLA Implementation & Monitoring: Deploy services with automated monitoring tools to continuously track latency, uptime, and compliance reports.",
        "Phase 4 – SLA Review, Re-Negotiation & Termination: Periodically audit SLA effectiveness, update terms for changing business needs, or formally terminate/renew the contract."
      ],
      formula: "SLA Life Cycle: Service Definition → Negotiation → Implementation → Monitoring & Reporting → Review / Termination",
      diagramTip: "Draw a 5-stage circular flow diagram showing Creation/Definition → Negotiation → Implementation → Monitoring & Enforcement → Review/Re-negotiation looping back.",
      topicId: "clc_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "CLC Exam-Special Lecture (Cloud Services & Unit 5)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_3",
      unit: "U1",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Super 32 VIMP 6-Mark Favorite (Diagram Question)",
      tags: ["Super 32", "VIMP 6-Mark", "High Priority"],
      question: "Describe the Architecture of Cloud Computing with a neat diagram.",
      answer: [
        "Front-End (Client Side): Consists of end-user devices (laptops, smartphones, thin clients), web browsers, and client applications used to interact with cloud services.",
        "Cloud Network (Internet): The high-speed communication backbone (Internet / Intranet / VPN) that securely connects front-end client interfaces to back-end cloud resources.",
        "Back-End (Cloud Provider Side): Houses the core layered stack—Application Layer, Service Layer (IaaS/PaaS/SaaS), Cloud Runtime, Storage Systems, Virtualization Layer, and Physical Infrastructure (servers & networking).",
        "Management & Security Modules: Span across all back-end layers to coordinate resource scheduling, load balancing, billing/metering, encryption, and access control."
      ],
      diagramTip: "Draw Front-End devices on the left connected via an 'Internet / Network' cloud symbol to a large Back-End box containing stacked layers (Application, Service, Storage, Virtualization, Infrastructure) flanked by vertical 'Management' and 'Security' sidebars.",
      topicId: "clc_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=TtX7GaIOEBk",
        label: "CLC Exam-Special Lecture (Core & Unit 2)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_4",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Super 32 VIMP 6-Mark Favorite (Process/Steps Question)",
      tags: ["Super 32", "VIMP 6-Mark", "High Priority"],
      question: "Explain the steps involved in Live VM Migration and state its advantages.",
      answer: [
        "Pre-Migration & Reservation: Select an eligible destination physical host, verify hardware/network compatibility, and reserve required CPU and RAM capacity on the target host.",
        "Iterative Memory Transfer (Pre-Copy): Copy VM memory pages from source to destination while the VM keeps running; repeatedly re-transfer modified ('dirty') pages over multiple rounds.",
        "Stop-and-Copy: Briefly pause the VM on the source host to transfer the final small set of remaining dirty memory pages, CPU registers, and device states.",
        "Commit, Activation & Completion: Resume VM execution on the destination host, update network routing (ARP broadcast) so traffic redirects seamlessly, and release source host resources.",
        "Key Advantages: Near-zero service downtime during hardware maintenance, dynamic load balancing across hosts, fault tolerance, and energy savings via server consolidation."
      ],
      formula: "Pre-Migration → Reservation → Iterative Pre-Copy → Stop-and-Copy → Commit & Activation → Source Cleanup",
      diagramTip: "Draw a timeline showing Source Host (VM running) → parallel Memory Copy arrows → brief Downtime Pause (Stop-and-Copy) → Destination Host (VM active) with network switch redirect.",
      topicId: "clc_u2_t2",
      video: {
        url: "https://www.youtube.com/watch?v=TtX7GaIOEBk",
        label: "Unit 2: Virtualization & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_5",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Super 32 VIMP 6-Mark Favorite + Overlaps Q8–Q10",
      tags: ["Super 32", "VIMP 6-Mark", "Overlap in Super 32"],
      question: "Explain Xen Architecture and Guest Operating System Management with a neat diagram.",
      answer: [
        "Xen Hypervisor (Microkernel): An open-source Type-1 bare-metal hypervisor running directly on physical hardware; handles low-level CPU scheduling, memory partitioning, and interrupt routing.",
        "Domain 0 (Dom0): A privileged control VM that boots first, holds native physical device drivers (backend drivers), and runs the management toolstack to create, configure, and monitor guest VMs.",
        "Domain U (DomU): Unprivileged guest VMs running isolated user operating systems and applications; they have no direct hardware access and send I/O requests to Dom0 via frontend drivers.",
        "Guest OS Management: Xen supports both Para-Virtualization (modified guest OS communicating via fast hypercalls) and Hardware-Assisted Virtualization (HVM for unmodified OS like Windows)."
      ],
      diagramTip: "Draw 3 horizontal tiers: Physical Hardware at the bottom → Xen Hypervisor above it → split top tier with 'Dom0 (Control Toolstack + Native/Backend Drivers)' on the left and multiple 'DomU Guest VMs (Frontend Drivers + User Apps)' on the right.",
      topicId: "clc_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=TtX7GaIOEBk",
        label: "Unit 2: Virtualization & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_6",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Super 32 VIMP 6-Mark Favorite + Overlaps Q12",
      tags: ["Super 32", "VIMP 6-Mark", "Overlap in Super 32"],
      question: "Explain the Architecture and Working of GFS (Google File System).",
      answer: [
        "Master-Slave Architecture: A GFS cluster contains a single Master Node and multiple commodity Linux Chunkservers accessed by many clients simultaneously.",
        "Master Node Role: Maintains all file system metadata (namespace, access control, filename-to-chunk mapping, and chunk locations) in memory for fast lookups without touching actual file data.",
        "Chunkservers Role: Store actual file data split into large fixed-size 64 MB chunks on local disks, each identified by a unique 64-bit chunk handle.",
        "Read/Write Workflow: The Client queries the Master for chunk locations (control path), caches the metadata, and then reads or writes data directly from/to the nearest Chunkserver (data path) to avoid Master bottlenecks.",
        "Fault Tolerance: Achieves high reliability through 3-way chunk replication across different servers, periodic heartbeat messages to detect failures, and 64 KB block checksums to verify data integrity."
      ],
      formula: "GFS Fixed Chunk Size = 64 MB | Default Replication Factor = 3x",
      diagramTip: "Draw a Client box sending 'Metadata Query' arrows to a Single GFS Master at the top, and thick 'Direct Data Transfer (64 MB Chunks)' arrows directly to 3 Chunkserver boxes at the bottom.",
      topicId: "clc_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=IxsZM0zNdgg",
        label: "Unit 3: Cloud Storage & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_7",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Super 32 VIMP 6-Mark Favorite + Overlaps Q20 & Q24",
      tags: ["Super 32", "VIMP 6-Mark", "Overlap in Super 32"],
      question: "Explain Security and Privacy aspects and requirements in Cloud Computing.",
      answer: [
        "CIA Triad – Confidentiality & Integrity: Protect data from unauthorized access using encryption (at rest & in transit) and IAM; guarantee data is untampered using cryptographic hashes, checksums, and digital signatures.",
        "CIA Triad – Availability: Maintain continuous service uptime using multi-zone redundancy, automated failover, backups, and DDoS mitigation.",
        "Authentication & Access Control: Enforce Multi-Factor Authentication (MFA), Role-Based Access Control (RBAC), and the Principle of Least Privilege to prevent insider and credential attacks.",
        "Compliance & Legal Governance: Ensure data residency and privacy adhere to regulatory frameworks such as GDPR, HIPAA, and ISO 27001.",
        "Shared Responsibility Model: The CSP secures 'security OF the cloud' (physical data centers, host hardware, hypervisor), while the customer secures 'security IN the cloud' (user data, guest OS patching, IAM policies, and apps)."
      ],
      diagramTip: "Draw the CIA Triad triangle (Confidentiality, Integrity, Availability) alongside a 2-tier Shared Responsibility split showing 'Customer (Data, Apps, IAM)' over 'Cloud Provider (Hardware, Network, Physical Facilities)'.",
      topicId: "clc_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=IxsZM0zNdgg",
        label: "CLC Exam-Special Lecture (Storage & Security Context)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_8",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Super 32 VIMP 6-Mark Favorite (Diagram Question)",
      tags: ["Super 32", "VIMP 6-Mark", "High Priority"],
      question: "Explain Federated Cloud Computing with a neat diagram.",
      answer: [
        "Definition: Federated Cloud Computing interconnects multiple independent public, private, and community cloud environments to share compute and storage resources through standardized interfaces.",
        "Core Components: Consists of a Cloud Broker / Federation Manager (matches requests to providers), Interconnection Network, Standardized Service APIs, and Federated Identity & Security Management (SSO).",
        "Cloud Bursting & Scalability: When a local private cloud reaches peak load, excess workloads automatically overflow to partnered federated clouds without service disruption.",
        "Key Benefits: Prevents vendor lock-in, improves geographic reach and disaster recovery, lowers cost via resource sharing, and maintains consistent SLA compliance across providers."
      ],
      diagramTip: "Draw a central 'Cloud Broker / Federation Manager' (with Identity & SLA Management) connected by bidirectional API links to Cloud Provider A, Cloud Provider B, and Cloud Provider C below, with Cloud Users on top.",
      topicId: "clc_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "CLC Exam-Special Lecture (Cloud Services & Unit 5)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_9",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "High Priority in Super 32 + Overlaps Q3 & Q7",
      tags: ["Super 32", "High Priority", "Overlap in Super 32"],
      question: "List the characteristics of Cloud Computing and explain them briefly.",
      answer: [
        "On-Demand Self-Service: Users can automatically provision computing resources (servers, storage, VMs) via a web console or API without human intervention from the CSP.",
        "Broad Network Access: Cloud capabilities are available over the network and accessible from heterogeneous client devices (laptops, smartphones, tablets) anywhere.",
        "Resource Pooling: Provider resources are pooled in a multi-tenant model and dynamically assigned or reassigned across consumers based on demand.",
        "Rapid Elasticity (Scalability): Resources can scale up rapidly during traffic spikes and scale down automatically when demand drops, appearing virtually unlimited.",
        "Measured Service (Pay-as-You-Go): Resource consumption (CPU, storage, bandwidth) is automatically metered and billed transparently based on actual usage."
      ],
      topicId: "clc_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=TtX7GaIOEBk",
        label: "CLC Exam-Special Lecture (Core & Unit 2)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_10",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "High Priority in Super 32 + Overlaps Q9, Q10 & Q25",
      tags: ["Super 32", "High Priority", "Overlap in Super 32"],
      question: "Explain the core components of Virtualization.",
      answer: [
        "Host Machine: The underlying physical server hardware (CPU, RAM, NICs, disks) that provides raw compute power for the virtualized environment.",
        "Hypervisor (Virtual Machine Monitor – VMM): The core software layer that abstracts physical hardware, allocates resources dynamically, and enforces strict isolation between VMs.",
        "Guest Machine (Virtual Machine): An isolated software-based computer running its own Guest OS and applications independently on top of the hypervisor.",
        "Virtual Hardware & Virtual Storage/Network: Software-emulated components—vCPUs, virtual memory, virtual hard disks (VMDK/VHD), and virtual switches—coordinated by the virtualization layer."
      ],
      diagramTip: "Draw a 4-layer vertical stack from bottom to top: Physical Host Machine → Hypervisor (VMM) → Virtual Hardware (vCPU, vRAM, vNIC) → Multiple Guest VMs (each with Guest OS + Apps).",
      topicId: "clc_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=TtX7GaIOEBk",
        label: "Unit 2: Virtualization & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_11",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "High Priority in Super 32 + Overlaps Q8, Q9 & Q25",
      tags: ["Super 32", "High Priority", "Overlap in Super 32"],
      question: "What are the types of hardware-level virtualization? Compare Full Virtualization and Para-Virtualization.",
      answer: [
        "Full Virtualization: The hypervisor completely emulates the underlying physical hardware using binary translation or hardware assistance (Intel VT-x / AMD-V). The guest OS runs completely unmodified and is unaware it is virtualized.",
        "Para-Virtualization: The guest OS kernel is deliberately modified so it knows it runs in a virtual environment and communicates directly with the hypervisor via specialized 'hypercalls'.",
        "Performance vs Compatibility: Full virtualization supports any unmodified OS (Windows, Linux) with slightly higher emulation overhead; Para-virtualization eliminates translation overhead for higher I/O performance but requires open-source/modified OS kernels.",
        "Examples: Full Virtualization — VMware ESXi, Microsoft Hyper-V, Oracle VirtualBox; Para-Virtualization — Xen (PV mode), VMware with VMware Tools."
      ],
      topicId: "clc_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=TtX7GaIOEBk",
        label: "Unit 2: Virtualization & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_12",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "High Priority in Super 32 + Overlaps Q12 & Q14",
      tags: ["Super 32", "High Priority", "Overlap in Super 32"],
      question: "Write a short note on HDFS (Hadoop Distributed File System).",
      answer: [
        "Definition: HDFS is an open-source distributed file system (inspired by GFS) designed to store and process massive datasets reliably across clusters of low-cost commodity hardware.",
        "NameNode (Master): Manages the file system namespace, directory tree, permissions, and block-to-DataNode location metadata without storing actual user data.",
        "DataNodes (Slaves): Store actual file data split into large blocks (typically 128 MB or 256 MB), handle client read/write operations, and send periodic heartbeats and block reports to the NameNode.",
        "Key Features: Optimized for high-throughput batch processing (Write-Once, Read-Many), 3x default block replication for fault tolerance, automatic re-replication on node failure, and data locality (moving computation closer to data)."
      ],
      formula: "HDFS Default Block Size = 128 MB / 256 MB | Default Replication Factor = 3x",
      diagramTip: "Draw a Master NameNode managing metadata at top, connected to Rack 1 and Rack 2 containing DataNodes storing replicated 128 MB blocks (B1, B2, B3), with Client interacting for metadata and direct block reads.",
      topicId: "clc_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=IxsZM0zNdgg",
        label: "Unit 3: Cloud Storage & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_13",
      unit: "U4",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Direct Overlap with Q19 in Super 32",
      tags: ["Super 32", "Overlap in Super 32", "High Priority"],
      question: "Write a short note on Security and Governance Services in Cloud.",
      answer: [
        "Cloud Security Services: Preventative and detective technical controls that protect cloud workloads—including Identity & Access Management (IAM), Key Management Services (KMS) for encryption, cloud firewalls/WAF, and real-time threat detection (e.g., AWS GuardDuty).",
        "Cloud Governance Services: Policy frameworks and automated compliance tools that enforce organizational rules, resource tagging, cost budgets, and continuous auditing (e.g., AWS Config, Azure Policy).",
        "Risk & Audit Visibility: Governance logs every configuration change and API call to maintain audit trails for standards like ISO 27001, GDPR, and HIPAA.",
        "Key Distinction: Security services actively defend data and infrastructure against attacks, while Governance services ensure cloud usage remains compliant, accountable, and cost-controlled."
      ],
      topicId: "clc_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=IxsZM0zNdgg",
        label: "CLC Exam-Special Lecture (Storage & Security Context)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_14",
      unit: "U5",
      marks: 6,
      isRepeat: true,
      repeatInfo: "High Priority AWS Comparison in Super 32",
      tags: ["Super 32", "High Priority"],
      question: "Explain Amazon EC2 and Amazon S3 as cloud platform services.",
      answer: [
        "Amazon EC2 (Elastic Compute Cloud): An IaaS compute service that provides resizable virtual servers ('instances') in the cloud to host web applications, APIs, and heavy processing workloads with full OS control.",
        "EC2 Features: Supports Amazon Machine Images (AMIs), Auto Scaling, Elastic Load Balancing, security groups, and flexible pricing (On-Demand, Reserved, Spot instances).",
        "Amazon S3 (Simple Storage Service): A highly scalable object storage service that stores unstructured files (backups, media, logs, datasets) as objects inside named 'buckets' accessible via HTTP/HTTPS APIs.",
        "S3 Features: Offers extreme durability, automatic versioning, server-side encryption, and Lifecycle Rules to archive old files into lower-cost tiers.",
        "Core Difference: EC2 supplies elastic compute/processing power (virtual CPUs and RAM), whereas S3 supplies durable, serverless object storage."
      ],
      topicId: "clc_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "Unit 5: Cloud Platforms, IoT & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_15",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "High Priority Healthcare Case Study in Super 32",
      tags: ["Super 32", "High Priority"],
      question: "Explain ECG Analysis in Cloud and its access in healthcare.",
      answer: [
        "Signal Acquisition & Transmission: Wearable ECG sensors continuously record a patient's cardiac electrical signals and transmit them wirelessly via a smartphone or mobile gateway to the cloud backend.",
        "Cloud Processing & Diagnosis: Scalable cloud servers run signal-filtering and anomaly-detection algorithms in real time to identify arrhythmias or irregular heartbeats.",
        "Remote Healthcare Access: Processed ECG waveforms, alerts, and historical trend dashboards are stored centrally so cardiologists and doctors can review reports remotely for telemedicine.",
        "Benefits & Security Precautions: Enables 24/7 continuous patient monitoring and lowers hospital load, while requiring strict end-to-end encryption, role-based access, and HIPAA privacy compliance."
      ],
      formula: "Wearable ECG Sensor → Mobile Gateway → Cloud Storage & Analysis Engine → Remote Doctor Dashboard",
      diagramTip: "Draw a 4-block horizontal pipeline: Patient with ECG Sensor → Smartphone Gateway (Bluetooth/4G) → Cloud Server (Storage + Arrhythmia Analysis) → Hospital/Doctor Portal.",
      topicId: "clc_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "Unit 5: Cloud Platforms, IoT & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_16",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Overlaps with GFS (Q14) & HDFS (Q15) in Super 32",
      tags: ["Super 32", "Overlap in Super 32"],
      question: "Write a short note on Cloud File System (CFS).",
      answer: [
        "Definition: A Cloud File System is a distributed storage architecture that stores, organizes, and serves files over the internet across multiple networked cloud servers as a single unified namespace.",
        "Core Architecture: Comprises a Client Interface (APIs/mount protocols), Metadata Server (tracks file locations and permissions), Storage Nodes (store data blocks), and Replication/Backup services.",
        "Key Features: Elastic scalability to petabytes, global anywhere access, fault tolerance via automatic multi-node replication, data consistency, and strong encryption/access control.",
        "Examples: Google File System (GFS), Hadoop Distributed File System (HDFS), Amazon EFS, and Azure Files."
      ],
      topicId: "clc_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=IxsZM0zNdgg",
        label: "Unit 3: Cloud Storage & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_17",
      unit: "U1",
      marks: 2,
      isRepeat: true,
      repeatInfo: "Direct Overlap with Q2 (Characteristic #1) in Super 32",
      tags: ["Super 32", "Overlap in Super 32"],
      question: "Write a short note on On-Demand Self-Service with respect to cloud characteristics.",
      answer: [
        "Definition: On-Demand Self-Service lets users automatically provision, configure, and release computing resources (VMs, storage, networks) whenever required without manual approval or human interaction from the CSP.",
        "How It Works: Users request resources through a self-service web portal or automated APIs, eliminating traditional multi-week hardware procurement and server installation delays.",
        "Practical Example: A developer instantly launching a new Linux virtual server (such as an AWS EC2 instance) from the cloud console within seconds and deleting it once testing finishes."
      ],
      topicId: "clc_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=TtX7GaIOEBk",
        label: "CLC Exam-Special Lecture (Core & Unit 2)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_18",
      unit: "U1",
      marks: 2,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 1)",
      tags: ["Super 32", "Unit 1 Foundation"],
      question: "Define the term Cloud Computing and explain in brief what it is about.",
      answer: [
        "Definition: Cloud Computing is the on-demand delivery of IT resources—servers, storage, databases, networking, software, and analytics—over the internet ('the cloud') instead of owning local computers or private data centers.",
        "How It Works: Infrastructure is owned, hosted, and maintained by Cloud Service Providers (CSPs) like AWS, Microsoft Azure, and Google Cloud on a pay-as-you-go rental model.",
        "Core Value & Examples: Combines on-demand self-service, resource pooling, rapid elasticity, and measured service; everyday examples include Google Drive, Gmail, and Netflix."
      ],
      topicId: "clc_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=TtX7GaIOEBk",
        label: "CLC Exam-Special Lecture (Core & Unit 2)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_19",
      unit: "U1",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 1)",
      tags: ["Super 32", "Unit 1 Core"],
      question: "Explain the cost benefits of Cloud Computing.",
      answer: [
        "Reduced Capital Expenditure (CapEx): Converts heavy upfront hardware/server purchases into predictable Operational Expenditure (OpEx).",
        "Pay-as-You-Go Pricing: Organizations pay strictly for consumed compute hours, storage gigabytes, and bandwidth rather than over-provisioned idle servers.",
        "Lower Maintenance & Staffing Cost: The CSP handles hardware repairs, cooling, power, upgrades, and physical facility staffing.",
        "Elasticity & Higher Utilization: Auto-scaling prevents paying for idle off-peak capacity, while multi-tenant pooling and faster deployment lower overall project rollout costs."
      ],
      topicId: "clc_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=TtX7GaIOEBk",
        label: "CLC Exam-Special Lecture (Core & Unit 2)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_20",
      unit: "U2",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 2)",
      tags: ["Super 32", "Unit 2 Core"],
      question: "Explain the types of Virtualization and compare Type 1 vs Type 2 Hypervisors.",
      answer: [
        "Storage & Network Virtualization: Storage virtualization pools multiple physical disks into one logical storage pool; Network virtualization abstracts physical switches/routers into software-defined virtual networks and firewalls.",
        "Desktop & Application Virtualization: Desktop virtualization hosts user desktop environments centrally on remote servers (VDI); Application virtualization encapsulates apps away from the underlying OS.",
        "Type 1 Hypervisor (Bare-Metal): Installed directly on physical server hardware without a host OS, giving high performance and low overhead for data centers (Examples: VMware ESXi, Microsoft Hyper-V, Xen, KVM).",
        "Type 2 Hypervisor (Hosted): Installed as an application on top of an existing host OS (Windows/Linux), making it easy for testing/learning with slightly lower performance due to the extra OS layer (Examples: VMware Workstation, Oracle VirtualBox)."
      ],
      diagramTip: "Draw two side-by-side stacks: Type 1 (Hardware → Hypervisor → Guest VMs) vs Type 2 (Hardware → Host OS → Hypervisor → Guest VMs).",
      topicId: "clc_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=TtX7GaIOEBk",
        label: "Unit 2: Virtualization & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_21",
      unit: "U3",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 3)",
      tags: ["Super 32", "Unit 3 Core"],
      question: "Explain Virtual Data Centre (VDC) along with its core components and advantages.",
      answer: [
        "Definition: A Virtual Data Centre (VDC) is a software-defined, virtualized infrastructure environment that delivers compute, storage, networking, and security as a unified logical pool of cloud resources.",
        "Core Components: Virtual Machines (compute), Virtual Storage Pools (SAN/NAS abstraction), Virtual Networking (SDN switches, VLANs, virtual firewalls), Management & Orchestration layer, and Security Policy controls.",
        "Operational Agility: Resources can be provisioned, reconfigured, or scaled on demand through a central web console without physically wiring new servers.",
        "Key Advantages: Significant hardware and power savings, faster deployment, centralized control, and simplified snapshot-based backup and disaster recovery."
      ],
      diagramTip: "Draw a VDC boundary box containing Virtual Compute (VMs), Virtual Storage (SAN/NAS Pool), and Virtual Network (SDN/Firewall) managed by an Orchestration Layer on top of Physical Data Center Hardware.",
      topicId: "clc_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=IxsZM0zNdgg",
        label: "Unit 3: Cloud Storage & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_22",
      unit: "U4",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 4)",
      tags: ["Super 32", "Unit 4 Core"],
      question: "List and explain the types of SLA (Service Level Agreement).",
      answer: [
        "Customer-Based SLA: A customized agreement negotiated with one specific customer organization covering all cloud services that customer consumes under a single contract.",
        "Service-Based SLA: A standardized, uniform contract offered to all customers subscribing to a particular cloud service (e.g., a standard 99.9% uptime SLA for a cloud email or storage service).",
        "Multi-Level SLA: A hierarchical enterprise agreement split into three tiers—Corporate level (generic organization-wide rules), Customer level (group/department specifics), and Service level (specific application metrics)—to avoid duplication."
      ],
      topicId: "clc_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "CLC Exam-Special Lecture (Cloud Services & Unit 5)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_23",
      unit: "U4",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 4)",
      tags: ["Super 32", "Unit 4 Core"],
      question: "Describe the Identity Management Life Cycle.",
      answer: [
        "1. Identity Creation (Provisioning): Registering a new user's digital identity, issuing credentials, and assigning initial roles and least-privilege permissions.",
        "2. Identity Maintenance (Administration): Updating user roles, group memberships, or password policies whenever an employee changes departments or job duties.",
        "3. Authentication & Authorization: Continuously verifying user identity (passwords, MFA, SSO) and enforcing access permissions during active resource requests.",
        "4. Auditing & De-Provisioning (Revocation): Logging access events for compliance audits and immediately revoking/deleting credentials when a user leaves to eliminate orphaned account risks."
      ],
      formula: "Provisioning → Maintenance → Authentication & Authorization → Auditing → De-Provisioning",
      diagramTip: "Draw a 5-step sequential/circular lifecycle diagram connecting Provisioning → Maintenance → Authentication/Authorization → Auditing → De-Provisioning.",
      topicId: "clc_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=IxsZM0zNdgg",
        label: "CLC Exam-Special Lecture (Storage & Security Context)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_24",
      unit: "U4",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 4)",
      tags: ["Super 32", "Unit 4 Core"],
      question: "How can you securely delete data in the Cloud? Explain the methods.",
      answer: [
        "Cryptographic Erasure (Crypto-Shredding): Encrypt stored cloud data and permanently destroy the associated encryption keys in KMS, rendering all ciphertext and backups immediately unreadable.",
        "Overwriting (Data Sanitization): Repeatedly write random bit patterns (zeros/ones) over allocated block storage sectors so residual magnetic/flash data cannot be recovered.",
        "File Shredding APIs: Use provider-native secure deletion APIs to permanently purge objects, replicas, and version metadata across distributed storage nodes.",
        "Data Lifecycle Management (DLM): Configure automated retention and expiry policies that systematically purge outdated data once legal or business retention windows close."
      ],
      topicId: "clc_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=IxsZM0zNdgg",
        label: "CLC Exam-Special Lecture (Storage & Security Context)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_25",
      unit: "U4",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 4 — Sub-topic of Q19)",
      tags: ["Super 32", "Unit 4 Core"],
      question: "Write a short note on Server-Side Encryption (SSE).",
      answer: [
        "Definition: Server-Side Encryption (SSE) is a data-at-rest security mechanism where the cloud storage provider automatically encrypts data upon upload to disk and transparently decrypts it when authorized users retrieve it.",
        "SSE-S3 (Provider-Managed Keys): The cloud provider automatically generates, rotates, and manages all master encryption keys with minimal user configuration.",
        "SSE-CMK / SSE-KMS (Customer-Managed Keys via KMS): Encryption keys are created and controlled by the customer inside a Key Management Service, offering detailed audit logs and access policies.",
        "SSE-C (Customer-Provided Keys): The customer manages keys entirely outside the cloud and supplies the encryption key with every upload and download API request."
      ],
      topicId: "clc_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=IxsZM0zNdgg",
        label: "CLC Exam-Special Lecture (Storage & Security Context)",
        match: "unit"
      }
    },
    {
      id: "clc_imp_26",
      unit: "U5",
      marks: 6,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 5)",
      tags: ["Super 32", "Unit 5 Core"],
      question: "Explain CloudStack, OpenStack, and OpenNebula.",
      answer: [
        "Apache CloudStack: An open-source, turnkey IaaS cloud orchestration platform that manages large pools of compute, storage, and networking resources to build public or private clouds with a unified web UI.",
        "OpenStack: A widely used, modular open-source Cloud OS built from independent core services—Nova (compute), Neutron (networking), Cinder/Swift (block & object storage), and Keystone (identity/IAM).",
        "OpenNebula: A lightweight open-source cloud management toolkit focused on managing enterprise virtualized data centers, private clouds, and seamless hybrid cloud bursting.",
        "Comparison Summary: CloudStack prioritizes easy deployment, OpenStack provides deep enterprise modularity and ecosystem support, and OpenNebula excels at lightweight private/hybrid data center management."
      ],
      topicId: "clc_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "Unit 5: Cloud Platforms, IoT & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_27",
      unit: "U5",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 5)",
      tags: ["Super 32", "Unit 5 Core"],
      question: "Explain Google App Engine (GAE) and its role as a cloud platform.",
      answer: [
        "Definition: Google App Engine (GAE) is a fully managed Platform as a Service (PaaS) on Google Cloud that lets developers build, host, and scale web and mobile backend applications without managing servers.",
        "Core Role: Abstracts away OS patching, load balancing, and server provisioning so developers focus purely on writing application logic.",
        "Key Features: Automatic horizontal scaling based on traffic, multi-language runtime support (Python, Java, Node.js, Go, PHP), traffic splitting/versioning, and built-in monitoring and logging."
      ],
      topicId: "clc_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "Unit 5: Cloud Platforms, IoT & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_28",
      unit: "U5",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 5)",
      tags: ["Super 32", "Unit 5 Core"],
      question: "Explain the enabling technologies of IoT: RFID, Sensor Networks, ZigBee, and GPS.",
      answer: [
        "RFID (Radio Frequency Identification): Uses electromagnetic radio waves between passive/active tags and readers to automatically identify, track, and manage physical objects in supply chains and inventory.",
        "Sensor Networks (WSN): Interconnected spatially distributed sensor nodes that monitor real-world environmental parameters like temperature, humidity, pressure, and motion.",
        "ZigBee: A low-power, low-data-rate, short-range wireless mesh networking protocol based on IEEE 802.15.4, ideal for battery-powered smart home and industrial IoT devices.",
        "GPS (Global Positioning System): A satellite-based navigation system providing accurate real-time geolocation coordinates, speed, and time synchronization for connected vehicles and asset trackers."
      ],
      topicId: "clc_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "Unit 5: Cloud Platforms, IoT & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_29",
      unit: "U5",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 5)",
      tags: ["Super 32", "Unit 5 Core"],
      question: "Explain CRM and ERP as cloud-based business and consumer applications.",
      answer: [
        "Cloud CRM (Customer Relationship Management): A SaaS application that centralizes customer profiles, sales pipelines, marketing campaigns, and support tickets for real-time team collaboration (Examples: Salesforce, SAP CRM Cloud).",
        "Cloud ERP (Enterprise Resource Planning): An integrated cloud suite unifying core back-office business processes—finance, accounting, HR, procurement, and inventory—into one shared database (Examples: SAP S/4HANA Cloud, Oracle Fusion).",
        "Cloud Advantages for Both: Eliminates heavy on-premise server costs, enables anywhere browser/mobile access, delivers automatic vendor updates, and scales smoothly as company headcount grows."
      ],
      topicId: "clc_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "Unit 5: Cloud Platforms, IoT & Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "clc_imp_30",
      unit: "U5",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 32 Core IMP (Unit 5)",
      tags: ["Super 32", "Unit 5 Core"],
      question: "Explain Ubiquitous Computing and the role of Cloud Computing in supporting it.",
      answer: [
        "Meaning: Ubiquitous (pervasive) computing embeds microprocessors and connectivity seamlessly into everyday objects—wearables, smart appliances, vehicles, and sensors—so computing works quietly in the background anywhere, anytime.",
        "Cloud Storage & Big Data Role: Everyday edge devices have limited memory and battery; the cloud provides centralized, virtually unlimited storage and high-speed big data analytics for continuous sensor streams.",
        "Context-Aware Services & Edge Backend: Cloud infrastructure coordinates real-time context-aware intelligence, synchronizes state across devices, and acts as the scalable backend supporting edge/fog computing nodes."
      ],
      topicId: "clc_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=elULe57pJ9I",
        label: "Unit 5: Cloud Platforms, IoT & Exam-Special Lecture",
        match: "unit"
      }
    }
  ];
})();
