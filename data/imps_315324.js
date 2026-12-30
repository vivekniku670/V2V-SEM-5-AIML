(function () {
  window.MSBTE_DATA = window.MSBTE_DATA || {};
  window.MSBTE_DATA.subjects = window.MSBTE_DATA.subjects || {};
  window.MSBTE_DATA.subjects["315324"] = window.MSBTE_DATA.subjects["315324"] || {};

  window.MSBTE_DATA.subjects["315324"].imps = [
    {
      id: "adbms_imp_1",
      unit: "U1",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q5) + VVIMP Q-Bank (Unit 1 — 2M & 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Explain Concurrency Control Techniques (Lock-Based Protocols, Two-Phase Locking, and Timestamp Ordering).",
      answer: [
        "Concurrency control manages simultaneous transactions to preserve database consistency, maintain serializability, and prevent read/write conflicts.",
        "Lock-Based Protocols require transactions to acquire locks before accessing data: Binary Locks (locked/unlocked), Shared Locks (S) for concurrent read-only access, and Exclusive Locks (X) for single-transaction read/write access.",
        "Two-Phase Locking (2PL) guarantees conflict serializability using two phases: the Growing Phase (transaction acquires locks and cannot release any) and the Shrinking Phase (transaction releases locks and cannot acquire any new ones).",
        "Timestamp-Based Ordering assigns a unique monotonically increasing timestamp (system clock or logical counter, e.g., T1 at 0010, T2 at 0020) to each transaction so older transactions get priority and conflicts trigger aborts/restarts."
      ],
      diagramTip: "Draw the 2PL lock-count timeline graph labeling Growing Phase, Lock Point, and Shrinking Phase, plus a compact 2x2 S/X Lock Compatibility Matrix.",
      topicId: "adb_u1_t3",
      video: {
        url: "https://www.youtube.com/watch?v=dYBryJX6-2A",
        label: "Unit 1 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_2",
      unit: "U1",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q12) + VVIMP Q-Bank (6M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "What is a transaction? Explain the states and ACID properties of a transaction.",
      answer: [
        "A transaction is a single logical unit of database work containing operations such as begin_transaction, read_item, write_item, end_transaction, and commit.",
        "Five Transaction States: Active (currently executing read/write), Partially Committed (final statement executed), Committed (changes permanently saved), Failed (normal execution cannot continue), and Aborted (rolled back to pre-transaction state).",
        "Atomicity (All-or-Nothing): Either every operation in the transaction succeeds completely or none of its effects are reflected in the database.",
        "Consistency & Isolation: Consistency transforms the database from one valid state to another; Isolation ensures concurrent transactions do not interfere with each other's intermediate results.",
        "Durability: Once a transaction commits, its updates persist permanently even if a power or system crash occurs immediately afterward."
      ],
      diagramTip: "Draw the 5-state Transaction State Transition Diagram showing Active -> Partially Committed -> Committed and Active/Partially Committed -> Failed -> Aborted.",
      topicId: "adb_u1_t2",
      video: {
        url: "https://www.youtube.com/watch?v=dYBryJX6-2A",
        label: "Unit 1 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_3",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q1) + VVIMP Q-Bank (Unit 2 — 6M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Explain the types of Parallel Database System Architectures: Shared Memory, Shared Disk, and Shared Nothing.",
      answer: [
        "Parallel database systems use multiple CPUs and disks working simultaneously to speed up query execution and increase transaction throughput.",
        "Shared Memory Architecture: Multiple processors share a common central memory space and disk array through a high-speed bus/interconnection network; communication is fast, but the shared bus becomes a bottleneck beyond a few dozen CPUs.",
        "Shared Disk Architecture: Each processor has its own private RAM, while all processors access a shared pool of disks over an interconnection network; offers better fault tolerance if one CPU fails, though disk I/O contention limits scaling.",
        "Shared Nothing Architecture: Every node has its own independent CPU, private memory, and local disk, communicating solely via a high-speed network; provides maximum horizontal scalability for Massively Parallel Processing (MPP)."
      ],
      diagramTip: "Draw all three neat block diagrams side-by-side clearly showing where CPUs (P), Memory (M), Interconnection Network, and Disks (D) are placed in each model.",
      topicId: "adb_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk",
        label: "Unit 2 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_4",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q15) + VVIMP Q-Bank (Unit 2 — 2M & 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "What is DDBMS? Explain the architecture and different types of Distributed Database Management Systems.",
      answer: [
        "A Distributed Database Management System (DDBMS) manages a logically interrelated database stored across multiple geographically separated sites while making the distribution transparent to end users.",
        "Core Architecture Components: Workstations/Sites (network nodes), Communication Media (links transferring data/requests), Transaction Processor (TP) that coordinates global query execution, and Data Processor (DP) that manages local storage at each site.",
        "Homogeneous DDBMS: All sites run identical DBMS software, follow a single global schema, and cooperate closely, making design and administration simpler.",
        "Heterogeneous DDBMS: Different sites run different DBMS products, operating systems, or schemas and rely on translation middleware; further divided into Federated (independent DBs sharing controlled access) and Un-Federated systems."
      ],
      diagramTip: "Draw multiple site nodes linked via a Communication Network, showing User -> Transaction Processor (TP) -> Data Processor (DP) -> Local Database at each site.",
      topicId: "adb_u2_t3",
      video: {
        url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk",
        label: "Unit 2 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_5",
      unit: "U1",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q23) + VVIMP Q-Bank (Unit 1 — 6M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "What are the different types of Client-Server Architecture? Explain Single-Tier, Two-Tier, and Three-Tier architectures.",
      answer: [
        "Client-server architecture splits database tasks between front-end client machines (user interface) and back-end servers (query execution and data storage).",
        "Single-Tier (1-Tier) Architecture: Presentation, application logic, and database all run on a single centralized machine or mainframe accessed via dumb terminals; simple but poor scalability.",
        "Two-Tier (2-Tier) Architecture: A fat client hosts the user interface and business logic, communicating directly with the database server over a network using SQL/ODBC/JDBC.",
        "Three-Tier (3-Tier) Architecture: Separates the system into Tier 1 (Presentation/Thin Client browser), Tier 2 (Middle-tier Application Server executing business rules), and Tier 3 (Database Server storing persistent data) for high security and web scalability."
      ],
      diagramTip: "Draw three vertical/horizontal tier diagrams clearly showing Client <-> Server in 2-Tier and Client <-> Application Server <-> Database Server in 3-Tier.",
      topicId: "adb_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=dYBryJX6-2A",
        label: "Unit 1 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_6",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q2) + VVIMP Q-Bank (Unit 3 — 6M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Explain XML Document Schema with a neat example.",
      answer: [
        "XML Schema (XSD) defines the legal building blocks, element hierarchy, nesting sequence, attributes, and strict data types allowed inside an XML document.",
        "Unlike DTD, XML Schema is written natively in valid XML syntax using the standard W3C namespace prefix <xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">.",
        "It supports rich built-in primitive types (xs:string, xs:integer, xs:decimal, xs:boolean, xs:date) as well as user-defined complex types via <xs:complexType> and <xs:sequence>.",
        "It enables automated validation of XML data exchanged between databases and web services, preventing malformed or mismatched records."
      ],
      code: "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"university\" type=\"universityType\" />\n  <xs:complexType name=\"department\">\n    <xs:sequence>\n      <xs:element name=\"dept_name\" type=\"xs:string\" />\n      <xs:element name=\"building\" type=\"xs:string\" />\n      <xs:element name=\"budget\" type=\"xs:decimal\" />\n    </xs:sequence>\n  </xs:complexType>\n</xs:schema>",
      topicId: "adb_u3_t2",
      video: {
        url: "https://www.youtube.com/watch?v=XbbZKhhGyVw",
        label: "Unit 3 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_7",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q20) + VVIMP Q-Bank (Unit 4 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Enlist the types of NoSQL databases and explain each category with examples.",
      answer: [
        "NoSQL ('Not Only SQL') databases store non-tabular, schema-flexible data designed for horizontal scaling and high availability across clusters.",
        "Document-Oriented Store: Stores semi-structured JSON/BSON documents grouped in collections and retrieved via unique keys or nested fields (Examples: MongoDB, CouchDB).",
        "Key-Value Store: Simplest schema-less model mapping each unique key to an opaque value/blob for ultra-fast lookups and caching (Examples: Redis, Amazon DynamoDB).",
        "Column-Oriented (Wide-Column) Store: Organizes data into column families instead of rows, optimizing massive analytical reads and writes (Examples: Apache Cassandra, HBase).",
        "Graph Database: Represents highly connected data as Nodes (entities), Edges (relationships), and Properties for fast network traversal (Example: Neo4j)."
      ],
      diagramTip: "Draw a 4-branch hierarchy chart from 'NoSQL Databases' to Document, Key-Value, Column-Oriented, and Graph stores with one real-world example under each.",
      topicId: "adb_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=zfVbVNfoCSs",
        label: "Unit 4 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_8",
      unit: "U5",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q22) + VVIMP Q-Bank (Unit 5 — 6M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Discuss the Architecture of the Data Lakehouse and its layers.",
      answer: [
        "A Data Lakehouse combines the low-cost, flexible raw storage of a Data Lake with the ACID transactions, schema enforcement, and SQL performance of a Data Warehouse.",
        "Ingestion Layer: Pulls batch and real-time streaming data (structured, semi-structured, and unstructured) from operational databases, IoT sensors, and external sources.",
        "Storage Layer: Stores massive raw and curated files cost-effectively in open formats (such as Parquet) on scalable cloud object storage.",
        "Catalog, Metadata & Governance Layer: Provides ACID transaction logs, schema enforcement, data versioning, indexing, and access-control security directly over lake storage.",
        "Processing & Consumption Layers: Compute engines transform and query the data to power BI dashboards, SQL analytics, data science, and machine learning workloads from one unified platform."
      ],
      diagramTip: "Draw 5 stacked horizontal architecture layers: Ingestion -> Storage -> Metadata/Catalog & Governance -> Processing/Compute -> Consumption (BI & ML).",
      topicId: "adb_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=mF9j6LHtRiw",
        label: "Unit 5 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_9",
      unit: "U5",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q3) + VVIMP Q-Bank (Unit 5 — 6M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Draw and explain the Data Warehousing Life Cycle.",
      answer: [
        "1. Requirement Gathering & Architecture Design: Collect Business Requirement Specifications (BRS) from stakeholders and choose the warehouse hardware/software architecture.",
        "2. Data Modeling: Design dimensional models such as Star Schema or Snowflake Schema defining fact tables and dimension tables.",
        "3. ETL / ELT Design & Development: Build pipelines to extract source data, cleanse anomalies, transform formats, and load records into the warehouse.",
        "4. OLAP Cube Creation & UI Development: Build multidimensional OLAP cubes and connect BI reporting dashboards (e.g., Tableau, Power BI) for end-user analytics.",
        "5. Testing, Deployment & Maintenance: Validate data accuracy and query speed, deploy to production, and handle ongoing schema updates, tuning, and backup maintenance."
      ],
      diagramTip: "Draw a 7-step sequential flowchart: Requirement Gathering -> Data Modeling -> ETL/ELT Development -> OLAP Cubes -> UI/BI Development -> Test & Deployment -> Maintenance.",
      topicId: "adb_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=mF9j6LHtRiw",
        label: "Unit 5 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_10",
      unit: "U1",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q25) + VVIMP Q-Bank (Unit 1 — 4M & 6M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Explain Centralized Database System and Client-Server Database System models with neat diagrams.",
      answer: [
        "Centralized Database System: All data, DBMS software, and application processing reside on a single central computer/server accessed by users via terminals.",
        "Centralized Pros & Cons: Offers simple administration, uniform security, and zero data duplication, but creates a single point of failure and performance bottlenecks under heavy load.",
        "Client-Server Database System: Splits functionality into Front-End Clients (handling GUI, form validation, and user requests) and a Back-End Database Server (handling SQL parsing, locking, recovery, and storage).",
        "Client-Server Benefits: Distributes CPU workload across clients and servers, reduces network traffic by sending only query results, and scales smoothly across multi-user networks."
      ],
      diagramTip: "Draw two neat diagrams: (1) Centralized System with multiple terminals wired to one central CPU+DBMS+Disk, and (2) Client-Server with Front-End PCs connected over a network to a Back-End DB Server.",
      topicId: "adb_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=dYBryJX6-2A",
        label: "Unit 1 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_11",
      unit: "U5",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q27) + VVIMP Q-Bank (Unit 5 — 4M/Notes)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Explain Classification in Data Mining and its main algorithms.",
      answer: [
        "Classification is a supervised data mining technique that analyzes labeled training records to build a model capable of predicting discrete predefined class labels for new unseen data.",
        "Two-Step Process: In the Learning (Training) phase, an algorithm builds a classifier from labeled data; in the Classification (Testing) phase, the model's accuracy is evaluated on test data before real-world prediction.",
        "Logistic Regression: Statistical classification algorithm that estimates class probabilities (typically binary outcomes such as Spam vs. Not Spam or Fraud vs. Legitimate).",
        "Decision Tree Classification: Builds a flowchart-like tree where internal nodes test feature conditions, branches represent outcomes, and leaf nodes assign final class labels.",
        "Random Forest Classification: An ensemble technique that trains multiple decision trees on random subsets of data/features and combines their majority vote for higher accuracy and lower overfitting."
      ],
      diagramTip: "Draw the 2-phase Classification block diagram: Training Data -> Classifier Algorithm -> Trained Model -> Test/New Data -> Predicted Class Labels.",
      topicId: "adb_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=mF9j6LHtRiw",
        label: "Unit 5 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_12",
      unit: "U4",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q28) + VVIMP Q-Bank (Unit 4 — 6M CRUD/find)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Write the MongoDB shell output for Date/String operations and explain find() CRUD queries on a collection.",
      answer: [
        "MongoDB Shell is an interactive JavaScript interface used to run expressions, manage documents, and execute CRUD queries against collections.",
        "Date Construction: Executing new Date(\"2025/7/8\") creates a UTC ISO date object outputting ISODate(\"2025-07-08T00:00:00.000Z\").",
        "String Manipulation: Executing \"Welcome MSBTE\".replace(\"MSBTE\", \"MongoDB\") replaces the matched substring and outputs \"Welcome MongoDB\".",
        "Basic & Filtered find() Queries: db.collection.find() fetches all documents in a collection, while logical operators like $and and $lt filter matching records cleanly."
      ],
      code: "// Shell expression outputs:\n> new Date(\"2025/7/8\");\n// Output: ISODate(\"2025-07-08T00:00:00.000Z\")\n\n> \"Welcome MSBTE\".replace(\"MSBTE\", \"MongoDB\");\n// Output: \"Welcome MongoDB\"\n\n// Collection find() queries:\ndb.inventory.find();\ndb.inventory.find({ $and: [ { status: \"A\" }, { qty: { $lt: 40 } } ] });",
      topicId: "adb_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=zfVbVNfoCSs",
        label: "Unit 4 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_13",
      unit: "U4",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q19) + VVIMP Q-Bank (Unit 4 — 2M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Explain the CAP Theorem and BASE Properties in NoSQL databases.",
      answer: [
        "CAP Theorem states that a distributed data store can simultaneously guarantee at most two of three properties: Consistency (every read receives the latest write), Availability (every request gets a non-error response), and Partition Tolerance (system keeps operating despite network splits).",
        "Because network partitions are unavoidable in distributed clusters, real systems choose between CP (prioritizing strict consistency, e.g., MongoDB/HBase) and AP (prioritizing availability, e.g., Cassandra/DynamoDB).",
        "BASE is the NoSQL alternative to strict relational ACID transactions, favoring high availability and horizontal scale.",
        "BASE stands for Basically Available (system responds even during partial failures), Soft State (data state may change over time without new input due to background sync), and Eventual Consistency (all replicas converge to the same value once updates stop)."
      ],
      diagramTip: "Draw the CAP Triangle with Consistency (C), Availability (A), and Partition Tolerance (P) at the corners, labeling the CA, CP, and AP edges.",
      topicId: "adb_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=zfVbVNfoCSs",
        label: "Unit 4 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_14",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q4) + VVIMP Q-Bank (Unit 2 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Explain Speedup and Scaleup as performance measures of a Parallel Database System.",
      answer: [
        "Speedup measures how much faster a parallel database executes a fixed-size task when hardware resources (CPUs/disks) are increased by N times.",
        "Linear Speedup occurs when N times more hardware makes the query run N times faster; in practice, startup costs, communication overhead, and data skew cause sub-linear speedup.",
        "Scaleup measures the ability to keep response time constant when both the database/workload size and hardware resources increase proportionally by N times.",
        "Linear Scaleup achieves a ratio of 1 (same execution time for N-times larger problem on N-times larger system), and comes in two forms: Batch Scaleup (larger single query) and Transaction Scaleup (more concurrent small transactions)."
      ],
      formula: "Speedup = Small System Elapsed Time / Large System Elapsed Time  |  Scaleup = Small System Small Problem Time / Large System Large Problem Time",
      diagramTip: "Draw two neat graphs against Number of Processors: Speedup (ideal diagonal straight line vs sub-linear curve) and Scaleup (ideal flat line at 1.0 vs drooping sub-linear curve).",
      topicId: "adb_u2_t2",
      video: {
        url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk",
        label: "Unit 2 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_15",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q26) + VVIMP Q-Bank (Unit 3 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Explain Table Inheritance in SQL with an example.",
      answer: [
        "Table Inheritance in Object-Relational SQL (ORDBMS) allows a child sub-table to inherit all columns, constraints, and behavior from an existing parent super-table.",
        "It is declared using the UNDER keyword along with structured user-defined types, eliminating repetitive column declarations across related entities.",
        "Every tuple inserted into a sub-table is automatically visible when querying the parent super-table, promoting modular schema reuse.",
        "To restrict a query strictly to tuples belonging only to the parent super-table (excluding sub-table rows), SQL provides the ONLY keyword."
      ],
      code: "CREATE TABLE BOOK OF Book_Type;\nCREATE TABLE TextBook OF TextBookType UNDER BOOK;\n\n-- Query rows belonging strictly to parent table BOOK:\nSELECT Book_Title FROM BOOK ONLY;",
      topicId: "adb_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=XbbZKhhGyVw",
        label: "Unit 3 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_16",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q18) + VVIMP Q-Bank (Unit 5 — 4M/Notes)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Define the ETL Process and explain its steps with a neat diagram.",
      answer: [
        "ETL (Extract, Transform, Load) is the core integration pipeline that collects operational data from heterogeneous sources, standardizes it, and loads it into a Data Warehouse.",
        "1. Data Extraction: Pulls raw structured and unstructured records from multiple OLTP databases, flat files, ERP systems, and external feeds into a staging area.",
        "2. Data Cleaning & Transformation: Removes duplicates, handles missing values, resolves naming/unit mismatches, and applies business rules, aggregations, and schema mapping.",
        "3. Load & Refresh: Writes the cleaned, structured data into target warehouse fact/dimension tables and periodically refreshes the warehouse to propagate new source updates."
      ],
      diagramTip: "Draw a 5-stage horizontal pipeline: Heterogeneous Sources -> 1. Extract -> 2. Clean -> 3. Transform -> 4. Load -> Data Warehouse -> 5. Refresh feedback loop.",
      topicId: "adb_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=mF9j6LHtRiw",
        label: "Unit 5 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_17",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q17) + VVIMP Q-Bank (Unit 5 — 4M/Notes)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Explain Virtual Warehouse with its concept, advantages, and limitations.",
      answer: [
        "A Virtual Warehouse is a set of logical views built directly over live operational databases rather than copying records into a separate physical warehouse storage.",
        "Only select summary views are optionally materialized for faster queries, allowing analysts to query near real-time operational data immediately.",
        "Advantages: Fast and inexpensive to build because it avoids heavy ETL infrastructure and eliminates physical storage duplication.",
        "Limitations: Analytical queries run directly on production OLTP servers, requiring spare CPU capacity and risking slower day-to-day operational transactions."
      ],
      diagramTip: "Draw Operational Databases at the bottom, a Logical Virtual Views layer in the middle (no separate physical repository), and Analytical Users querying from the top.",
      topicId: "adb_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=mF9j6LHtRiw",
        label: "Unit 5 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_18",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Comparison 1) + VVIMP Q-Bank (Unit 1 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Differentiate between Shared Lock and Exclusive Lock.",
      answer: [
        "Access Type: A Shared Lock (S) allows read-only operations on a data item, whereas an Exclusive Lock (X) permits both read and write/update operations.",
        "Concurrency: Multiple transactions can hold a Shared Lock on the same data item simultaneously; only one single transaction can hold an Exclusive Lock at a time.",
        "Compatibility: A Shared Lock is compatible with other Shared Locks (S-S allowed) but conflicts with Exclusive Locks; an Exclusive Lock conflicts with every other lock (both S and X).",
        "Purpose: Shared Locks prevent dirty reads while maximizing read throughput; Exclusive Locks prevent lost updates and conflicting modifications during writes."
      ],
      diagramTip: "Present the answer as a 4-row two-column comparison table and attach a small 2x2 Lock Compatibility Matrix (S-S = Yes, S-X/X-S/X-X = No).",
      topicId: "adb_u1_t3",
      video: {
        url: "https://www.youtube.com/watch?v=dYBryJX6-2A",
        label: "Unit 1 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_19",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Comparison 2) + VVIMP Q-Bank (Unit 1 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Compare Transaction Server and Data Server.",
      answer: [
        "Processing Location: In a Transaction Server, the client sends SQL queries and the server executes transaction logic; in a Data Server, the server sends raw data pages and the client runs query processing.",
        "Network Traffic: Transaction Servers transmit compact requests and final result rows (low traffic), whereas Data Servers ship whole data pages/files across the network (higher bandwidth usage).",
        "Concurrency & Locking: Transaction Servers centrally manage locking, ACID compliance, and recovery at the server; Data Servers require complex cache coherency and client-server lock coordination.",
        "Typical Use Cases: Transaction Servers are standard in relational OLTP systems (banking, ERP); Data Servers are commonly used in LAN-based object-oriented and CAD/engineering databases."
      ],
      diagramTip: "Present as a clean 4-point comparison table with a mini arrow diagram: 'SQL -> Server -> Result' (Transaction Server) vs 'Page Request -> Server -> Raw Data Pages' (Data Server).",
      topicId: "adb_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=dYBryJX6-2A",
        label: "Unit 1 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_20",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 + VVIMP Q-Bank (Unit 2 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Differentiate between Parallel Database and Distributed Database.",
      answer: [
        "Physical Location & Coupling: Parallel Databases use tightly coupled processors housed in a single physical location/machine room; Distributed Databases use loosely coupled sites spread across different geographical locations.",
        "Primary Goal: Parallel Databases focus on high-speed query execution and throughput via parallelism; Distributed Databases focus on local autonomy, reliability, and data availability across branches.",
        "Hardware & Software Uniformity: Parallel systems typically run homogeneous hardware and a single DBMS engine; Distributed systems can be homogeneous or heterogeneous across different OS/DBMS platforms.",
        "Communication Medium: Parallel nodes communicate over ultra-fast internal buses or local interconnects, whereas Distributed sites communicate over slower LAN/WAN networks."
      ],
      diagramTip: "Write this in a neat 4-row two-column table with comparison parameters: Location, Coupling, Main Goal, Homogeneity, and Network Link.",
      topicId: "adb_u2_t3",
      video: {
        url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk",
        label: "Unit 2 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_21",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Comparison 3) + VVIMP Q-Bank (Unit 3 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Differentiate between OODBMS and ORDBMS.",
      answer: [
        "Foundation: OODBMS (Object-Oriented DBMS) is built directly on OOP concepts (classes, objects, encapsulation, inheritance); ORDBMS (Object-Relational DBMS) extends traditional relational tables with object features.",
        "Data Storage & Identity: OODBMS stores data as persistent objects identified by system-generated Object Identifiers (OIDs); ORDBMS stores data in tables with primary/foreign keys plus user-defined complex types and table inheritance.",
        "Query Language: OODBMS relies on object programming languages (C++/Java) and OQL; ORDBMS supports standard SQL extended with object-relational features (SQL:1999+).",
        "Best Use Cases: OODBMS fits CAD, CAM, and multimedia apps with deeply nested objects; ORDBMS suits enterprise business systems needing both SQL analytics and rich custom data types."
      ],
      diagramTip: "Format as a structured 4-row comparison table comparing Foundation, Data Representation, Query Language, Integrity/Keys, and Applications.",
      topicId: "adb_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=XbbZKhhGyVw",
        label: "Unit 3 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_22",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Comparison 4) + VVIMP Q-Bank (Unit 3 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Compare XQuery and XPath.",
      answer: [
        "Core Purpose: XPath is a path expression language designed strictly to navigate an XML tree and select specific nodes or attributes; XQuery is a full functional query language for extracting, transforming, and constructing XML outputs.",
        "Relationship: XPath is a subset embedded inside XQuery — every valid XPath expression can be used within XQuery, making XQuery much more expressive.",
        "Query Capabilities: XPath performs node selection and basic filtering/functions; XQuery supports FLWOR expressions (For, Let, Where, Order by, Return), multi-document joins, sorting, and creating brand-new XML structures.",
        "Analogy: XPath acts like file-path selection inside one XML document, whereas XQuery acts like SQL for XML databases."
      ],
      code: "<!-- XPath Example (selects dept_name nodes) -->\n/university/department[budget > 50000]/dept_name\n\n<!-- XQuery FLWOR Example (queries & constructs XML) -->\nfor $d in doc(\"university.xml\")//department\nwhere $d/budget > 50000\norder by $d/dept_name\nreturn <high_budget>{ $d/dept_name }</high_budget>",
      topicId: "adb_u3_t2",
      video: {
        url: "https://www.youtube.com/watch?v=XbbZKhhGyVw",
        label: "Unit 3 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_23",
      unit: "U4",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Comparison 5) + VVIMP Q-Bank (Unit 4 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Compare Relational SQL and NoSQL Database Systems.",
      answer: [
        "Data Model & Schema: SQL databases store structured data in fixed-schema tables (rows and columns); NoSQL databases store schema-less or dynamic data as documents, key-value pairs, wide columns, or graphs.",
        "Scalability: SQL databases mainly scale vertically (adding more CPU/RAM to a single server); NoSQL databases scale horizontally (sharding across inexpensive commodity server clusters).",
        "Consistency Model: SQL strictly enforces ACID properties for complex multi-row transactions; NoSQL generally follows CAP/BASE properties favoring high availability and eventual consistency.",
        "Query Language & Examples: SQL uses standardized Structured Query Language (MySQL, PostgreSQL, Oracle); NoSQL uses vendor APIs/JSON queries (MongoDB, Cassandra, Redis, Neo4j)."
      ],
      diagramTip: "Write as a 5-row comparison table covering Schema, Data Model, Scaling, ACID vs BASE, and Examples.",
      topicId: "adb_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=zfVbVNfoCSs",
        label: "Unit 4 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_24",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Comparison 6) + VVIMP Q-Bank (Unit 5 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "State the key differences between Data Mining and Data Warehouse.",
      answer: [
        "Core Purpose: A Data Warehouse is a centralized repository that collects, cleans, and stores integrated historical data from multiple sources; Data Mining is the analytical process of discovering hidden patterns, trends, and predictive insights from that data.",
        "Sequence of Operations: Data Warehousing happens first to organize and prepare reliable historical datasets; Data Mining runs afterward on top of warehouse data.",
        "Techniques & Output: Data Warehouses use ETL pipelines, dimensional schemas, and OLAP queries to produce summary reports; Data Mining uses ML/statistical algorithms (Classification, Clustering, Association) to produce predictive models and rules.",
        "Users: Data Warehouses are designed and maintained by database engineers and BI architects; Data Mining is performed by data scientists and business analysts."
      ],
      diagramTip: "Present as a crisp 4-row two-column comparison table covering Definition, Goal, Order of Execution, Techniques, and End Users.",
      topicId: "adb_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=mF9j6LHtRiw",
        label: "Unit 5 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_25",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Comparison 7) + VVIMP Q-Bank (Unit 5 — 4M)",
      tags: ["Super 25", "Repeated in Super 25 + VVIMP"],
      question: "Compare Data Warehouse, Data Lake, and Data Lakehouse.",
      answer: [
        "Data Types Supported: Data Warehouse stores cleaned structured tabular data; Data Lake stores raw structured, semi-structured, and unstructured data; Data Lakehouse supports all data types cleanly in one system.",
        "Schema Strategy: Data Warehouse enforces strict Schema-on-Write; Data Lake uses flexible Schema-on-Read; Data Lakehouse provides both open storage flexibility and optional schema enforcement.",
        "ACID & Reliability: Data Warehouse provides full ACID transactions and fine-grained security; traditional Data Lakes lack native ACID compliance (risking data swamps); Data Lakehouse adds full ACID transaction support directly on lake storage.",
        "Best Workloads: Warehouses excel at SQL/BI reporting; Lakes fit low-cost raw archival and data science; Lakehouses unify BI reporting, SQL analytics, and machine learning without duplicate copies."
      ],
      diagramTip: "Draw a clean 3-column comparison table (Data Warehouse | Data Lake | Data Lakehouse) across Data Types, Schema, ACID Support, Cost, and Use Cases.",
      topicId: "adb_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=mF9j6LHtRiw",
        label: "Unit 5 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_26",
      unit: "U5",
      marks: 6,
      isRepeat: false,
      repeatInfo: "Super 25 Core IMP (Unit 5 — Q16)",
      tags: ["Super 25", "High Priority"],
      question: "What are the major Components of a Data Warehouse?",
      answer: [
        "Source Data Component: Feeds raw data into the warehouse from four origins — Production (OLTP) data, Internal enterprise files, Archived historical records, and External third-party feeds.",
        "Data Staging Component: Intermediate workspace where Extraction, Cleaning, Transformation, and Integration prepare raw source feeds before loading.",
        "Data Storage Component: Central repository storing organized historical data across the Enterprise Data Warehouse, subject-specific Data Marts, and Metadata catalogs.",
        "Information Delivery & Management Components: Delivers actionable insights via OLAP tools, ad-hoc queries, BI dashboards, and data mining, supported by Metadata Management and Control services."
      ],
      diagramTip: "Draw a left-to-right 4-block architecture diagram: Source Data -> Data Staging (ETL) -> Data Storage (DW + Data Marts + Metadata) -> Information Delivery (Reports/OLAP/Mining).",
      topicId: "adb_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=mF9j6LHtRiw",
        label: "Unit 5 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_27",
      unit: "U1",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 25 Core IMP (Unit 1 — Q24)",
      tags: ["Super 25", "High Priority"],
      question: "With the help of a diagram, describe a Transaction Server.",
      answer: [
        "A Transaction Server (also called a Query Server) provides an interface where client applications send high-level SQL requests for execution on the server machine.",
        "It manages scheduling, concurrency control (locks), buffer caching, and crash recovery centrally so multiple concurrent users never corrupt shared records.",
        "Workflow: Client sends read/write transaction request over the network -> Server Query/Transaction Manager validates and executes it against disk storage -> Server returns only the final result or commit confirmation.",
        "Real-World Examples: Core banking fund-transfer systems, railway/airline booking backends, and Microsoft Transaction Server (MTS)."
      ],
      diagramTip: "Draw Client Processes communicating via Network/RPC to the Transaction Server containing Process Manager, Lock Manager, Query Processor, and Storage Manager connected to Disk.",
      topicId: "adb_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=dYBryJX6-2A",
        label: "Unit 1 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_28",
      unit: "U4",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 25 Core IMP (Unit 4 — Comparison)",
      tags: ["Super 25", "High Priority"],
      question: "Differentiate between Structured Data and Unstructured Data.",
      answer: [
        "Format & Organization: Structured data follows a strict predefined tabular schema (rows and columns); Unstructured data has no fixed data model or tabular layout.",
        "Storage Systems: Structured data is stored in Relational DBMS tables and spreadsheets; Unstructured data is stored in NoSQL databases, Data Lakes, or object file stores.",
        "Querying & Search: Structured data is easily searched and aggregated using SQL; Unstructured data requires NLP, full-text indexing, metadata tagging, or machine learning to analyze.",
        "Examples: Structured includes student mark sheets, banking ledgers, and inventory tables; Unstructured includes raw text emails, images, audio clips, videos, and social media posts."
      ],
      diagramTip: "Present as a clean 4-row two-column table comparing Schema, Storage, Analysis Tools, Scalability, and Real-World Examples.",
      topicId: "adb_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=zfVbVNfoCSs",
        label: "Unit 4 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_29",
      unit: "U4",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 25 Core IMP (Unit 4 — NoSQL Matrix)",
      tags: ["Super 25", "High Priority"],
      question: "Compare Column-Oriented, Document-Store, Key-Value Store, and Graph-Store NoSQL databases.",
      answer: [
        "Schema & Data Unit: Key-Value stores opaque values by unique key; Document stores nested JSON/BSON documents; Column-Oriented stores sparse column families; Graph stores connected nodes and edges.",
        "Query & Filtering Power: Key-Value supports only primary-key lookups; Document and Column stores support rich secondary-index filtering and partial updates; Graph excels at multi-hop relationship traversal.",
        "Update & Scaling Characteristics: Key-Value and Column stores deliver ultra-fast high-volume batch writes across clusters; Document stores balance flexible updates with rich queries.",
        "Best Fit Applications: Key-Value for session caching (Redis), Document for catalogs/profiles (MongoDB), Column-Oriented for time-series/IoT logs (Cassandra), and Graph for social networks and fraud detection (Neo4j)."
      ],
      diagramTip: "Draw a 4-column comparison matrix (Key-Value | Document | Column-Oriented | Graph) with rows for Data Model, Partial Updates, Query Filtering, and Examples.",
      topicId: "adb_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=zfVbVNfoCSs",
        label: "Unit 4 Exam-Special Lecture",
        match: "unit"
      }
    },
    {
      id: "adbms_imp_30",
      unit: "U2",
      marks: 6,
      isRepeat: false,
      repeatInfo: "VVIMP Q-Bank Core IMP (Unit 2 — 6M)",
      tags: ["VVIMP Q-Bank", "High Priority"],
      question: "Explain Transaction Processing Systems in Parallel and Distributed Databases.",
      answer: [
        "Transaction processing in parallel and distributed systems coordinates concurrent read/write sub-transactions across multiple CPUs or remote sites while preserving global ACID properties.",
        "Parallel Transaction Processing: Partitions data across disks/processors to run many independent transactions simultaneously (inter-transaction parallelism) or split one heavy query across CPUs (intra-transaction parallelism).",
        "Distributed Transaction Processing: A global Transaction Manager (Coordinator) splits a transaction into local sub-transactions executed by participant sites across the network.",
        "Two-Phase Commit (2PC) Protocol ensures global atomicity: in Phase 1 (Prepare), the Coordinator asks all participants to vote Commit/Abort; in Phase 2 (Commit/Abort), the Coordinator sends Global-Commit only if every site voted Commit, otherwise all sites roll back."
      ],
      diagramTip: "Draw the Two-Phase Commit (2PC) message sequence between Coordinator and Participant Sites: Phase 1 (Prepare -> Vote-Commit/Abort) and Phase 2 (Global-Commit/Abort -> Ack).",
      topicId: "adb_u2_t3",
      video: {
        url: "https://www.youtube.com/watch?v=hoh8Q9z9iTk",
        label: "Unit 2 Exam-Special Lecture",
        match: "unit"
      }
    }
  ];
})();
