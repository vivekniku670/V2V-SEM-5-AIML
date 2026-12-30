window.MSBTE_DATA.subjects["315330"] = {
  code: "315330",
  short: "AMA",
  name: "Artificial Intelligence & Machine Learning",
  icon: "🤖",
  accent: "#8b5cf6",
  examPattern: "70 Marks End-Sem Theory (Q.1: 10M, Q.2–Q.6: 12M each with internal choice) • 0 PYQs (Practice Papers Only)",
  videos: [
    {
      id: "ama-v1",
      title: "AMA Super 25 Most Important Questions",
      url: "https://www.youtube.com/watch?v=Up43fkRRwvc",
      duration: "30:27",
      kind: "Exam Special",
      scope: "Full Syllabus"
    },
    {
      id: "ama-v2",
      title: "AI Search Algorithms & Heuristic Functions",
      url: "https://www.youtube.com/watch?v=-eASqgz1hM0",
      duration: "14:43",
      kind: "Unit Lecture",
      scope: "Unit 2"
    },
    {
      id: "ama-v3",
      title: "Knowledge Representation, Logic & Bayes' Theorem",
      url: "https://www.youtube.com/watch?v=Z-u25waWQpk",
      duration: "16:50",
      kind: "Unit Lecture",
      scope: "Unit 3"
    },
    {
      id: "ama-v4",
      title: "ML Lifecycle, Supervised & Unsupervised Learning",
      url: "https://www.youtube.com/watch?v=4bAg6EVyKGI",
      duration: "15:18",
      kind: "Unit Lecture",
      scope: "Unit 4"
    },
    {
      id: "ama-v5",
      title: "Confusion Matrix, Error Metrics & ROC-AUC",
      url: "https://www.youtube.com/watch?v=fx88D0ykGdU",
      duration: "18:10",
      kind: "Unit Lecture",
      scope: "Unit 5"
    }
  ],
  units: [
    {
      id: "U1",
      num: 1,
      title: "Intelligent Agents & AI Basics",
      marks: 12,
      topics: [
        {
          id: "ama-u1-t1",
          title: "Structure of an Intelligent Agent",
          badges: ["imp", "fav"],
          marks: 4,
          analogy: "Think of a smart robot vacuum: its camera/bump sensors are eyes (Sensors), its chip decides where to turn (Agent Brain), and its wheels/brush clean the floor (Effectors).",
          svg: `<svg viewBox="0 0 360 120" class="diagram-svg" aria-label="Intelligent Agent Cycle">
            <rect x="10" y="38" width="82" height="44" rx="8" fill="#ede9fe" stroke="#8b5cf6" stroke-width="2"/>
            <text x="51" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">Environment</text>
            <rect x="135" y="12" width="90" height="36" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>
            <text x="180" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Sensors</text>
            <rect x="268" y="38" width="82" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="309" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Agent Brain</text>
            <rect x="135" y="72" width="90" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="180" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Effectors</text>
            <path d="M92 48 L135 30" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>
            <path d="M225 30 L268 48" stroke="#64748b" stroke-width="2"/>
            <path d="M268 72 L225 90" stroke="#64748b" stroke-width="2"/>
            <path d="M135 90 L92 72" stroke="#64748b" stroke-width="2"/>
          </svg>`,
          bullets: [
            "Environment: The external physical or digital world the agent operates in.",
            "Sensors & Percepts: Input devices (camera, GPS) that capture current state.",
            "Agent Brain: Knowledge base + decision-making logic.",
            "Effectors / Actuators: Output parts (motors, screen, API) that perform actions."
          ],
          formula: "Agent = Architecture + Program (Percept Sequence → Action)",
          tip: "Always draw the 4-box loop: Environment → Sensors → Brain → Effectors → Environment.",
          video: { url: "https://www.youtube.com/watch?v=Up43fkRRwvc", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "ama-u1-t2",
          title: "Types of AI Agents & Turing Test",
          badges: ["imp"],
          marks: 4,
          analogy: "A thermostat is a Simple Reflex agent (reacts to now), while Netflix is a Learning Agent (gets smarter from what you watch).",
          svg: `<svg viewBox="0 0 360 110" class="diagram-svg" aria-label="5 Types of AI Agents">
            <rect x="8" y="20" width="64" height="68" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
            <text x="40" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">Simple</text>
            <text x="40" y="64" text-anchor="middle" font-size="9" fill="#475569">Reflex</text>
            <rect x="78" y="20" width="64" height="68" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
            <text x="110" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Model</text>
            <text x="110" y="64" text-anchor="middle" font-size="9" fill="#1d4ed8">Based</text>
            <rect x="148" y="20" width="64" height="68" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="180" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Goal</text>
            <text x="180" y="64" text-anchor="middle" font-size="9" fill="#15803d">Based</text>
            <rect x="218" y="20" width="64" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
            <text x="250" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Utility</text>
            <text x="250" y="64" text-anchor="middle" font-size="9" fill="#b45309">Based</text>
            <rect x="288" y="20" width="64" height="68" rx="6" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1.5"/>
            <text x="320" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Learning</text>
            <text x="320" y="64" text-anchor="middle" font-size="9" fill="#6d28d9">Agent</text>
          </svg>`,
          bullets: [
            "Simple Reflex: Acts only on current percept using if-then rules (e.g., thermostat).",
            "Model-Based: Keeps internal memory/state for partially observable worlds.",
            "Goal-Based & Utility-Based: Pick actions to reach goals or maximize happiness/profit.",
            "Turing Test (1950): AI passes if a blindfolded human interrogator cannot tell it apart from a human."
          ],
          formula: "",
          tip: "Give 1 real-life example for each agent type (Thermostat, Stock AI, Netflix) for full 4 marks.",
          video: { url: "https://www.youtube.com/watch?v=Up43fkRRwvc", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U2",
      num: 2,
      title: "Search Algorithms & Heuristics",
      marks: 14,
      topics: [
        {
          id: "ama-u2-t1",
          title: "Heuristic Function & A* Search",
          badges: ["imp"],
          marks: 4,
          analogy: "Google Maps estimates straight-line distance to your destination (h(n)) plus the road distance already driven (g(n)) to pick the fastest route.",
          svg: `<svg viewBox="0 0 360 110" class="diagram-svg" aria-label="A* Search Formula">
            <rect x="20" y="24" width="90" height="58" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>
            <text x="65" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">g(n)</text>
            <text x="65" y="66" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Actual Cost</text>
            <text x="128" y="58" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">+</text>
            <rect x="145" y="24" width="90" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="190" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">h(n)</text>
            <text x="190" y="66" text-anchor="middle" font-size="9.5" fill="#b45309">Heuristic Est.</text>
            <text x="252" y="58" text-anchor="middle" font-size="18" font-weight="700" fill="#334155">=</text>
            <rect x="270" y="24" width="72" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="306" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">f(n)</text>
            <text x="306" y="66" text-anchor="middle" font-size="9.5" fill="#15803d">Total Est.</text>
          </svg>`,
          bullets: [
            "Heuristic h(n): Smart guess of remaining cost from state n to goal.",
            "8-Puzzle examples: Misplaced Tiles count or Manhattan Distance.",
            "Greedy Best-First Search uses only h(n); A* uses f(n) = g(n) + h(n).",
            "Generate-and-Test is blind trial-and-error; DFS uses a stack systematically."
          ],
          formula: "f(n) = g(n) + h(n)",
          tip: "Always mention both 8-Puzzle heuristics: Misplaced Tiles and Manhattan Distance.",
          video: { url: "https://www.youtube.com/watch?v=-eASqgz1hM0", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-u2-t2",
          title: "Hill Climbing Technique",
          badges: ["imp", "fav"],
          marks: 4,
          analogy: "Imagine climbing a mountain in thick fog: you only step uphill from where you stand, so you might get stuck on a small hill (Local Maximum) instead of Mount Everest (Global Maximum).",
          svg: `<svg viewBox="0 0 360 120" class="diagram-svg" aria-label="Hill Climbing Landscape">
            <path d="M15 105 Q60 45 100 65 Q130 80 155 80 L195 80 Q235 15 275 55 Q310 85 345 105" fill="none" stroke="#8b5cf6" stroke-width="3"/>
            <circle cx="75" cy="57" r="4" fill="#ef4444"/>
            <text x="75" y="45" text-anchor="middle" font-size="9" font-weight="700" fill="#b91c1c">Local Max</text>
            <rect x="150" y="76" width="45" height="8" fill="#fef3c7"/>
            <text x="172" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">Plateau</text>
            <circle cx="250" cy="30" r="4.5" fill="#16a34a"/>
            <text x="250" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Global Max</text>
          </svg>`,
          bullets: [
            "Iterative local search that moves to a better neighbor to maximize an objective function.",
            "Local Maximum: A peak higher than neighbors, but lower than Global Maximum.",
            "Plateau: Flat region where all neighbors have equal value.",
            "3 Types: Simple, Steepest-Ascent (picks best neighbor), and Stochastic (random better)."
          ],
          formula: "",
          tip: "Draw the curve showing Local Max, Plateau, Shoulder, and Global Max for guaranteed 4/4.",
          video: { url: "https://www.youtube.com/watch?v=-eASqgz1hM0", label: "Watch Unit Lecture ▶", match: "exact" }
        }
      ]
    },
    {
      id: "U3",
      num: 3,
      title: "Knowledge, Logic & Bayes' Theorem",
      marks: 16,
      topics: [
        {
          id: "ama-u3-t1",
          title: "Knowledge-Based Agent & Chaining",
          badges: ["imp"],
          marks: 4,
          analogy: "Forward Chaining is like a detective following clues to a suspect (Cause → Effect). Backward Chaining is like starting with a suspect and checking if clues match (Goal → Facts).",
          svg: `<svg viewBox="0 0 360 105" class="diagram-svg" aria-label="Forward vs Backward Chaining">
            <rect x="15" y="14" width="330" height="34" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
            <text x="180" y="35" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Forward (Data-Driven): Facts (Rain) → Wet Road → Goal (Accident)</text>
            <rect x="15" y="58" width="330" height="34" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="180" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Backward (Goal-Driven): Goal (Accident) → Wet Road? → Rain?</text>
          </svg>`,
          bullets: [
            "KB Agent Components: Sensors, Knowledge Base (facts/rules), Inference Engine, Effectors.",
            "Forward Chaining: Data-driven reasoning from known facts to conclusions.",
            "Backward Chaining: Goal-driven reasoning working backward from hypothesis to facts.",
            "FOL vs Propositional Logic: FOL adds Predicates P(x) and Quantifiers (∀, ∃)."
          ],
          formula: "",
          tip: "Use the Rain → Wet Road → Accident example to explain Forward vs Backward Chaining clearly.",
          video: { url: "https://www.youtube.com/watch?v=Z-u25waWQpk", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-u3-t2",
          title: "Bayes' Theorem & Probabilistic Reasoning",
          badges: ["imp", "fav"],
          marks: 6,
          analogy: "If a medical test says you're sick, Bayes' Theorem updates your actual chance of being sick by combining test accuracy with how rare the disease is.",
          svg: `<svg viewBox="0 0 360 105" class="diagram-svg" aria-label="Bayes Theorem">
            <rect x="20" y="18" width="320" height="70" rx="10" fill="#ede9fe" stroke="#8b5cf6" stroke-width="2"/>
            <text x="180" y="45" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95">P(A | B) = [ P(B | A) · P(A) ] / P(B)</text>
            <text x="180" y="70" text-anchor="middle" font-size="10" fill="#5b21b6">Posterior = (Likelihood × Prior) / Total Evidence</text>
          </svg>`,
          bullets: [
            "Handles uncertainty, noise, and incomplete real-world data.",
            "Prior P(A): Initial belief before seeing evidence.",
            "Likelihood P(B|A): Probability of evidence given hypothesis is true.",
            "Total Evidence P(B) = P(B|A)·P(A) + P(B|¬A)·P(¬A)."
          ],
          formula: "P(A|B) = (P(B|A) × P(A)) / P(B)",
          tip: "Practice both Super 25 numericals: Medical Diagnosis (15.38%) and Spam Email 'free' (63%).",
          video: { url: "https://www.youtube.com/watch?v=Z-u25waWQpk", label: "Watch Unit Lecture ▶", match: "exact" }
        }
      ]
    },
    {
      id: "U4",
      num: 4,
      title: "Machine Learning Lifecycle & Algorithms",
      marks: 14,
      topics: [
        {
          id: "ama-u4-t1",
          title: "ML Lifecycle & Train-Test Split",
          badges: ["imp"],
          marks: 4,
          analogy: "Studying from textbook chapters is the Training Set (70–80%), and taking the final exam on unseen questions is the Testing Set (20–30%).",
          svg: `<svg viewBox="0 0 360 100" class="diagram-svg" aria-label="ML Lifecycle">
            <rect x="10" y="30" width="60" height="38" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
            <text x="40" y="53" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">1. Gather</text>
            <rect x="80" y="30" width="62" height="38" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="111" y="53" text-anchor="middle" font-size="9" font-weight="700" fill="#14532d">2. Prepare</text>
            <rect x="152" y="30" width="62" height="38" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
            <text x="183" y="53" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">3. Train</text>
            <rect x="224" y="30" width="58" height="38" rx="6" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1.5"/>
            <text x="253" y="53" text-anchor="middle" font-size="9" font-weight="700" fill="#4c1d95">4. Test</text>
            <rect x="292" y="30" width="58" height="38" rx="6" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/>
            <text x="321" y="53" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">5. Deploy</text>
          </svg>`,
          bullets: [
            "7 Steps: Gather → Prepare → Wrangle → Analyse → Train → Test → Deploy.",
            "Data Preprocessing: Clean noise, fill missing values, scale features, encode categories.",
            "Training Set (70%–80%): Exposed to model to learn patterns.",
            "Testing Set (20%–30%): Unseen data used to check generalization."
          ],
          formula: "",
          tip: "Always write the 70–80% vs 20–30% split ratio in Train vs Test comparison.",
          video: { url: "https://www.youtube.com/watch?v=4bAg6EVyKGI", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-u4-t2",
          title: "Supervised & Unsupervised Algorithms",
          badges: ["imp", "fav"],
          marks: 4,
          analogy: "Supervised learning is like learning with an answer key (labeled data). Unsupervised learning is like sorting mixed LEGO bricks by color without instructions.",
          svg: `<svg viewBox="0 0 360 105" class="diagram-svg" aria-label="Supervised vs Unsupervised">
            <rect x="15" y="15" width="155" height="75" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.8"/>
            <text x="92" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Supervised (X, Y)</text>
            <text x="92" y="56" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Linear &amp; Logistic Reg.</text>
            <text x="92" y="72" text-anchor="middle" font-size="9.5" fill="#1d4ed8">Decision Tree, KNN, RF</text>
            <rect x="190" y="15" width="155" height="75" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
            <text x="267" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Unsupervised (X only)</text>
            <text x="267" y="56" text-anchor="middle" font-size="9.5" fill="#15803d">K-Means Clustering</text>
            <text x="267" y="72" text-anchor="middle" font-size="9.5" fill="#15803d">Hierarchical (Dendrogram)</text>
          </svg>`,
          bullets: [
            "Linear Regression: Fits Y = βx + α for continuous values.",
            "Logistic Regression: Uses Sigmoid function to output probabilities [0,1] (threshold 0.5).",
            "Decision Tree & Random Forest: Split using Gini/Info Gain; RF averages many trees.",
            "K-Means Clustering: Groups unlabeled data into K clusters around centroids."
          ],
          formula: "f(x) = e^(β0+β1x) / (1 + e^(β0+β1x))",
          tip: "Mention Sigmoid function for Logistic Regression and Dendrogram for Hierarchical Clustering.",
          video: { url: "https://www.youtube.com/watch?v=4bAg6EVyKGI", label: "Watch Unit Lecture ▶", match: "exact" }
        }
      ]
    },
    {
      id: "U5",
      num: 5,
      title: "Model Evaluation, Metrics & Overfitting",
      marks: 14,
      topics: [
        {
          id: "ama-u5-t1",
          title: "Overfitting vs Underfitting",
          badges: ["imp", "fav"],
          marks: 4,
          analogy: "Overfitting is memorizing the exact textbook questions word-for-word and failing the exam. Underfitting is barely studying at all.",
          svg: `<svg viewBox="0 0 360 105" class="diagram-svg" aria-label="Overfitting vs Underfitting">
            <rect x="15" y="18" width="155" height="70" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1.8"/>
            <text x="92" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Overfitting</text>
            <text x="92" y="57" text-anchor="middle" font-size="9.5" fill="#b91c1c">Train: High | Test: Poor</text>
            <text x="92" y="73" text-anchor="middle" font-size="9" fill="#7f1d1d">Fix: Regularization, Dropout</text>
            <rect x="190" y="18" width="155" height="70" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
            <text x="267" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Underfitting</text>
            <text x="267" y="57" text-anchor="middle" font-size="9.5" fill="#b45309">Train: Poor | Test: Poor</text>
            <text x="267" y="73" text-anchor="middle" font-size="9" fill="#78350f">Fix: More features/complexity</text>
          </svg>`,
          bullets: [
            "Overfitting: Model is too complex and memorizes training noise.",
            "Underfitting: Model is too simple to capture the underlying pattern.",
            "Fix Overfitting: Regularization, simplify model, dropout, more data.",
            "Stratified Cross-Validation keeps class ratios balanced across all folds."
          ],
          formula: "",
          tip: "Draw a 3-column table: Training Score, Testing Score, and Fix.",
          video: { url: "https://www.youtube.com/watch?v=fx88D0ykGdU", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-u5-t2",
          title: "Confusion Matrix, Error Metrics & ROC-AUC",
          badges: ["imp", "fav"],
          marks: 6,
          analogy: "Precision asks 'Of all emails I marked Spam, how many were actually Spam?' Recall asks 'Of all real Spam emails, how many did I catch?'",
          svg: `<svg viewBox="0 0 360 110" class="diagram-svg" aria-label="Confusion Matrix">
            <rect x="75" y="15" width="100" height="40" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <text x="125" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">TP (Correct +)</text>
            <rect x="175" y="15" width="100" height="40" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/>
            <text x="225" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">FP (Type I)</text>
            <rect x="75" y="55" width="100" height="40" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
            <text x="125" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">FN (Type II)</text>
            <rect x="175" y="55" width="100" height="40" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
            <text x="225" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">TN (Correct -)</text>
          </svg>`,
          bullets: [
            "Accuracy = (TP + TN) / (TP + TN + FP + FN).",
            "Precision = TP / (TP + FP); Recall = TP / (TP + FN); F1 = 2·P·R / (P + R).",
            "Regression Errors: MAE (|y - ŷ|), MSE ((y - ŷ)²), RMSE (√MSE).",
            "ROC plots TPR vs FPR; AUC = 0.5 (random) to 1.0 (perfect)."
          ],
          formula: "F1-Score = (2 × Precision × Recall) / (Precision + Recall)",
          tip: "Label FP as Type I Error and FN as Type II Error in your Confusion Matrix.",
          video: { url: "https://www.youtube.com/watch?v=fx88D0ykGdU", label: "Watch Unit Lecture ▶", match: "exact" }
        }
      ]
    }
  ],
  imps: [
    {
      id: "ama-imp-1",
      unit: "U1",
      marks: 4,
      tags: ["Super 25"],
      question: "Explain different types of AI agents with suitable examples.",
      answer: [
        "Simple Reflex Agent: Acts only on current percept using condition-action rules (e.g., Thermostat).",
        "Model-Based Reflex Agent: Maintains internal state/history for partially observable environments.",
        "Goal-Based Agent: Uses goal information to choose actions that achieve the target.",
        "Utility-Based Agent: Maximizes a utility function balancing tradeoffs (e.g., Stock trading AI).",
        "Learning Agent: Improves performance from past experience (e.g., Netflix recommendations)."
      ],
      diagramTip: "List all 5 agent types with 1 real-world example each.",
      topicId: "ama-u1-t2",
      video: { url: "https://www.youtube.com/watch?v=Up43fkRRwvc", label: "Watch Super 25 Lecture ▶", match: "exact" }
    },
    {
      id: "ama-imp-2",
      unit: "U2",
      marks: 4,
      tags: ["Super 25"],
      question: "Describe the Hill Climbing technique with a suitable diagram.",
      answer: [
        "Iterative local search starting from an initial state and moving to better neighbors to reach Global Maximum.",
        "Key terms: Current State, Objective Function, Local Maximum, Global Maximum, Plateau, Shoulder.",
        "Types: Simple Hill Climbing (first better neighbor), Steepest-Ascent (best neighbor), Stochastic (random better)."
      ],
      diagramTip: "Draw an elevation curve marking Local Max, Global Max, and Plateau.",
      topicId: "ama-u2-t2",
      video: { url: "https://www.youtube.com/watch?v=-eASqgz1hM0", label: "Watch Unit Lecture ▶", match: "exact" }
    },
    {
      id: "ama-imp-3",
      unit: "U3",
      marks: 6,
      tags: ["Super 25"],
      question: "State Bayes' Theorem and solve: P(Disease)=0.01, P(Pos|Disease)=0.90, P(Pos|NoDisease)=0.05. Find P(Disease|Pos).",
      answer: [
        "Formula: P(A|B) = [P(B|A) · P(A)] / P(B).",
        "Given: P(Disease)=0.01, P(NoDisease)=0.99, P(Pos|Disease)=0.90, P(Pos|NoDisease)=0.05.",
        "Step 1 (Total Evidence): P(Pos) = (0.90 × 0.01) + (0.05 × 0.99) = 0.009 + 0.0495 = 0.0585.",
        "Step 2 (Posterior): P(Disease|Pos) = (0.90 × 0.01) / 0.0585 = 0.009 / 0.0585 ≈ 0.1538 (15.38%)."
      ],
      formula: "P(Disease|Pos) = 0.009 / 0.0585 = 15.38%",
      diagramTip: "Show Step 1 (Total Evidence) and Step 2 (Bayes' Formula) clearly.",
      topicId: "ama-u3-t2",
      video: { url: "https://www.youtube.com/watch?v=Z-u25waWQpk", label: "Watch Unit Lecture ▶", match: "exact" }
    },
    {
      id: "ama-imp-4",
      unit: "U3",
      marks: 4,
      tags: ["Super 25"],
      question: "Explain Forward and Backward Chaining with an example.",
      answer: [
        "Forward Chaining (Data-Driven): Starts from known facts and applies rules (cause → effect) until goal is reached.",
        "Backward Chaining (Goal-Driven): Starts from a goal and works backward (effect → cause) to verify supporting facts.",
        "Example Rules: (1) If raining → road is wet. (2) If road is wet → accidents may occur."
      ],
      diagramTip: "Show arrows: Facts → Goal (Forward) and Goal → Facts (Backward).",
      topicId: "ama-u3-t1",
      video: { url: "https://www.youtube.com/watch?v=Z-u25waWQpk", label: "Watch Unit Lecture ▶", match: "exact" }
    },
    {
      id: "ama-imp-5",
      unit: "U4",
      marks: 4,
      tags: ["Super 25"],
      question: "Explain the difference between Training and Testing datasets.",
      answer: [
        "Training Dataset: Teaches the model patterns; exposed during learning; typically 70%–80% of data.",
        "Testing Dataset: Evaluates generalization; kept unseen during learning; typically 20%–30% of data."
      ],
      diagramTip: "Present as a 3-row comparison table (Use, Visibility, Proportion).",
      topicId: "ama-u4-t1",
      video: { url: "https://www.youtube.com/watch?v=4bAg6EVyKGI", label: "Watch Unit Lecture ▶", match: "exact" }
    },
    {
      id: "ama-imp-6",
      unit: "U5",
      marks: 4,
      tags: ["Super 25"],
      question: "Compare Overfitting and Underfitting with their solutions.",
      answer: [
        "Overfitting: Very high training accuracy, poor testing accuracy (memorizes noise). Fix: Regularization, dropout, simplify model.",
        "Underfitting: Poor training and testing accuracy (model too simple). Fix: Increase complexity, add features."
      ],
      diagramTip: "Include Train Performance, Test Performance, Cause, and Solution.",
      topicId: "ama-u5-t1",
      video: { url: "https://www.youtube.com/watch?v=fx88D0ykGdU", label: "Watch Unit Lecture ▶", match: "exact" }
    },
    {
      id: "ama-imp-7",
      unit: "U5",
      marks: 6,
      tags: ["Super 25"],
      question: "Explain Confusion Matrix and write formulas for Accuracy, Precision, Recall, and F1-Score.",
      answer: [
        "Components: TP (True Positive), TN (True Negative), FP (Type I Error), FN (Type II Error).",
        "Accuracy = (TP + TN) / (TP + TN + FP + FN).",
        "Precision = TP / (TP + FP); Recall = TP / (TP + FN).",
        "F1-Score = (2 · Precision · Recall) / (Precision + Recall)."
      ],
      diagramTip: "Draw the 2×2 Confusion Matrix grid first.",
      topicId: "ama-u5-t2",
      video: { url: "https://www.youtube.com/watch?v=fx88D0ykGdU", label: "Watch Unit Lecture ▶", match: "exact" }
    }
  ],
  papers: [
    {
      id: "ama-prac-1",
      type: "practice",
      title: "Practice Paper 1 (MSBTE 70M Pattern)",
      subtitle: "Pre-generated from Super 25 & AMA IMPs (Agents, Search, Bayes, ML)",
      questions: [
        {
          id: "ama-p1-q1a",
          qGroup: "Q.1",
          label: "Q.1 (a)",
          marks: 2,
          unit: "U1",
          topicId: "ama-u1-t2",
          prompt: "State the Turing Test in AI.",
          answer: [
            "Proposed by Alan Turing (1950): An interrogator communicates blindly with a human and a machine.",
            "If the interrogator cannot reliably distinguish the machine from the human, the AI passes."
          ],
          video: { url: "https://www.youtube.com/watch?v=Up43fkRRwvc", label: "Watch Super 25 Lecture ▶", match: "unit" }
        },
        {
          id: "ama-p1-q1b",
          qGroup: "Q.1",
          label: "Q.1 (b)",
          marks: 2,
          unit: "U4",
          topicId: "ama-u4-t1",
          prompt: "List the 7 steps of the Machine Learning Life Cycle.",
          answer: [
            "1. Gathering Data → 2. Data Preparation → 3. Data Wrangling → 4. Analyse Data → 5. Train Model → 6. Test Model → 7. Deployment."
          ],
          video: { url: "https://www.youtube.com/watch?v=4bAg6EVyKGI", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-p1-q2a",
          qGroup: "Q.2",
          label: "Q.2 (a)",
          marks: 4,
          unit: "U1",
          topicId: "ama-u1-t1",
          prompt: "Describe the structure and core components of an Intelligent Agent.",
          answer: [
            "Environment: External physical or digital world.",
            "Sensors & Percepts: Input devices (camera, GPS) capturing current state.",
            "Agent Brain: Knowledge Base + Decision-Making System.",
            "Effectors/Actuators: Output hardware/software (motors, screens) performing actions."
          ],
          diagramTip: "Draw Environment ↔ Sensors/Effectors ↔ Agent Brain.",
          video: { url: "https://www.youtube.com/watch?v=Up43fkRRwvc", label: "Watch Super 25 Lecture ▶", match: "unit" }
        },
        {
          id: "ama-p1-q3a",
          qGroup: "Q.3",
          label: "Q.3 (a)",
          marks: 4,
          unit: "U2",
          topicId: "ama-u2-t2",
          prompt: "Describe the Hill Climbing technique and its limitations (Local Max, Plateau).",
          answer: [
            "Iterative search moving to neighboring states that increase the objective function.",
            "Local Maximum: Peak higher than neighbors but lower than Global Maximum.",
            "Plateau: Flat area where neighbors have equal values; Shoulder: flat slope causing early stop."
          ],
          diagramTip: "Sketch the search landscape curve.",
          video: { url: "https://www.youtube.com/watch?v=-eASqgz1hM0", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-p1-q4a",
          qGroup: "Q.4",
          label: "Q.4 (a)",
          marks: 6,
          unit: "U3",
          topicId: "ama-u3-t2",
          prompt: "Solve using Bayes' Theorem: P(Spam)=0.3, P(¬Spam)=0.7, P('free'|Spam)=0.4, P('free'|¬Spam)=0.1. Find P(Spam|'free').",
          answer: [
            "Step 1 — Total Probability P('free') = (0.4 × 0.3) + (0.1 × 0.7) = 0.12 + 0.07 = 0.19.",
            "Step 2 — Bayes' Theorem: P(Spam|'free') = (0.4 × 0.3) / 0.19 = 0.12 / 0.19 ≈ 0.63 (63%)."
          ],
          formula: "P(Spam|'free') = 0.12 / 0.19 ≈ 63%",
          video: { url: "https://www.youtube.com/watch?v=Z-u25waWQpk", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-p1-q5a",
          qGroup: "Q.5",
          label: "Q.5 (a)",
          marks: 4,
          unit: "U4",
          topicId: "ama-u4-t2",
          prompt: "Compare Supervised, Unsupervised, and Semi-Supervised Learning.",
          answer: [
            "Supervised: Trained on labeled data (X, Y given).",
            "Unsupervised: Trained on unlabeled data (X only) to find clusters/patterns.",
            "Semi-Supervised: Combines a small labeled dataset with a large unlabeled dataset."
          ],
          video: { url: "https://www.youtube.com/watch?v=4bAg6EVyKGI", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-p1-q6a",
          qGroup: "Q.6",
          label: "Q.6 (a)",
          marks: 6,
          unit: "U5",
          topicId: "ama-u5-t2",
          prompt: "Explain Confusion Matrix, Precision, Recall, F1-Score, and ROC-AUC.",
          answer: [
            "Confusion Matrix: TP, TN, FP (Type I Error), FN (Type II Error).",
            "Precision = TP/(TP+FP); Recall = TP/(TP+FN); F1 = 2·P·R/(P+R).",
            "ROC plots TPR vs FPR; AUC ranges from 0.5 (random) to 1.0 (perfect)."
          ],
          diagramTip: "Draw the 2×2 Confusion Matrix.",
          video: { url: "https://www.youtube.com/watch?v=fx88D0ykGdU", label: "Watch Unit Lecture ▶", match: "exact" }
        }
      ]
    },
    {
      id: "ama-prac-2",
      type: "practice",
      title: "Practice Paper 2 (MSBTE 70M Pattern)",
      subtitle: "Pre-generated from Super 25 & AMA IMPs (Heuristics, Logic, Clustering, Errors)",
      questions: [
        {
          id: "ama-p2-q1a",
          qGroup: "Q.1",
          label: "Q.1 (a)",
          marks: 2,
          unit: "U2",
          topicId: "ama-u2-t1",
          prompt: "Write the evaluation function of A* algorithm.",
          answer: [
            "f(n) = g(n) + h(n), where g(n) is actual cost from start to n, and h(n) is estimated heuristic cost from n to goal."
          ],
          video: { url: "https://www.youtube.com/watch?v=-eASqgz1hM0", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-p2-q2a",
          qGroup: "Q.2",
          label: "Q.2 (a)",
          marks: 4,
          unit: "U3",
          topicId: "ama-u3-t1",
          prompt: "Compare Propositional Logic and First-Order Logic (FOL).",
          table: {
            headers: ["Feature", "Propositional Logic", "First-Order Logic (FOL)"],
            rows: [
              ["Basic Unit", "Proposition (P, Q)", "Predicates P(x), Q(x,y)"],
              ["Quantifiers", "None", "Universal (∀), Existential (∃)"],
              ["Expressiveness", "Low (True/False only)", "High (objects, relations)"]
            ]
          },
          answer: ["See comparison table above."],
          video: { url: "https://www.youtube.com/watch?v=Z-u25waWQpk", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-p2-q3a",
          qGroup: "Q.3",
          label: "Q.3 (a)",
          marks: 4,
          unit: "U4",
          topicId: "ama-u4-t2",
          prompt: "Explain K-Means Clustering steps and Hierarchical Clustering.",
          answer: [
            "K-Means: (1) Pick K, (2) Initialize centroids, (3) Assign points to nearest centroid, (4) Update centroids, (5) Repeat until convergence.",
            "Hierarchical: Agglomerative/divisive grouping producing a tree diagram called a dendrogram."
          ],
          video: { url: "https://www.youtube.com/watch?v=4bAg6EVyKGI", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-p2-q4a",
          qGroup: "Q.4",
          label: "Q.4 (a)",
          marks: 4,
          unit: "U5",
          topicId: "ama-u5-t2",
          prompt: "Define MSE, RMSE, and MAE error measures.",
          answer: [
            "MSE = (1/n) Σ(yi - ŷi)² — heavily penalizes large errors.",
            "RMSE = √MSE — returns error to original target units.",
            "MAE = (1/n) Σ|yi - ŷi| — average absolute difference."
          ],
          video: { url: "https://www.youtube.com/watch?v=fx88D0ykGdU", label: "Watch Unit Lecture ▶", match: "exact" }
        },
        {
          id: "ama-p2-q5a",
          qGroup: "Q.5",
          label: "Q.5 (a)",
          marks: 4,
          unit: "U5",
          topicId: "ama-u5-t1",
          prompt: "Compare Overfitting and Underfitting with solutions.",
          answer: [
            "Overfitting: High train accuracy, poor test accuracy. Fix: Regularization, dropout.",
            "Underfitting: Poor train and test accuracy. Fix: Increase model complexity, add features."
          ],
          video: { url: "https://www.youtube.com/watch?v=fx88D0ykGdU", label: "Watch Unit Lecture ▶", match: "exact" }
        }
      ]
    }
  ],
  quizzes: [
    {
      id: "ama-q1",
      unit: "U1",
      title: "Units 1–3: Agents, Search & Bayes",
      questions: [
        {
          id: "ama-qq1",
          unit: "U1",
          topicId: "ama-u1-t2",
          q: "Which AI agent chooses actions to maximize a utility function (e.g., profit vs risk)?",
          options: ["Simple Reflex Agent", "Utility-Based Agent", "Model-Based Agent", "Random Agent"],
          ans: 1,
          explain: "Utility-Based Agents evaluate tradeoffs using a utility function."
        },
        {
          id: "ama-qq2",
          unit: "U2",
          topicId: "ama-u2-t1",
          q: "In A* algorithm, f(n) = ?",
          options: ["g(n) - h(n)", "g(n) + h(n)", "h(n) only", "g(n) × h(n)"],
          ans: 1,
          explain: "A* combines actual cost g(n) and heuristic estimate h(n)."
        },
        {
          id: "ama-qq3",
          unit: "U3",
          topicId: "ama-u3-t1",
          q: "Which reasoning starts from a goal and works backward to check supporting facts?",
          options: ["Forward Chaining", "Backward Chaining", "Hill Climbing", "DFS"],
          ans: 1,
          explain: "Backward Chaining is goal-driven (effect → cause)."
        }
      ]
    },
    {
      id: "ama-q2",
      unit: "U4",
      title: "Units 4–5: ML Algorithms & Evaluation",
      questions: [
        {
          id: "ama-qq4",
          unit: "U4",
          topicId: "ama-u4-t1",
          q: "What is the typical proportion of the Training Dataset?",
          options: ["20%–30%", "50%", "70%–80%", "95%"],
          ans: 2,
          explain: "Typically 70%–80% is used for training and 20%–30% for testing."
        },
        {
          id: "ama-qq5",
          unit: "U5",
          topicId: "ama-u5-t2",
          q: "In a Confusion Matrix, False Positive (FP) is also known as:",
          options: ["Type I Error", "Type II Error", "Recall", "AUC"],
          ans: 0,
          explain: "FP is Type I Error; FN is Type II Error."
        },
        {
          id: "ama-qq6",
          unit: "U5",
          topicId: "ama-u5-t2",
          q: "An AUC score of 0.5 indicates:",
          options: ["Perfect classifier", "Random guessing", "Zero error", "100% Recall"],
          ans: 1,
          explain: "AUC ranges from 0.5 (random guessing) to 1.0 (perfect separation)."
        }
      ]
    }
  ]
};
