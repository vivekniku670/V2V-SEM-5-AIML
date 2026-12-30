/* ==========================================================================
   315324 — Advanced Database Management System (ADBMS)
   MSBTE Sem 5 AIML ('K' Scheme) — 100% Grounded in NotebookLM + V2V Catalog
   ========================================================================== */

window.MSBTE_DATA.subjects["315324"] = {
  code: "315324",
  short: "ADBMS",
  name: "Advanced Database Management System",
  icon: "🗄️",
  accent: "#0d9488",
  examPattern: "70 Marks Theory (3 Hrs) • 0 PYQs in NotebookLM • 2 Pre-Generated 70M Practice Papers",

  videos: [
    { id: "adb_maha", title: "ADBMS Full Maha Revision", url: "https://www.youtube.com/watch?v=rKwrA2HNprE", duration: "Full", kind: "Maha Revision", scope: "All 5 Units" },
    { id: "adb_u1", title: "ADBMS Unit 1: Architecture & Concurrency Control", url: "https://www.youtube.com/watch?v=dYBryJX6-2A", duration: "Unit", kind: "Unit Lecture", scope: "Unit I" },
    { id: "adb_u2", title: "ADBMS Unit 2: Parallel & Distributed DB", url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk", duration: "Unit", kind: "Unit Lecture", scope: "Unit II" },
    { id: "adb_u3", title: "ADBMS Unit 3: Object-Based DB & XML", url: "https://www.youtube.com/watch?v=XbbZKhhGyVw", duration: "Unit", kind: "Unit Lecture", scope: "Unit III" },
    { id: "adb_u4", title: "ADBMS Unit 4: NoSQL & Big Data (MongoDB)", url: "https://www.youtube.com/watch?v=zfVbVNfoCSs", duration: "Unit", kind: "Unit Lecture", scope: "Unit IV" },
    { id: "adb_u5", title: "ADBMS Unit 5: Data Warehousing & Mining", url: "https://www.youtube.com/watch?v=mF9j6LHtRiw", duration: "Unit", kind: "Unit Lecture", scope: "Unit V" }
  ],

  units: [
    {
      id: "U1",
      num: 1,
      title: "Database Architecture & Concurrency Control",
      marks: 14,
      topics: [
        {
          id: "adb_u1_t1",
          title: "Client-Server Database Architectures (1-Tier, 2-Tier, 3-Tier)",
          badges: ["imp", "fav"],
          marks: 6,
          analogy: "1-Tier is cooking and eating in one tiny room. 2-Tier is ordering at a counter directly from the kitchen. 3-Tier is a restaurant: you (Client) -> Waiter (App Server) -> Kitchen (DB Server).",
          svg: `<svg viewBox="0 0 360 110" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="25" width="90" height="60" rx="10" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
            <text x="53" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">Tier 1: Client</text>
            <text x="53" y="68" text-anchor="middle" font-size="9" fill="#0f766e">Browser / UI</text>
            <line x1="98" y1="55" x2="132" y2="55" stroke="#0d9488" stroke-width="2"/>
            <rect x="135" y="25" width="90" height="60" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="180" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Tier 2: App</text>
            <text x="180" y="68" text-anchor="middle" font-size="9" fill="#0369a1">Business Logic</text>
            <line x1="225" y1="55" x2="259" y2="55" stroke="#0284c7" stroke-width="2"/>
            <rect x="262" y="25" width="90" height="60" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="307" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Tier 3: DB</text>
            <text x="307" y="68" text-anchor="middle" font-size="9" fill="#92400e">Data Storage</text>
          </svg>`,
          bullets: [
            "1-Tier: UI, logic, and database all run on one centralized machine.",
            "2-Tier: Fat client talks directly to the DB server using SQL.",
            "3-Tier: Presentation (Client) -> Application Server -> Database Server.",
            "3-Tier is best for web apps because it scales easily and hides DB from users."
          ],
          tip: "Always draw the 3 boxes (Client -> App Server -> DB Server) for 6 marks.",
          video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "adb_u1_t2",
          title: "Transactions, States & ACID Properties",
          badges: ["imp"],
          marks: 6,
          analogy: "Like a UPI transfer: either money leaves your account AND reaches your friend's account (Commit), or nothing happens at all (Rollback).",
          svg: `<svg viewBox="0 0 360 110" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="35" width="75" height="40" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="47" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Active</text>
            <line x1="85" y1="55" x2="120" y2="55" stroke="#475569" stroke-width="2"/>
            <rect x="122" y="35" width="105" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="174" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Partially Commit</text>
            <line x1="227" y1="55" x2="262" y2="55" stroke="#16a34a" stroke-width="2"/>
            <rect x="264" y="35" width="84" height="40" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="306" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Committed</text>
          </svg>`,
          bullets: [
            "A transaction is a single logical unit of work (begin -> read/write -> commit).",
            "States: Active -> Partially Committed -> Committed (or Failed -> Aborted).",
            "ACID: Atomicity (all or nothing), Consistency, Isolation, Durability."
          ],
          tip: "Mention begin_transaction, read_item, write_item, and commit operations.",
          video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "adb_u1_t3",
          title: "Concurrency Control: Locks, 2PL & Timestamps",
          badges: ["imp", "repeat"],
          marks: 6,
          analogy: "Shared Lock (S) is like reading a library book together. Exclusive Lock (X) is like taking the only pen to edit a form — nobody else can write until you're done.",
          svg: `<svg viewBox="0 0 360 105" width="100%" height="105" xmlns="http://www.w3.org/2000/svg">
            <rect x="15" y="20" width="150" height="65" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="90" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Growing Phase (2PL)</text>
            <text x="90" y="65" text-anchor="middle" font-size="9" fill="#166534">Acquire locks only, no release</text>
            <line x1="165" y1="52" x2="195" y2="52" stroke="#475569" stroke-width="2"/>
            <rect x="195" y="20" width="150" height="65" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="270" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Shrinking Phase (2PL)</text>
            <text x="270" y="65" text-anchor="middle" font-size="9" fill="#991b1b">Release locks only, no acquire</text>
          </svg>`,
          bullets: [
            "Shared Lock (S): Read-only; multiple transactions can hold it together.",
            "Exclusive Lock (X): Read + Write; only one transaction can hold it.",
            "Two-Phase Locking (2PL): Growing phase (acquire locks) then Shrinking phase (release locks).",
            "Timestamp Protocol: Orders transactions using system time (e.g. T1=0010, T2=0020)."
          ],
          tip: "Compare Shared vs Exclusive lock in a neat 2-column table.",
          video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U2",
      num: 2,
      title: "Parallel & Distributed Databases",
      marks: 14,
      topics: [
        {
          id: "adb_u2_t1",
          title: "Parallel Architectures: Shared Memory, Disk & Nothing",
          badges: ["imp", "fav"],
          marks: 6,
          analogy: "Shared Memory = roommates sharing 1 kitchen & 1 fridge. Shared Disk = own kitchens, 1 shared fridge. Shared Nothing = separate apartments connected by phone.",
          svg: `<svg viewBox="0 0 360 110" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="18" width="106" height="74" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="61" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Shared Memory</text>
            <text x="61" y="60" text-anchor="middle" font-size="8.5" fill="#0369a1">CPUs share RAM+Disk</text>
            <rect x="127" y="18" width="106" height="74" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="180" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Shared Disk</text>
            <text x="180" y="60" text-anchor="middle" font-size="8.5" fill="#92400e">Own RAM, Shared Disk</text>
            <rect x="246" y="18" width="106" height="74" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="299" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Shared Nothing</text>
            <text x="299" y="60" text-anchor="middle" font-size="8.5" fill="#166534">Own RAM + Own Disk</text>
          </svg>`,
          bullets: [
            "Shared Memory: Multiple CPUs share one global memory and disk.",
            "Shared Disk: Each CPU has private RAM, but all share common disk storage.",
            "Shared Nothing: Each node has its own CPU, RAM, and disk; best for massive scaling."
          ],
          tip: "Draw 3 mini block diagrams showing CPU, Memory (M), and Disk (D).",
          video: { url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "adb_u2_t2",
          title: "Speedup & Scaleup",
          badges: ["imp"],
          marks: 4,
          analogy: "Speedup: 4 workers finish 1 room 4x faster. Scaleup: 4 workers clean 4 rooms in the same time 1 worker cleans 1 room.",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="18" width="150" height="58" rx="10" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
            <text x="93" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">Speedup</text>
            <text x="93" y="60" text-anchor="middle" font-size="9" fill="#0f766e">Fixed task, more CPUs = faster</text>
            <rect x="192" y="18" width="150" height="58" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="267" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Scaleup</text>
            <text x="267" y="60" text-anchor="middle" font-size="9" fill="#5b21b6">Bigger task + more CPUs = same time</text>
          </svg>`,
          bullets: [
            "Speedup = Small system elapsed time / Large system elapsed time.",
            "Scaleup = Ability to keep response time constant when both data and hardware grow."
          ],
          formula: "Speedup = T_small / T_large",
          tip: "Write the Speedup formula clearly for full 4 marks.",
          video: { url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "adb_u2_t3",
          title: "DDBMS Architecture & Types (Homogeneous vs Heterogeneous)",
          badges: ["imp"],
          marks: 6,
          analogy: "Homogeneous DDBMS is like a McDonald's chain (same menu everywhere). Heterogeneous is a food court (different stalls speaking different languages, unified by one billing counter).",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="18" width="145" height="64" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="92" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Homogeneous</text>
            <text x="92" y="61" text-anchor="middle" font-size="9" fill="#0369a1">Same DBMS & Global Schema</text>
            <rect x="195" y="18" width="145" height="64" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="267" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Heterogeneous</text>
            <text x="267" y="61" text-anchor="middle" font-size="9" fill="#92400e">Different DBMS & Schemas</text>
          </svg>`,
          bullets: [
            "DDBMS manages geographically distributed databases transparently.",
            "Core components: Workstations, Communication Media, Transaction Processor (TP), Data Processor (DP).",
            "Homogeneous: all sites use the same DBMS software.",
            "Heterogeneous: sites use different DBMS/schemas (Federated vs Un-Federated)."
          ],
          tip: "Always list TP (Transaction Processor) and DP (Data Processor).",
          video: { url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U3",
      num: 3,
      title: "Object-Based Databases & XML",
      marks: 14,
      topics: [
        {
          id: "adb_u3_t1",
          title: "OODBMS vs ORDBMS & SQL Table Inheritance",
          badges: ["imp"],
          marks: 4,
          analogy: "OODBMS stores Java/Python objects directly. ORDBMS is a classic SQL table upgraded with object superpowers like inheritance.",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="18" width="145" height="64" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="92" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">OODBMS</text>
            <text x="92" y="61" text-anchor="middle" font-size="9" fill="#5b21b6">Pure OOP + Object IDs (OID)</text>
            <rect x="195" y="18" width="145" height="64" rx="10" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
            <text x="267" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">ORDBMS</text>
            <text x="267" y="61" text-anchor="middle" font-size="9" fill="#0f766e">SQL Tables + Object Features</text>
          </svg>`,
          bullets: [
            "OODBMS uses Object Identifiers (OIDs) and OOP concepts (encapsulation, inheritance).",
            "ORDBMS extends RDBMS with structured types while keeping SQL and tables.",
            "SQL Table Inheritance: CREATE TABLE TextBook OF TextBookType UNDER BOOK;"
          ],
          tip: "Write the 2-line SQL UNDER example for Table Inheritance.",
          video: { url: "https://www.youtube.com/watch?v=XbbZKhhGyVw", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "adb_u3_t2",
          title: "XML Document Schema, XPath & XQuery",
          badges: ["imp", "fav"],
          marks: 6,
          analogy: "XML Schema is the blueprint of a house, XPath is the GPS address to find a room, and XQuery (FLWOR) is the SQL-like language to fetch & reshape data.",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="22" width="102" height="56" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="63" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">XML Schema</text>
            <text x="63" y="62" text-anchor="middle" font-size="8.5" fill="#92400e">Rules &amp; Types</text>
            <rect x="129" y="22" width="102" height="56" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="180" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">XPath</text>
            <text x="180" y="62" text-anchor="middle" font-size="8.5" fill="#0369a1">Select Nodes</text>
            <rect x="246" y="22" width="102" height="56" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="297" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">XQuery</text>
            <text x="297" y="62" text-anchor="middle" font-size="8.5" fill="#166534">FLWOR Queries</text>
          </svg>`,
          bullets: [
            "XML Schema (XSD) defines valid elements, sequence, and data types (xs:string, xs:decimal).",
            "XPath navigates XML trees using path expressions (e.g. /university/department).",
            "XQuery uses FLWOR (For, Let, Where, Order by, Return) to query and transform XML."
          ],
          tip: "Memorize a short <xs:schema> snippet with <xs:element> and <xs:complexType>.",
          video: { url: "https://www.youtube.com/watch?v=XbbZKhhGyVw", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U4",
      num: 4,
      title: "NoSQL Databases & Big Data",
      marks: 14,
      topics: [
        {
          id: "adb_u4_t1",
          title: "CAP Theorem & BASE Properties",
          badges: ["imp", "repeat"],
          marks: 6,
          analogy: "CAP is like a restaurant during a rush: if the network splits (Partition), you must choose between giving everyone the exact same menu (Consistency) or serving everyone fast (Availability).",
          svg: `<svg viewBox="0 0 360 110" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
            <polygon points="180,12 95,95 265,95" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.5"/>
            <text x="180" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#134e4a">Consistency (C)</text>
            <text x="115" y="86" text-anchor="middle" font-size="9.5" font-weight="700" fill="#134e4a">Availability (A)</text>
            <text x="245" y="86" text-anchor="middle" font-size="9.5" font-weight="700" fill="#134e4a">Partition (P)</text>
          </svg>`,
          bullets: [
            "CAP Theorem: A distributed DB can guarantee at most 2 of 3: Consistency, Availability, Partition Tolerance.",
            "BASE: Basically Available, Soft-state, Eventual consistency.",
            "NoSQL trades strict ACID for horizontal scaling and BASE."
          ],
          tip: "Draw the CAP triangle and expand BASE clearly.",
          video: { url: "https://www.youtube.com/watch?v=zfVbVNfoCSs", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "adb_u4_t2",
          title: "4 Types of NoSQL & MongoDB Shell",
          badges: ["imp"],
          marks: 4,
          analogy: "Key-Value = dictionary; Document (MongoDB) = JSON file; Columnar (Cassandra) = giant spreadsheet; Graph (Neo4j) = social network map.",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="20" width="80" height="60" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="48" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Document</text>
            <rect x="96" y="20" width="80" height="60" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="136" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Key-Value</text>
            <rect x="184" y="20" width="80" height="60" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="224" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Column</text>
            <rect x="272" y="20" width="80" height="60" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="312" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Graph</text>
          </svg>`,
          bullets: [
            "Document Store (MongoDB): stores JSON/BSON documents.",
            "Key-Value (DynamoDB), Column-Oriented (HBase, Cassandra), Graph (Neo4j).",
            "MongoDB Shell: new Date('2025/7/8') -> ISODate('2025-07-08T00:00:00.000Z')."
          ],
          tip: "Remember .replace('MSBTE', 'MongoDB') returns 'Welcome MongoDB'.",
          video: { url: "https://www.youtube.com/watch?v=zfVbVNfoCSs", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U5",
      num: 5,
      title: "Data Warehousing & Data Mining",
      marks: 14,
      topics: [
        {
          id: "adb_u5_t1",
          title: "Data Warehouse Components, Virtual Warehouse & ETL",
          badges: ["imp", "fav"],
          marks: 6,
          analogy: "ETL is like making juice: Extract fruits from farms, Transform (wash & peel), Load into bottles (Warehouse).",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="28" width="75" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="47" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">Extract</text>
            <line x1="85" y1="50" x2="108" y2="50" stroke="#475569" stroke-width="2"/>
            <rect x="110" y="28" width="78" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="149" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Transform</text>
            <line x1="188" y1="50" x2="211" y2="50" stroke="#475569" stroke-width="2"/>
            <rect x="213" y="28" width="65" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="245" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Load</text>
            <line x1="278" y1="50" x2="298" y2="50" stroke="#475569" stroke-width="2"/>
            <rect x="300" y="28" width="52" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="326" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">OLAP</text>
          </svg>`,
          bullets: [
            "Warehouse Components: Source Data -> Data Staging (ETL) -> Data Storage (Warehouse/Marts/Metadata) -> Information Delivery (OLAP).",
            "Virtual Warehouse: Set of views over operational DBs without physical duplicate storage.",
            "ETL 5 Steps: Extraction -> Cleaning -> Transformation -> Load -> Refresh."
          ],
          tip: "Always draw the 4-stage pipeline for Data Warehouse Components.",
          video: { url: "https://www.youtube.com/watch?v=mF9j6LHtRiw", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "adb_u5_t2",
          title: "Data Lakehouse & Classification in Data Mining",
          badges: ["imp"],
          marks: 6,
          analogy: "Data Warehouse = neat library; Data Lake = raw storage room; Data Lakehouse = neat library that ALSO stores raw media with ACID speed.",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100" xmlns="http://www.w3.org/2000/svg">
            <rect x="15" y="20" width="100" height="60" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="65" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Warehouse</text>
            <text x="65" y="64" text-anchor="middle" font-size="8.5" fill="#0369a1">Structured + ACID</text>
            <rect x="130" y="20" width="100" height="60" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="180" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Data Lake</text>
            <text x="180" y="64" text-anchor="middle" font-size="8.5" fill="#92400e">Raw All-Format</text>
            <rect x="245" y="20" width="100" height="60" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="295" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Lakehouse</text>
            <text x="295" y="64" text-anchor="middle" font-size="8.5" fill="#166534">Best of Both</text>
          </svg>`,
          bullets: [
            "Lakehouse Layers: Ingestion -> Storage -> Catalog/Governance -> Processing -> Consumption.",
            "Classification (Data Mining): Supervised learning to assign items to predefined classes.",
            "Key Classification Algorithms: Logistic Regression, Decision Tree, Random Forest."
          ],
          tip: "List all 5 Lakehouse layers in order for 6 marks.",
          video: { url: "https://www.youtube.com/watch?v=mF9j6LHtRiw", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    }
  ],

  imps: [
    { id: "adb_imp1", unit: "U1", marks: 6, tags: ["Super 25"], question: "Explain Concurrency Control Techniques (Lock-Based, 2PL, Timestamp).", answer: ["Prevents conflicts and ensures serializability.", "Lock-Based: Binary Lock, Shared Lock (S - read only), Exclusive Lock (X - read/write).", "Two-Phase Locking (2PL): Growing phase (acquire only) + Shrinking phase (release only).", "Timestamp Protocol: Schedules transactions by system time/counter (e.g. T1=0010, T2=0020)."], topicId: "adb_u1_t3", video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp2", unit: "U1", marks: 6, tags: ["Super 25"], question: "What are different types of client-server architecture (single-tier, two-tier, three-tier)?", answer: ["Single-Tier: Presentation, logic, and DB on one centralized mainframe.", "Two-Tier: Fat client runs UI/logic and talks to DB server via SQL.", "Three-Tier: Tier 1 (Client) -> Tier 2 (App Server) -> Tier 3 (DB Server)."], diagramTip: "Draw 1-tier, 2-tier, and 3-tier block diagrams.", topicId: "adb_u1_t1", video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp3", unit: "U1", marks: 6, tags: ["Super 25"], question: "What is a transaction? What are the states and properties of transaction?", answer: ["Single unit of program execution reading/updating DB items.", "Key operations: begin_transaction, read_item/write_item, end_transaction, commit.", "States: Active -> Partially Committed -> Committed (or Failed -> Aborted).", "ACID Properties: Atomicity, Consistency, Isolation, Durability."], topicId: "adb_u1_t2", video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp4", unit: "U2", marks: 6, tags: ["Super 25"], question: "Explain Shared Memory, Shared Disk, and Shared Nothing parallel database architectures.", answer: ["Shared Memory: Multiple CPUs connect to shared central RAM and disk.", "Shared Disk: Each CPU has private RAM, but all share common disk storage.", "Shared Nothing: Each CPU has independent RAM and disk; communicates over high-speed network."], topicId: "adb_u2_t1", video: { url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp5", unit: "U2", marks: 4, tags: ["Super 25"], question: "Explain Speedup and Scaleup in Parallel Databases.", answer: ["Speedup: Running a fixed-size query faster by adding processors.", "Scaleup: Maintaining performance when both workload and hardware grow proportionally."], formula: "Speedup = Small system elapsed time / Large system elapsed time", topicId: "adb_u2_t2", video: { url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp6", unit: "U2", marks: 6, tags: ["Super 25"], question: "What is DDBMS? Explain its architecture and types.", answer: ["Manages geographically distributed DBs transparently.", "Components: Workstations, Communication Media, Transaction Processor (TP), Data Processor (DP).", "Homogeneous: Identical DBMS & global schema.", "Heterogeneous: Different DBMS/schemas (Federated vs Un-Federated)."], topicId: "adb_u2_t3", video: { url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp7", unit: "U3", marks: 4, tags: ["Super 25"], question: "Explain XML Document Schema with an example.", answer: ["Constrains element structures and data types in XML.", "Supports primitives (xs:string, xs:decimal) and complex types."], code: "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"dept_name\" type=\"xs:string\"/>\n  <xs:element name=\"budget\" type=\"xs:decimal\"/>\n</xs:schema>", topicId: "adb_u3_t2", video: { url: "https://www.youtube.com/watch?v=XbbZKhhGyVw", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp8", unit: "U3", marks: 4, tags: ["Super 25"], question: "Explain Table Inheritance in SQL with an example.", answer: ["Allows subtype tables to inherit columns and behavior from parent supertables."], code: "CREATE TABLE BOOK OF Book_Type;\nCREATE TABLE TextBook OF TextBookType UNDER BOOK;\nSELECT Book_Title FROM BOOK ONLY;", topicId: "adb_u3_t1", video: { url: "https://www.youtube.com/watch?v=XbbZKhhGyVw", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp9", unit: "U4", marks: 6, tags: ["Super 25"], question: "Explain CAP and BASE Theorems.", answer: ["CAP: Distributed system can guarantee at most 2 of Consistency, Availability, Partition Tolerance.", "BASE: Basically Available, Soft-state, Eventual consistency."], topicId: "adb_u4_t1", video: { url: "https://www.youtube.com/watch?v=zfVbVNfoCSs", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp10", unit: "U4", marks: 4, tags: ["Super 25"], question: "Write output for MongoDB shell: i) New date('2025/7/8'); ii) 'Welcome MSBTE'.replace('MSBTE','MongoDB');", answer: ["i) ISODate(\"2025-07-08T00:00:00.000Z\")", "ii) \"Welcome MongoDB\""], topicId: "adb_u4_t2", video: { url: "https://www.youtube.com/watch?v=zfVbVNfoCSs", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp11", unit: "U5", marks: 6, tags: ["Super 25"], question: "Draw and explain Data Warehousing Life Cycle & ETL process.", answer: ["7 Stages: Requirement Gathering -> Data Modeling -> ELT Design -> OLAP Cubes -> UI -> Maintenance -> Test & Deploy.", "ETL 5 Steps: Extraction -> Cleaning -> Transformation -> Load -> Refresh."], topicId: "adb_u5_t1", video: { url: "https://www.youtube.com/watch?v=mF9j6LHtRiw", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "adb_imp12", unit: "U5", marks: 6, tags: ["Super 25"], question: "Discuss Architecture of Data Lakehouse & Classification in Data Mining.", answer: ["Lakehouse Layers: Ingestion -> Storage -> Catalog/Governance -> Processing -> Consumption.", "Classification: Supervised learning to assign items into predefined classes (Logistic Regression, Decision Tree, Random Forest)."], topicId: "adb_u5_t2", video: { url: "https://www.youtube.com/watch?v=mF9j6LHtRiw", label: "Unit / Exam-Special Lecture", match: "unit" } }
  ],

  papers: [
    {
      id: "adb_p1",
      type: "practice",
      title: "Practice Paper 1 (MSBTE 70M Pattern)",
      subtitle: "Pre-generated from Super 25 & Unitwise VVIMP Bank",
      questions: [
        { id: "adb_p1_q1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U1", topicId: "adb_u1_t3", prompt: "What is concurrency control and explain its need?", answer: ["Concurrency control manages simultaneous transactions to prevent lost updates/conflicts and ensure serializability."], video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q1b", qGroup: "Q.1", label: "Q.1 (b)", marks: 2, unit: "U2", topicId: "adb_u2_t3", prompt: "What is DDBMS? Write any two benefits.", answer: ["DDBMS manages geographically distributed databases transparently.", "Benefits: Local autonomy, higher reliability/availability."], video: { url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q1c", qGroup: "Q.1", label: "Q.1 (c)", marks: 2, unit: "U3", topicId: "adb_u3_t2", prompt: "Give any four characteristics of XML.", answer: ["Self-describing, platform-independent, extensible tags, separates data from presentation."], video: { url: "https://www.youtube.com/watch?v=XbbZKhhGyVw", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q1d", qGroup: "Q.1", label: "Q.1 (d)", marks: 2, unit: "U4", topicId: "adb_u4_t2", prompt: "Write any four benefits of NoSQL.", answer: ["Schema-less flexibility, horizontal scaling, high availability, handles unstructured/Big Data."], video: { url: "https://www.youtube.com/watch?v=zfVbVNfoCSs", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U1", topicId: "adb_u1_t3", prompt: "Compare Shared Lock and Exclusive Lock.", answer: ["Shared Lock (S): Read-only, multiple transactions can hold simultaneously.", "Exclusive Lock (X): Read + Write, only one transaction can hold at a time."], video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q2b", qGroup: "Q.2", label: "Q.2 (b)", marks: 4, unit: "U2", topicId: "adb_u2_t2", prompt: "Explain Speedup and Scaleup in Parallel Databases.", answer: ["Speedup: Fixed task runs faster with more CPUs (T_small / T_large).", "Scaleup: Workload and hardware grow proportionally keeping response time constant."], video: { url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q3a", qGroup: "Q.3", label: "Q.3 (a)", marks: 4, unit: "U3", topicId: "adb_u3_t1", prompt: "Explain Table Inheritance in SQL with an example.", answer: ["Subtype tables inherit columns from parent supertable using UNDER."], code: "CREATE TABLE BOOK OF Book_Type;\nCREATE TABLE TextBook OF TextBookType UNDER BOOK;", video: { url: "https://www.youtube.com/watch?v=XbbZKhhGyVw", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q3b", qGroup: "Q.3", label: "Q.3 (b)", marks: 4, unit: "U4", topicId: "adb_u4_t2", prompt: "Write output for MongoDB shell: i) New date('2025/7/8'); ii) 'Welcome MSBTE'.replace('MSBTE','MongoDB');", answer: ["i) ISODate(\"2025-07-08T00:00:00.000Z\")", "ii) \"Welcome MongoDB\""], video: { url: "https://www.youtube.com/watch?v=zfVbVNfoCSs", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q4a", qGroup: "Q.4", label: "Q.4 (a)", marks: 4, unit: "U5", topicId: "adb_u5_t1", prompt: "Explain Virtual Warehouse and ETL process.", answer: ["Virtual Warehouse: Set of views over operational DBs without physical duplicate storage.", "ETL: Extract -> Clean -> Transform -> Load -> Refresh."], video: { url: "https://www.youtube.com/watch?v=mF9j6LHtRiw", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q5a", qGroup: "Q.5", label: "Q.5 (a)", marks: 6, unit: "U1", topicId: "adb_u1_t1", prompt: "What are different types of client-server architecture? (single-tier, two-tier, three-tier)", answer: ["Single-tier: Centralized mainframe.", "Two-tier: Fat client + DB server.", "Three-tier: Client -> App Server -> DB Server."], video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q5b", qGroup: "Q.5", label: "Q.5 (b)", marks: 6, unit: "U2", topicId: "adb_u2_t1", prompt: "Explain Shared Memory, Shared Disk, and Shared Nothing parallel architectures.", answer: ["Shared Memory: Shared RAM+Disk.", "Shared Disk: Private RAM, Shared Disk.", "Shared Nothing: Private RAM + Private Disk."], video: { url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q6a", qGroup: "Q.6", label: "Q.6 (a)", marks: 6, unit: "U4", topicId: "adb_u4_t1", prompt: "Explain CAP and BASE Theorems.", answer: ["CAP: Consistency, Availability, Partition Tolerance (at most 2).", "BASE: Basically Available, Soft-state, Eventual consistency."], video: { url: "https://www.youtube.com/watch?v=zfVbVNfoCSs", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p1_q6b", qGroup: "Q.6", label: "Q.6 (b)", marks: 6, unit: "U5", topicId: "adb_u5_t2", prompt: "Discuss Architecture of Data Lakehouse.", answer: ["5 Layers: Ingestion -> Storage -> Catalog/Metadata & Governance -> Processing -> Consumption."], video: { url: "https://www.youtube.com/watch?v=mF9j6LHtRiw", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "adb_p2",
      type: "practice",
      title: "Practice Paper 2 (High-Yield IMPs)",
      subtitle: "Focused on Comparisons, XML Schema, Transactions & Data Mining",
      questions: [
        { id: "adb_p2_q1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U3", topicId: "adb_u3_t2", prompt: "Define XPath.", answer: ["Path expression language designed to select nodes and navigate XML tree structures."], video: { url: "https://www.youtube.com/watch?v=XbbZKhhGyVw", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p2_q1b", qGroup: "Q.1", label: "Q.1 (b)", marks: 2, unit: "U5", topicId: "adb_u5_t2", prompt: "Differentiate Data Mining and Data Warehouse.", answer: ["Data Warehouse: Stores integrated historical data.", "Data Mining: Discovers hidden patterns from that data."], video: { url: "https://www.youtube.com/watch?v=mF9j6LHtRiw", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p2_q2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U1", topicId: "adb_u1_t1", prompt: "Compare Transaction Server and Data Server.", answer: ["Transaction Server: Client sends queries; server executes transactions and manages locks.", "Data Server: Server provides raw data; client handles transaction logic."], video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p2_q2b", qGroup: "Q.2", label: "Q.2 (b)", marks: 4, unit: "U3", topicId: "adb_u3_t1", prompt: "Compare OODBMS and ORDBMS.", answer: ["OODBMS: Pure OOP, uses OIDs.", "ORDBMS: Extends RDBMS with objects while keeping SQL and tables."], video: { url: "https://www.youtube.com/watch?v=XbbZKhhGyVw", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p2_q3a", qGroup: "Q.3", label: "Q.3 (a)", marks: 4, unit: "U4", topicId: "adb_u4_t2", prompt: "Differentiate SQL and NoSQL databases.", answer: ["SQL: Rigid schema, ACID, vertical scaling.", "NoSQL: Schema-less, CAP/BASE, horizontal scaling."], video: { url: "https://www.youtube.com/watch?v=zfVbVNfoCSs", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p2_q4a", qGroup: "Q.4", label: "Q.4 (a)", marks: 6, unit: "U1", topicId: "adb_u1_t2", prompt: "What is a transaction? Explain its states and properties.", answer: ["Unit of work with begin/read/write/commit.", "States: Active -> Partially Committed -> Committed.", "ACID properties."], video: { url: "https://www.youtube.com/watch?v=dYBryJX6-2A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p2_q5a", qGroup: "Q.5", label: "Q.5 (a)", marks: 6, unit: "U3", topicId: "adb_u3_t2", prompt: "Explain XML Document Schema with code example.", answer: ["Constrains XML elements and data types using XSD."], code: "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"dept_name\" type=\"xs:string\"/>\n</xs:schema>", video: { url: "https://www.youtube.com/watch?v=XbbZKhhGyVw", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "adb_p2_q6a", qGroup: "Q.6", label: "Q.6 (a)", marks: 6, unit: "U5", topicId: "adb_u5_t2", prompt: "Explain Classification in Data Mining.", answer: ["Supervised learning assigning items to predefined categories.", "Algorithms: Logistic Regression, Decision Tree, Random Forest."], video: { url: "https://www.youtube.com/watch?v=mF9j6LHtRiw", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    }
  ],

  quizzes: [
    {
      id: "adb_q1",
      unit: "ALL",
      title: "ADBMS Quick Diagnostic (All 5 Units)",
      questions: [
        { id: "adb_qz1", unit: "U1", topicId: "adb_u1_t3", q: "In Two-Phase Locking (2PL), during the Growing Phase a transaction can:", options: ["Only release locks", "Only acquire locks", "Both acquire and release locks", "Delete tables"], ans: 1, explain: "In 2PL, the Growing Phase only acquires locks and cannot release any." },
        { id: "adb_qz2", unit: "U2", topicId: "adb_u2_t1", q: "Which parallel architecture gives each CPU its own private RAM and private disk?", options: ["Shared Memory", "Shared Disk", "Shared Nothing", "Centralized"], ans: 2, explain: "Shared Nothing nodes have independent memory and disk, ideal for MPP." },
        { id: "adb_qz3", unit: "U3", topicId: "adb_u3_t2", q: "Which XML query language uses FLWOR expressions?", options: ["XPath", "XQuery", "XSD", "DTD"], ans: 1, explain: "XQuery uses FLWOR (For, Let, Where, Order by, Return)." },
        { id: "adb_qz4", unit: "U4", topicId: "adb_u4_t1", q: "In BASE theorem, what does 'E' stand for?", options: ["Exact consistency", "Eventual consistency", "Error-free", "Exclusive"], ans: 1, explain: "BASE stands for Basically Available, Soft-state, Eventual consistency." },
        { id: "adb_qz5", unit: "U5", topicId: "adb_u5_t1", q: "A set of views over operational databases without physical duplicate storage is called:", options: ["Data Lakehouse", "Virtual Warehouse", "OLAP Cube", "Data Mart"], ans: 1, explain: "A Virtual Warehouse is a set of views over operational databases." }
      ]
    }
  ]
};
