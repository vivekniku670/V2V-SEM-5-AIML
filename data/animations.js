/* ==========================================================================
   Manim Animation Registry (24 Videos) + Rich 10th-Grade Lesson Enricher
   - Maps 100% of topics across all 6 subjects to a live Manim animation
   - Adds rich plain-English stories, step-by-step walkthroughs, real-world
     worked examples, and MSBTE full-marks answer blueprints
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
        id: "anim-nlp-0",
        mp4: "animations/nlp_what_is_nlp.mp4",
        title: "What is NLP? (NLU + NLG & Ambiguity)",
        subtitle: "Watch how Siri/ChatGPT listens (NLU), resolves double-meaning words ('bank'), and replies (NLG).",
        unit: "Unit 1 (12M)",
        units: ["U1"],
        topicIds: ["nlp_u1_t1", "nlp_u1_t2", "nlp_u1_t3", "nlp_u1_t4", "nlp_u1_t5"],
        examTip: "Always split NLP into NLU (Reading/Ears) + NLG (Writing/Mouth) and give the 'bank' ambiguity example."
      },
      {
        id: "anim-nlp-1",
        mp4: "animations/nlp_pipeline.mp4",
        title: "NLP Preprocessing Pipeline (Stemming vs Lemmatization)",
        subtitle: "Watch a raw sentence split into tokens, drop stopwords, and compare Stemming vs Lemmatization.",
        unit: "Unit 2 (16M)",
        units: ["U2"],
        topicIds: ["nlp_u2_t1", "nlp_u2_t2", "nlp_u2_t3", "nlp_u2_t4"],
        examTip: "Stemming chops suffixes blindly ('studies' → 'studi'); Lemmatization uses WordNet ('better' → 'good')."
      },
      {
        id: "anim-nlp-3",
        mp4: "animations/nlp_parse_tree.mp4",
        title: "POS Tagging & Constituency Parse Tree",
        subtitle: "Watch 'The cat chased mice' transform into POS tags (DT, NN, VBD) and an S → NP + VP tree.",
        unit: "Unit 3 (16M)",
        units: ["U3"],
        topicIds: ["nlp_u3_t1", "nlp_u3_t2", "nlp_u3_t3", "nlp_u3_t4"],
        examTip: "Draw S → NP + VP with DT/NN under NP and VBD/NNS under VP for full 4 marks!"
      },
      {
        id: "anim-nlp-2",
        mp4: "animations/nlp_tfidf.mp4",
        title: "Bag of Words & TF-IDF Weighting",
        subtitle: "See why common words like 'the' drop to 0 while unique keywords like 'NLP' shoot up!",
        unit: "Unit 4 (14M)",
        units: ["U4"],
        topicIds: ["nlp_u4_t1", "nlp_u4_t2", "nlp_u4_t3"],
        examTip: "TF-IDF = TF(t,d) × log(N / df). High score = frequent in this doc, rare across other docs."
      },
      {
        id: "anim-nlp-4",
        mp4: "animations/nlp_transformers.mp4",
        title: "Transformer Self-Attention (BERT & GPT)",
        subtitle: "Watch Attention arcs connect 'it' back to 'animal' in parallel — zero RNN bottleneck!",
        unit: "Unit 5 (12M)",
        units: ["U5"],
        topicIds: ["nlp_u5_t1", "nlp_u5_t2"],
        examTip: "Write Attention(Q,K,V) = softmax(Q·Kᵀ / √d) · V and mention parallel processing vs sequential RNNs."
      }
    ],
    "315326": [
      {
        id: "anim-dan-3",
        mp4: "animations/dan_clt_bell.mp4",
        title: "Central Limit Theorem & 68-95-99.7 Bell Curve",
        subtitle: "Watch the Normal Distribution curve and its ±1σ, ±2σ, ±3σ probability zones light up.",
        unit: "Unit 1 (16M)",
        units: ["U1"],
        topicIds: ["dan_u1_t1", "dan_u1_t2"],
        examTip: "CLT holds when sample size n ≥ 30: sample means follow a Normal bell curve around μ."
      },
      {
        id: "anim-dan-2",
        mp4: "animations/dan_boxplot_iqr.mp4",
        title: "5-Number Summary, IQR & Outlier Fences",
        subtitle: "Visual walkthrough of Min, Q1, Median, Q3, Max, IQR box, and how 1.5×IQR flags outliers.",
        unit: "Unit 2 (16M)",
        units: ["U2"],
        topicIds: ["dan_u2_t1", "dan_u2_t2"],
        examTip: "Upper Fence = Q3 + 1.5×IQR; Lower Fence = Q1 − 1.5×IQR. Anything outside is an Outlier!"
      },
      {
        id: "anim-dan-1",
        mp4: "animations/dan_regression.mp4",
        title: "Linear Regression & Best-Fit Line (y = mx + c)",
        subtitle: "See how Ordinary Least Squares rotates the line to shrink squared residual errors to minimum.",
        unit: "Unit 2 (16M)",
        units: ["U2"],
        topicIds: ["dan_u2_t3"],
        examTip: "Mention Residual Error = (Actual y − Predicted ŷ) and Least Squares minimizes Σ(y − ŷ)²."
      },
      {
        id: "anim-dan-4",
        mp4: "animations/dan_pivot_charts.mp4",
        title: "Excel Pivot Table 4 Drop Zones & Dashboards",
        subtitle: "See Filters, Columns, Rows, and Values transform 10,000 raw rows into a 1-click summary.",
        unit: "Units 3–5 (38M)",
        units: ["U3", "U4", "U5"],
        topicIds: ["dan_u3_t1", "dan_u4_t1", "dan_u5_t1"],
        examTip: "Always list all 4 Pivot Drop Zones (Filters, Columns, Rows, Values) + Slicers & Chart/Plot Area!"
      }
    ],
    "315321": [
      {
        id: "anim-acn-1",
        mp4: "animations/acn_subnetting.mp4",
        title: "IPv4 Subnetting: Borrowing Host Bits (/24 → /26)",
        subtitle: "See 2 borrowed bits split 192.168.1.0/24 into 4 clean subnets with 62 usable hosts each.",
        unit: "Unit 1 (12M)",
        units: ["U1"],
        topicIds: ["acn_u1_t1", "acn_u1_t2"],
        examTip: "Subnets = 2^(borrowed bits) | Usable Hosts = 2^(host bits) − 2 (minus Network & Broadcast)."
      },
      {
        id: "anim-acn-3",
        mp4: "animations/acn_dijkstra.mp4",
        title: "Dijkstra Shortest Path Routing (OSPF / LSR)",
        subtitle: "Watch routers update shortest distance step-by-step to discover A → B → C → D (cost 5).",
        unit: "Unit 2 (16M)",
        units: ["U2"],
        topicIds: ["acn_u2_t1"],
        examTip: "LSR (OSPF) uses Dijkstra's algorithm with complete topology map; DVR (RIP) uses Bellman-Ford."
      },
      {
        id: "anim-acn-2",
        mp4: "animations/acn_tcp_handshake.mp4",
        title: "TCP 3-Way Handshake (SYN → SYN-ACK → ACK)",
        subtitle: "Follow exact sequence and acknowledgement numbers between Client and Server before data flows.",
        unit: "Units 3–5 (42M)",
        units: ["U3", "U4", "U5"],
        topicIds: ["acn_u3_t1", "acn_u4_t1", "acn_u5_t1"],
        examTip: "Always label seq & ack numbers: Client SYN(100) → Server SYN-ACK(300, ack=101) → Client ACK(301)."
      }
    ],
    "315324": [
      {
        id: "anim-adb-1",
        mp4: "animations/adbms_tx_states.mp4",
        title: "ACID Properties & Transaction State Machine",
        subtitle: "Follow a ₹500 bank transfer through Active → Committed AND a crash Rollback → Aborted.",
        unit: "Unit 1 (14M)",
        units: ["U1"],
        topicIds: ["adb_u1_t1", "adb_u1_t2"],
        examTip: "Draw all 5 states (Active, Partially Committed, Committed, Failed, Aborted) with arrows!"
      },
      {
        id: "anim-adb-2",
        mp4: "animations/adbms_2pl_deadlock.mp4",
        title: "Two-Phase Locking (2PL) & Deadlock Wait-For Graph",
        subtitle: "See Growing vs Shrinking lock phases and how a T1 ↔ T2 cycle signals Deadlock.",
        unit: "Unit 1 (14M)",
        units: ["U1"],
        topicIds: ["adb_u1_t3"],
        examTip: "In 2PL, once a transaction releases its first lock (Lock Point), it can NEVER acquire a new lock."
      },
      {
        id: "anim-adb-4",
        mp4: "animations/adbms_parallel.mp4",
        title: "Parallel DB Architectures: Shared Memory vs Disk vs Nothing",
        subtitle: "Compare how CPUs share RAM and Disks across the 3 classic parallel database architectures.",
        unit: "Units 2–3 (28M)",
        units: ["U2", "U3"],
        topicIds: ["adb_u2_t1", "adb_u2_t2", "adb_u2_t3", "adb_u3_t1", "adb_u3_t2"],
        examTip: "Shared Nothing scales best for cloud/big data because each node has its own CPU + RAM + Disk."
      },
      {
        id: "anim-adb-3",
        mp4: "animations/adbms_cap_nosql.mp4",
        title: "NoSQL CAP Theorem: Pick Any 2 of 3",
        subtitle: "Watch Consistency, Availability, and Partition Tolerance pair up into CP (MongoDB), AP (Cassandra), CA (SQL).",
        unit: "Units 4–5 (28M)",
        units: ["U4", "U5"],
        topicIds: ["adb_u4_t1", "adb_u4_t2", "adb_u5_t1", "adb_u5_t2"],
        examTip: "Since network partitions (P) are unavoidable in distributed systems, NoSQL chooses CP or AP."
      }
    ],
    "315325": [
      {
        id: "anim-clc-1",
        mp4: "animations/clc_service_models.mp4",
        title: "Cloud Delivery Models: IaaS vs PaaS vs SaaS",
        subtitle: "Watch who manages each layer across On-Prem, IaaS (EC2), PaaS (GAE), and SaaS (Gmail).",
        unit: "Unit 1 & 5 (28M)",
        units: ["U1", "U5"],
        topicIds: ["clc_u1_t1", "clc_u1_t2", "clc_u5_t1", "clc_u5_t2"],
        examTip: "Draw the 5-layer stack shading User vs Cloud Provider — instant full marks on 4M/6M questions!"
      },
      {
        id: "anim-clc-2",
        mp4: "animations/clc_hypervisor.mp4",
        title: "Virtualization: Type-1 vs Type-2 Hypervisor",
        subtitle: "Side-by-side comparison of Bare-Metal ESXi/Xen vs Hosted VirtualBox with Host OS overhead.",
        unit: "Unit 2 (14M)",
        units: ["U2"],
        topicIds: ["clc_u2_t1"],
        examTip: "Type-1 sits directly on Hardware (high speed, enterprise); Type-2 runs on top of a Host OS."
      },
      {
        id: "anim-clc-3",
        mp4: "animations/clc_live_migration.mp4",
        title: "Live VM Migration (Zero-Downtime Move)",
        subtitle: "Watch Pre-Copy RAM transfer and Stop-and-Copy dirty page sync move a live VM from Host A to Host B.",
        unit: "Units 2–4 (42M)",
        units: ["U2", "U3", "U4"],
        topicIds: ["clc_u2_t2", "clc_u3_t1", "clc_u4_t1", "clc_u4_t2"],
        examTip: "Remember the 3 key steps: Reserve on Target → Iterative Pre-Copy RAM → Stop-and-Copy Switchover."
      }
    ],
    "315330": [
      {
        id: "anim-ama-0",
        mp4: "animations/ama_agents.mp4",
        title: "Intelligent Agent Architecture & 5 Types of AI Agents",
        subtitle: "Watch a percept travel from Environment → Sensors → Brain → Effectors in a continuous loop!",
        unit: "Unit 1 (12M)",
        units: ["U1"],
        topicIds: ["ama-u1-t1", "ama-u1-t2"],
        examTip: "Draw the 4-box loop and name 1 example per agent: Thermostat (Reflex), Stock AI (Utility), Netflix (Learning)."
      },
      {
        id: "anim-ama-1",
        mp4: "animations/ama_hill_climbing.mp4",
        title: "Hill Climbing: Local Max, Plateau & Global Max",
        subtitle: "Watch a greedy agent get stuck on a Local Maximum, then escape to the Global Max via Random Restart!",
        unit: "Unit 2 (14M)",
        units: ["U2"],
        topicIds: ["ama-u2-t1", "ama-u2-t2"],
        examTip: "Label Local Max, Plateau, Shoulder, and Global Max on the curve + list Simple/Steepest/Stochastic."
      },
      {
        id: "anim-ama-4",
        mp4: "animations/ama_chaining.mp4",
        title: "Forward vs Backward Chaining Inference Rules",
        subtitle: "See Data-Driven (Rain → Wet Road → Accident) vs Goal-Driven (Accident? → Check Rain) visually!",
        unit: "Unit 3 (16M)",
        units: ["U3"],
        topicIds: ["ama-u3-t1"],
        examTip: "Forward = Detective following clues (Facts → Goal); Backward = Testing a suspect (Goal → Facts)."
      },
      {
        id: "anim-ama-2",
        mp4: "animations/ama_bayes_medical.mp4",
        title: "Bayes' Theorem Visually (Super 25 Medical 15.38%)",
        subtitle: "Step-by-step probability tree solving P(Disease | Positive) = 0.0090 / 0.0585 = 15.38%!",
        unit: "Unit 3 (16M)",
        units: ["U3"],
        topicIds: ["ama-u3-t2"],
        examTip: "Always compute Total Evidence P(Pos) = TP + FP first, then divide TP / P(Pos)."
      },
      {
        id: "anim-ama-3",
        mp4: "animations/ama_overfit_roc.mp4",
        title: "Underfitting vs Good Fit vs Overfitting",
        subtitle: "Compare Straight Line (Underfit), Smooth Curve (Good Fit), and Noise-Memorizing Zigzag (Overfit).",
        unit: "Units 4–5 (28M)",
        units: ["U4", "U5"],
        topicIds: ["ama-u4-t1", "ama-u4-t2", "ama-u5-t1", "ama-u5-t2"],
        examTip: "Overfit = High Train, Poor Test (Fix: Regularization/Dropout); Underfit = Poor Train & Test."
      }
    ]
  };

  // Curated deep-dive stories & concrete worked examples for flagship topics
  const DEEP_GUIDES = {
    "nlp_u1_t1": {
      why: "Every time you use WhatsApp voice typing, Google Translate, YouTube auto-captions, or ChatGPT, NLP is working behind the scenes to bridge messy human words and strict binary computer code.",
      example: "Example in action: You tell Alexa 'Play Arijit Singh songs'. NLU extracts Intent = PlayMusic + Artist = Arijit Singh. NLG replies 'Playing Arijit Singh on Spotify.'",
      mistake: "Don't just write 'NLP means computer understands language' — MSBTE examiners check specifically for the two halves: NLU (Understanding) + NLG (Generation)."
    },
    "nlp_u2_t2": {
      why: "Without reducing words to their root, a search engine treats 'play', 'playing', and 'played' as 3 completely different words — wasting RAM and hurting accuracy.",
      example: "Side-by-side: Input = 'studies' → Stemmer chops it to 'studi' (not a real English word, super fast). Lemmatizer checks WordNet dictionary → 'study' (real root word, slightly slower).",
      mistake: "Never forget to mention the dictionary lookup (WordNet) — that's the #1 difference examiners grade in 4-mark comparison tables."
    },
    "nlp_u4_t1": {
      why: "Machine learning models only understand numbers, never raw text. TF-IDF converts sentences into smart numbers where rare keywords matter much more than filler words like 'the' or 'is'.",
      example: "If 'the' appears in 100/100 documents, IDF = log(100/100) = log(1) = 0, so TF-IDF becomes 0! If 'Transformer' appears in only 2/100 docs, its IDF is high, making it a strong keyword.",
      mistake: "Always write BOTH formulas: TF = (count of word in doc / total words) and IDF = log(Total Docs N / Docs containing word df)."
    },
    "dan_u2_t2": {
      why: "One billionaire walking into a room changes the average salary (Mean) wildly, but the Median and IQR Boxplot stay completely calm and immediately catch that extreme outlier.",
      example: "Data: Q1 = 30, Q3 = 60 → IQR = 60 − 30 = 30. Upper Fence = 60 + 1.5(30) = 105. Lower Fence = 30 − 1.5(30) = −15. A score of 120 is flagged as an Outlier!",
      mistake: "Students often forget the 1.5 multiplier in Q3 + 1.5×IQR — write that formula clearly inside a box in the exam!"
    },
    "acn_u1_t1": {
      why: "Imagine a college with 4 departments sharing one giant Wi-Fi hallway — broadcast traffic would jam everyone! Subnetting puts neat digital walls between departments using host bits.",
      example: "Given 192.168.1.0/24, need 4 subnets: borrow 2 bits (2² = 4) → new mask /26 (255.255.255.192). Block size = 256 − 192 = 64 → .0, .64, .128, .192 (62 usable hosts each!).",
      mistake: "Always subtract 2 for Usable Hosts (2^h − 2) because the first IP is Network ID and the last IP is Broadcast ID."
    },
    "acn_u3_t1": {
      why: "TCP is like sending registered courier parcels with signature receipts — before sending even 1 byte of data, both sides shake hands 3 times to sync starting packet numbers.",
      example: "Step 1: Client sends SYN (seq=100). Step 2: Server replies SYN-ACK (seq=300, ack=101). Step 3: Client replies ACK (ack=301). Now data flows reliably!",
      mistake: "Draw the two vertical timelines (Client & Server) with slanted diagonal arrows — horizontal flat arrows lose marks in MSBTE."
    },
    "adb_u1_t2": {
      why: "If your phone loses power halfway through a ₹500 UPI transfer (after debiting you, before crediting your friend), ACID Atomicity guarantees the bank rolls back ₹500 to your account automatically.",
      example: "Happy path: Active → Partially Committed → Committed (saved to disk). Crash path: Active → Failed → Aborted (Rollback restores original balance).",
      mistake: "Always include ALL 5 states — students frequently forget 'Partially Committed' between Active and Committed."
    },
    "clc_u1_t2": {
      why: "Cloud models are simply about how much DIY work you want to do vs pay AWS/Google to handle — from renting bare virtual servers (IaaS) to opening Gmail in a browser (SaaS).",
      example: "Pizza Analogy: On-Prem = cook from scratch; IaaS = rent a kitchen (AWS EC2); PaaS = order pizza delivery (Google App Engine); SaaS = dine at a restaurant (Gmail).",
      mistake: "Give 2 real industry examples for each model (IaaS: AWS EC2/Azure VM; PaaS: GAE/Heroku; SaaS: Gmail/Salesforce) to lock in full marks."
    },
    "ama-u3-t2": {
      why: "Human intuition gets fooled by rare events! Even a 90% accurate medical test produces mostly false alarms if the disease affects only 1% of people — Bayes' Theorem gives the exact mathematical truth.",
      example: "Super 25 Exact Numbers: TP = 0.90 × 0.01 = 0.009; FP = 0.05 × 0.99 = 0.0495. Total Positive = 0.0585. Actual chance = 0.009 / 0.0585 = 15.38%!",
      mistake: "Never plug P(Positive) = 0.90 directly into the denominator — always calculate Total Evidence = (TP + FP) first!"
    },
    "ama-u2-t2": {
      why: "Hill climbing doesn't map the whole mountain — it just checks immediate neighbors and steps uphill. That makes it lightning fast, but easy to fool on bumpy landscapes.",
      example: "If you start climbing at x=1 in fog, you stop at a small peak (Local Max, height 3.3) thinking you reached the top — completely missing Mount Everest (Global Max, height 5.0) nearby!",
      mistake: "Label ALL 4 landscape features on your diagram: Local Maximum, Global Maximum, Plateau, and Shoulder."
    }
  };

  function buildBlueprint(topic, subj) {
    const m = parseInt(String(topic.marks || "4"), 10) || 4;
    if (m <= 2) {
      return [
        "Write a crisp 2-line plain-English definition first.",
        "Add 1 concrete real-world example or formula to guarantee 2/2 marks."
      ];
    }
    if (m >= 6) {
      return [
        "Start with a 2-line definition + draw a clean, labeled diagram or comparison table (worth 2 marks alone).",
        "Explain 4–6 numbered key points with underlined technical keywords.",
        "Close with 1 worked example, numerical step, or real-world application (" + subj.short + " examiners love examples!)."
      ];
    }
    return [
      "Start with a 1–2 line definition in clear English.",
      "Draw a neat mini diagram / flowchart or 2-column table.",
      "Write 4 crisp bullet points with underlined keywords + 1 practical example."
    ];
  }

  Object.keys(window.MSBTE_DATA.subjects).forEach((code) => {
    const subj = window.MSBTE_DATA.subjects[code];
    subj.officialScheme = OFFICIAL_SCHEME[code] || null;
    const anims = ANIM_CATALOG[code] || [];
    subj.animations = anims;

    const topicToAnim = {};
    const unitToAnim = {};
    anims.forEach((a) => {
      (a.topicIds || []).forEach((tid) => {
        if (!topicToAnim[tid]) topicToAnim[tid] = Object.assign({}, a, { matchType: "exact" });
      });
      (a.units || []).forEach((uid) => {
        if (!unitToAnim[uid]) unitToAnim[uid] = Object.assign({}, a, { matchType: "unit" });
      });
    });

    (subj.units || []).forEach((u) => {
      (u.topics || []).forEach((t) => {
        t.anim = topicToAnim[t.id] || unitToAnim[u.id] || (anims[0] ? Object.assign({}, anims[0], { matchType: "unit" }) : null);
        const guide = DEEP_GUIDES[t.id] || {};
        t.deep = {
          why: guide.why || `In ${subj.name} (${u.title}), mastering "${t.title}" helps you connect theory directly to real ${subj.short} systems and is frequently tested in MSBTE K-Scheme papers.`,
          example: guide.example || (t.formula ? `Key Formula / Syntax to apply: ${t.formula}` : `Real-world check: Connect each step above back to the analogy — "${(t.analogy || "").slice(0, 120)}"`),
          mistake: guide.mistake || (t.tip || "Avoid writing long paragraphs — underline key technical terms and include a neat diagram or table."),
          blueprint: buildBlueprint(t, subj)
        };
      });
    });
  });
})();
