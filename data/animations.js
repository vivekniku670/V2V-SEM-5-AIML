/* ==========================================================================
   Manim Animation Registry + Official MSBTE K-Scheme PDF Metadata
   Attaches all 18 Manim Community v0.22.1 concept animations & syllabus scheme
   info directly onto window.MSBTE_DATA.subjects[code]
   ========================================================================== */
(function () {
  "use strict";
  if (!window.MSBTE_DATA || !window.MSBTE_DATA.subjects) return;

  const OFFICIAL_SCHEME = {
    "315329": {
      type: "Elective 1 (DSE)",
      faTh: 30, saTh: 70, totalTh: 100, minTh: 40, practical: "25 FA-PR + 25# SA-PR", grandTotal: 150,
      sourcePdf: "315329-NATURAL LANGUAGE PROCESSING.pdf + 5th sem syllabus.pdf",
      specTable: "U1: 12M • U2: 16M • U3: 16M • U4: 14M • U5: 12M (Total 70M)"
    },
    "315326": {
      type: "K-Scheme Sem 5 Theory",
      faTh: 30, saTh: 70, totalTh: 100, minTh: 40, practical: "25 FA-PR + 25 SA-PR", grandTotal: 150,
      sourcePdf: "5th sem syllabus.pdf + NotebookLM PYQs (W25/S26)",
      specTable: "U1: 16M • U2: 16M • U3: 12M • U4: 12M • U5: 14M (Total 70M)"
    },
    "315321": {
      type: "K-Scheme Sem 5 Theory",
      faTh: 30, saTh: 70, totalTh: 100, minTh: 40, practical: "25 FA-PR + 25 SA-PR", grandTotal: 150,
      sourcePdf: "5th sem syllabus.pdf + NotebookLM PYQs (W25/S26)",
      specTable: "U1: 12M • U2: 16M • U3: 14M • U4: 14M • U5: 14M (Total 70M)"
    },
    "315324": {
      type: "Elective 1 (DSE — ADM)",
      faTh: 30, saTh: 70, totalTh: 100, minTh: 40, practical: "25 FA-PR + 25# SA-PR", grandTotal: 150,
      sourcePdf: "5th sem syllabus.pdf + NotebookLM Super 25",
      specTable: "U1: 14M • U2: 14M • U3: 14M • U4: 14M • U5: 14M (Total 70M)"
    },
    "315325": {
      type: "K-Scheme Sem 5 Elective",
      faTh: 30, saTh: 70, totalTh: 100, minTh: 40, practical: "25 FA-PR + 25# SA-PR", grandTotal: 150,
      sourcePdf: "5th sem syllabus.pdf + NotebookLM Super 25",
      specTable: "U1: 14M • U2: 14M • U3: 14M • U4: 14M • U5: 14M (Total 70M)"
    },
    "315330": {
      type: "Compulsory Core (DSE — AMA)",
      faTh: 30, saTh: 70, totalTh: 100, minTh: 40, practical: "25 FA-PR + 25@ SA-PR + 25 SLA", grandTotal: 175,
      sourcePdf: "5th sem syllabus.pdf + NotebookLM Super 25",
      specTable: "U1: 12M • U2: 14M • U3: 16M • U4: 14M • U5: 14M (Total 70M)"
    }
  };

  const ANIM_CATALOG = {
    "315329": [
      {
        id: "anim-nlp-1",
        mp4: "animations/nlp_pipeline.mp4",
        title: "NLP Preprocessing Pipeline (Stemming vs Lemmatization)",
        subtitle: "Watch a raw sentence split into tokens, drop stopwords, and compare Stemming vs Lemmatization.",
        unit: "Unit 2 (16M)",
        topicIds: ["nlp_u2_t2", "nlp_u2_t1", "nlp_u2_t3"],
        examTip: "Stemming chops suffixes blindly ('studies' → 'studi'); Lemmatization uses WordNet ('better' → 'good')."
      },
      {
        id: "anim-nlp-2",
        mp4: "animations/nlp_tfidf.mp4",
        title: "Bag of Words & TF-IDF Weighting",
        subtitle: "See why common words like 'the' drop to 0 while unique keywords like 'NLP' shoot up!",
        unit: "Unit 4 (14M)",
        topicIds: ["nlp_u4_t1", "nlp_u4_t2"],
        examTip: "TF-IDF = TF(t,d) × log(N / df). High score = frequent in this doc, rare across other docs."
      },
      {
        id: "anim-nlp-3",
        mp4: "animations/nlp_parse_tree.mp4",
        title: "POS Tagging & Constituency Parse Tree",
        subtitle: "Watch 'The cat chased mice' transform into POS tags (DT, NN, VBD) and an S → NP + VP tree.",
        unit: "Unit 3 (16M)",
        topicIds: ["nlp_u3_t3", "nlp_u3_t1", "nlp_u3_t4"],
        examTip: "Draw S → NP + VP with DT/NN under NP and VBD/NNS under VP for full 4 marks!"
      }
    ],
    "315326": [
      {
        id: "anim-dan-1",
        mp4: "animations/dan_regression.mp4",
        title: "Linear Regression & Best-Fit Line (y = mx + c)",
        subtitle: "See how Ordinary Least Squares rotates the line to shrink squared residual errors to minimum.",
        unit: "Unit 2 (16M)",
        topicIds: ["dan_u2_t3"],
        examTip: "Mention Residual Error = (Actual y − Predicted ŷ) and Least Squares minimizes Σ(y − ŷ)²."
      },
      {
        id: "anim-dan-2",
        mp4: "animations/dan_boxplot_iqr.mp4",
        title: "5-Number Summary, IQR & Outlier Fences",
        subtitle: "Visual walkthrough of Min, Q1, Median, Q3, Max, IQR box, and how 1.5×IQR flags outliers.",
        unit: "Unit 2 (16M)",
        topicIds: ["dan_u2_t2", "dan_u2_t1"],
        examTip: "Upper Fence = Q3 + 1.5×IQR; Lower Fence = Q1 − 1.5×IQR. Anything outside is an Outlier!"
      },
      {
        id: "anim-dan-3",
        mp4: "animations/dan_clt_bell.mp4",
        title: "Central Limit Theorem & 68-95-99.7 Bell Curve",
        subtitle: "Watch the Normal Distribution curve and its ±1σ, ±2σ, ±3σ probability zones light up.",
        unit: "Unit 1 (16M)",
        topicIds: ["dan_u1_t2", "dan_u1_t1"],
        examTip: "CLT holds when sample size n ≥ 30: sample means follow a Normal bell curve around μ."
      }
    ],
    "315321": [
      {
        id: "anim-acn-1",
        mp4: "animations/acn_subnetting.mp4",
        title: "IPv4 Subnetting: Borrowing Host Bits (/24 → /26)",
        subtitle: "See 2 borrowed bits split 192.168.1.0/24 into 4 clean subnets with 62 usable hosts each.",
        unit: "Unit 1 (12M)",
        topicIds: ["acn_u1_t1", "acn_u1_t2"],
        examTip: "Subnets = 2^(borrowed bits) | Usable Hosts = 2^(host bits) − 2 (minus Network & Broadcast)."
      },
      {
        id: "anim-acn-2",
        mp4: "animations/acn_tcp_handshake.mp4",
        title: "TCP 3-Way Handshake (SYN → SYN-ACK → ACK)",
        subtitle: "Follow exact sequence and acknowledgement numbers between Client and Server before data flows.",
        unit: "Unit 3 (14M)",
        topicIds: ["acn_u3_t1"],
        examTip: "Always label seq & ack numbers: Client SYN(100) → Server SYN-ACK(300, ack=101) → Client ACK(301)."
      },
      {
        id: "anim-acn-3",
        mp4: "animations/acn_dijkstra.mp4",
        title: "Dijkstra Shortest Path Routing (OSPF / LSR)",
        subtitle: "Watch routers update shortest distance step-by-step to discover A → B → C → D (cost 5).",
        unit: "Unit 2 (16M)",
        topicIds: ["acn_u2_t1"],
        examTip: "LSR (OSPF) uses Dijkstra's algorithm with complete topology map; DVR (RIP) uses Bellman-Ford."
      }
    ],
    "315324": [
      {
        id: "anim-adb-1",
        mp4: "animations/adbms_tx_states.mp4",
        title: "ACID Properties & Transaction State Machine",
        subtitle: "Follow a ₹500 bank transfer through Active → Committed AND a crash Rollback → Aborted.",
        unit: "Unit 1 (14M)",
        topicIds: ["adb_u1_t2", "adb_u1_t1"],
        examTip: "Draw all 5 states (Active, Partially Committed, Committed, Failed, Aborted) with arrows!"
      },
      {
        id: "anim-adb-2",
        mp4: "animations/adbms_2pl_deadlock.mp4",
        title: "Two-Phase Locking (2PL) & Deadlock Wait-For Graph",
        subtitle: "See Growing vs Shrinking lock phases and how a T1 ↔ T2 cycle signals Deadlock.",
        unit: "Unit 1 (14M)",
        topicIds: ["adb_u1_t3"],
        examTip: "In 2PL, once a transaction releases its first lock (Lock Point), it can NEVER acquire a new lock."
      },
      {
        id: "anim-adb-3",
        mp4: "animations/adbms_cap_nosql.mp4",
        title: "NoSQL CAP Theorem: Pick Any 2 of 3",
        subtitle: "Watch Consistency, Availability, and Partition Tolerance pair up into CP (MongoDB), AP (Cassandra), CA (SQL).",
        unit: "Unit 4 (14M)",
        topicIds: ["adb_u4_t1", "adb_u4_t2"],
        examTip: "Since network partitions (P) are unavoidable in distributed systems, NoSQL chooses CP or AP."
      }
    ],
    "315325": [
      {
        id: "anim-clc-1",
        mp4: "animations/clc_service_models.mp4",
        title: "Cloud Delivery Models: IaaS vs PaaS vs SaaS",
        subtitle: "Watch who manages each layer across On-Prem, IaaS (EC2), PaaS (GAE), and SaaS (Gmail).",
        unit: "Unit 1 (14M)",
        topicIds: ["clc_u1_t2", "clc_u1_t1"],
        examTip: "Draw the 5-layer stack shading User vs Cloud Provider — instant full marks on 4M/6M questions!"
      },
      {
        id: "anim-clc-2",
        mp4: "animations/clc_hypervisor.mp4",
        title: "Virtualization: Type-1 vs Type-2 Hypervisor",
        subtitle: "Side-by-side comparison of Bare-Metal ESXi/Xen vs Hosted VirtualBox with Host OS overhead.",
        unit: "Unit 2 (14M)",
        topicIds: ["clc_u2_t1"],
        examTip: "Type-1 sits directly on Hardware (high speed, enterprise); Type-2 runs on top of a Host OS."
      },
      {
        id: "anim-clc-3",
        mp4: "animations/clc_live_migration.mp4",
        title: "Live VM Migration (Zero-Downtime Move)",
        subtitle: "Watch Pre-Copy RAM transfer and Stop-and-Copy dirty page sync move a live VM from Host A to Host B.",
        unit: "Unit 2 (14M)",
        topicIds: ["clc_u2_t2", "clc_u3_t1"],
        examTip: "Remember the 3 key steps: Reserve on Target → Iterative Pre-Copy RAM → Stop-and-Copy Switchover."
      }
    ],
    "315330": [
      {
        id: "anim-ama-1",
        mp4: "animations/ama_hill_climbing.mp4",
        title: "Hill Climbing: Local Max, Plateau & Global Max",
        subtitle: "Watch a greedy agent get stuck on a Local Maximum, then escape to the Global Max via Random Restart!",
        unit: "Unit 2 (14M)",
        topicIds: ["ama-u2-t2", "ama-u2-t1"],
        examTip: "Label Local Max, Plateau, Shoulder, and Global Max on the curve + list Simple/Steepest/Stochastic."
      },
      {
        id: "anim-ama-2",
        mp4: "animations/ama_bayes_medical.mp4",
        title: "Bayes' Theorem Visually (Super 25 Medical 15.38%)",
        subtitle: "Step-by-step probability tree solving P(Disease | Positive) = 0.0090 / 0.0585 = 15.38%!",
        unit: "Unit 3 (16M)",
        topicIds: ["ama-u3-t2", "ama-u3-t1"],
        examTip: "Always compute Total Evidence P(Pos) = TP + FP first, then divide TP / P(Pos)."
      },
      {
        id: "anim-ama-3",
        mp4: "animations/ama_overfit_roc.mp4",
        title: "Underfitting vs Good Fit vs Overfitting",
        subtitle: "Compare Straight Line (Underfit), Smooth Curve (Good Fit), and Noise-Memorizing Zigzag (Overfit).",
        unit: "Unit 5 (14M)",
        topicIds: ["ama-u5-t1", "ama-u5-t2", "ama-u4-t2"],
        examTip: "Overfit = High Train, Poor Test (Fix: Regularization/Dropout); Underfit = Poor Train & Test."
      }
    ]
  };

  Object.keys(window.MSBTE_DATA.subjects).forEach((code) => {
    const subj = window.MSBTE_DATA.subjects[code];
    subj.officialScheme = OFFICIAL_SCHEME[code] || null;
    const anims = ANIM_CATALOG[code] || [];
    subj.animations = anims;

    // Attach primary animation onto matching syllabus topics
    const topicToAnim = {};
    anims.forEach((a) => {
      (a.topicIds || []).forEach((tid) => {
        if (!topicToAnim[tid]) topicToAnim[tid] = a;
      });
    });

    (subj.units || []).forEach((u) => {
      (u.topics || []).forEach((t) => {
        if (topicToAnim[t.id]) {
          t.anim = topicToAnim[t.id];
        }
      });
    });
  });
})();
