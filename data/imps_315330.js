(function () {
  window.MSBTE_DATA = window.MSBTE_DATA || {};
  window.MSBTE_DATA.subjects = window.MSBTE_DATA.subjects || {};
  window.MSBTE_DATA.subjects["315330"] = window.MSBTE_DATA.subjects["315330"] || {};

  window.MSBTE_DATA.subjects["315330"].imps = [
    {
      id: "ama_imp_1",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q3) + IMP Bank (Q6 & Q9)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Describe the hill climbing technique with a suitable diagram.",
      answer: [
        "Hill Climbing is an iterative local search algorithm that starts from an initial state and continuously moves to a neighboring state with a higher objective function value.",
        "Its goal is to reach the Global Maximum (highest peak in the state space representing the optimal solution).",
        "Three major variants are Simple Hill Climbing (picks the first better neighbor), Steepest-Ascent Hill Climbing (evaluates all neighbors and picks the best), and Stochastic Hill Climbing (randomly picks among better neighbors).",
        "Key limitations where search can get stuck: Local Maximum (a peak lower than the global maximum), Plateau / Flat Maximum (flat region with equal neighbor values), and Shoulder (a flat slope that may stop search early)."
      ],
      diagramTip: "Draw a 2D State Space vs. Objective Function hill curve clearly labeling Current State, Local Maximum, Global Maximum, Plateau (Flat Maximum), and Shoulder.",
      topicId: "ama-u2-t2",
      video: {
        url: "https://www.youtube.com/watch?v=-eASqgz1hM0",
        label: "U2 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_2",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q24) + IMP Bank (Q31 & Q36)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Differentiate between MSE, RMSE, and MAE.",
      answer: [
        "MSE (Mean Squared Error) computes the average of squared differences between actual (yᵢ) and predicted (ŷᵢ) values; squaring heavily penalizes large errors and outputs squared units.",
        "RMSE (Root Mean Squared Error) is the square root of MSE, bringing the error back to the original target unit while remaining sensitive to large errors.",
        "MAE (Mean Absolute Error) computes the average of absolute differences |yᵢ - ŷᵢ|, treating all error magnitudes linearly in the original target unit.",
        "Outlier Sensitivity: MSE and RMSE are highly sensitive to outliers due to squaring, whereas MAE is more robust when outliers are present."
      ],
      formula: "MSE = (1/n) Σ(yᵢ - ŷᵢ)²  |  RMSE = √MSE  |  MAE = (1/n) Σ|yᵢ - ŷᵢ|",
      topicId: "ama-u5-t2",
      video: {
        url: "https://www.youtube.com/watch?v=fx88D0ykGdU",
        label: "U5 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_3",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q15) + IMP Bank (Q17)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "State and explain Bayes' Theorem with an AI application and worked numerical example.",
      answer: [
        "Bayes' Theorem updates the probability of a hypothesis A after observing new evidence B, enabling reliable AI decision-making under uncertainty and incomplete data.",
        "Key terms: P(A|B) is Posterior Probability, P(B|A) is Likelihood, P(A) is Prior Probability, and P(B) is Total Evidence.",
        "AI Application — Spam Filtering: Suppose P(Spam) = 0.3, P(Not Spam) = 0.7, P('free'|Spam) = 0.4, and P('free'|Not Spam) = 0.1. Total evidence P('free') = (0.4×0.3) + (0.1×0.7) = 0.19, giving P(Spam|'free') = 0.12 / 0.19 ≈ 63%.",
        "AI Application — Medical Diagnosis: With P(Disease) = 0.01, P(Pos|Disease) = 0.90, and P(Pos|NoDisease) = 0.05, total P(Pos) = 0.0585, so P(Disease|Pos) = 0.009 / 0.0585 ≈ 15.38%.",
        "Bayes' Theorem forms the mathematical foundation of Naive Bayes classifiers, Bayesian networks, and probabilistic expert systems."
      ],
      formula: "P(A | B) = [ P(B | A) × P(A) ] / P(B),  where P(B) = P(B|A)P(A) + P(B|¬A)P(¬A)",
      topicId: "ama-u3-t2",
      video: {
        url: "https://www.youtube.com/watch?v=Z-u25waWQpk",
        label: "U3 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_4",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q1) + IMP Bank (Q1)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Describe the structure of an agent / intelligent agent.",
      answer: [
        "An Intelligent Agent (IA) is an autonomous entity that perceives its environment through sensors and acts upon it through effectors (actuators) to achieve specific goals.",
        "Environment & Sensors: The agent operates in a physical or digital world and uses sensors (cameras, GPS, microphones, user inputs) to capture raw percepts.",
        "Internal Brain Components: Maintains a Percept Sequence (history of past percepts), a Knowledge Base (stored facts/rules), and a Decision-Making Engine (applies logic or heuristics).",
        "Effectors & Actions: Converts chosen decisions into physical or software actions (motors, displays, API calls) that modify the environment in a continuous perception-action loop."
      ],
      diagramTip: "Draw the closed Agent–Environment loop: Environment → Sensors (Percepts) → Agent Brain (Percept Sequence + Knowledge Base + Decision Engine) → Effectors (Actions) → Environment.",
      topicId: "ama-u1-t1",
      video: {
        url: "https://www.youtube.com/watch?v=Up43fkRRwvc",
        label: "U1 - Watch Super 25 Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_5",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q6) + IMP Bank (Q11)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Explain the architecture, components, and working of a knowledge-based agent.",
      answer: [
        "A Knowledge-Based Agent (KBA) stores domain knowledge in a structured form and uses logical reasoning to derive new facts and choose intelligent actions.",
        "Knowledge Base (KB): Central repository holding domain-specific facts and inference rules expressed in a formal representation language.",
        "Inference Engine: Acts as the reasoning brain, applying logical rules (such as forward or backward chaining) to the KB to deduce conclusions.",
        "Sensors & Effectors: Sensors convert environmental percepts into logical assertions to update the KB, while effectors execute the chosen action back in the environment.",
        "Working Cycle: Perceive input via sensors → Update KB (TELL) → Inference Engine reasons over KB (ASK) → Select optimal action → Execute via effectors."
      ],
      diagramTip: "Draw a block diagram showing Environment ↔ Sensors/Effectors connected to an Agent box containing Knowledge Base ↔ Inference Engine.",
      topicId: "ama-u3-t1",
      video: {
        url: "https://www.youtube.com/watch?v=Z-u25waWQpk",
        label: "U3 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_6",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q16) + IMP Bank (Q19)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Describe the complete Machine Learning life cycle in detail with all phases.",
      answer: [
        "1. Gathering Data & 2. Data Preparation: Collect relevant raw data from sources, then organize, randomize, and explore features using plots and summary statistics.",
        "3. Data Wrangling: Clean raw data by removing duplicates, handling missing values, fixing noisy entries, encoding categories, and scaling numerical values.",
        "4. Data Analysis: Identify feature correlations, choose appropriate ML algorithms, and build baseline analytical insights.",
        "5. Train Model: Feed the training dataset (70–80%) into the chosen algorithm so it learns underlying patterns and optimizes internal parameters.",
        "6. Test Model & 7. Deployment: Evaluate generalization on unseen test data (Accuracy, MSE, Precision/Recall), then deploy via APIs/apps and monitor for periodic retraining."
      ],
      diagramTip: "Draw a 7-step horizontal or circular flow diagram: Gathering Data → Data Preparation → Data Wrangling → Analyse Data → Train Model → Test Model → Deployment (with a feedback arrow back to Gathering Data).",
      topicId: "ama-u4-t1",
      video: {
        url: "https://www.youtube.com/watch?v=4bAg6EVyKGI",
        label: "U4 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_7",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q23) + IMP Bank (Q29)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Explain the difference between overfitting and underfitting with examples.",
      answer: [
        "Overfitting occurs when a model is too complex and memorizes training noise, producing very low training error but high testing error (poor generalization).",
        "Underfitting occurs when a model is too simple to capture the underlying data pattern, resulting in high training error and high testing error.",
        "Examples: A very deep Decision Tree memorizing noisy samples is Overfitting; fitting a straight linear regression line to a curved parabolic dataset is Underfitting.",
        "Remedies: Fix Overfitting using regularization, pruning, dropout, cross-validation, or more training data; fix Underfitting by increasing model complexity, adding relevant features, or training longer."
      ],
      diagramTip: "Draw three mini scatter plots side by side: Underfitting (straight line missing curve), Good Fit (smooth curve), and Overfitting (wiggly curve passing through every noisy dot).",
      topicId: "ama-u5-t1",
      video: {
        url: "https://www.youtube.com/watch?v=fx88D0ykGdU",
        label: "U5 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_8",
      unit: "U5",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q25) + IMP Bank (Q30)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "What are the components of a confusion matrix?",
      answer: [
        "A Confusion Matrix is a 2 × 2 tabular summary used to evaluate binary classification models by comparing Actual labels against Predicted labels.",
        "True Positive (TP): Actual class is Positive and the model correctly predicts Positive (e.g., correctly diagnosing a sick patient).",
        "True Negative (TN): Actual class is Negative and the model correctly predicts Negative (e.g., correctly identifying a healthy person).",
        "False Positive (FP — Type I Error): Actual class is Negative, but the model falsely predicts Positive (false alarm).",
        "False Negative (FN — Type II Error): Actual class is Positive, but the model falsely predicts Negative (missed detection)."
      ],
      diagramTip: "Draw a clean 2 × 2 grid with Actual Positive / Actual Negative as rows and Predicted Positive / Predicted Negative as columns showing TP, FN, FP, and TN.",
      topicId: "ama-u5-t2",
      video: {
        url: "https://www.youtube.com/watch?v=fx88D0ykGdU",
        label: "U5 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_9",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q9) + IMP Bank (Q16)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Explain forward and backward chaining with an example.",
      answer: [
        "Forward Chaining (Data-Driven): Starts from known facts and repeatedly fires matching inference rules (cause → effect) until the target conclusion is reached.",
        "Backward Chaining (Goal-Driven): Starts from a desired goal or hypothesis and works backward through rules (effect → cause) to verify whether supporting facts hold.",
        "Rule Set Example: Rule 1: If it is raining → road is wet. Rule 2: If road is wet → accidents may occur.",
        "Forward Trace: Known fact 'It is raining' → triggers Rule 1 ('road is wet') → triggers Rule 2 → concludes 'accidents may occur'.",
        "Backward Trace: Goal 'Accidents may occur' → checks sub-goal 'road is wet' → checks fact 'it is raining' → confirms goal when verified."
      ],
      diagramTip: "Draw two parallel arrow chains: Forward Chaining (Known Facts → Rules → Goal) and Backward Chaining (Goal → Sub-goals → Known Facts).",
      topicId: "ama-u3-t1",
      video: {
        url: "https://www.youtube.com/watch?v=Z-u25waWQpk",
        label: "U3 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_10",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q19) + IMP Bank (Q24)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Describe supervised learning algorithms: Linear Regression, Logistic Regression, Decision Tree, KNN, and Random Forest.",
      answer: [
        "Linear Regression: Fits a best-fit straight line (Y = βx + α) to predict continuous numeric outputs such as house prices or sales.",
        "Logistic Regression: Uses a sigmoid curve to map inputs to probabilities between 0 and 1 for binary classification (e.g., Spam vs. Not Spam).",
        "Decision Tree: A flowchart-like tree structure that splits data sequentially on feature tests using impurity metrics like Gini Index or Information Gain.",
        "K-Nearest Neighbors (KNN): A distance-based, instance-based algorithm that assigns a new point the majority class among its K closest neighbors.",
        "Random Forest: An ensemble of multiple decision trees trained on random subsets of data, combining predictions via majority voting or averaging to reduce overfitting."
      ],
      formula: "Linear Regression: Y = βx + α  |  Logistic Sigmoid: P(y=1) = 1 / (1 + e⁻ᶻ)",
      topicId: "ama-u4-t2",
      video: {
        url: "https://www.youtube.com/watch?v=4bAg6EVyKGI",
        label: "U4 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_11",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q22) + IMP Bank (Q27)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Explain unsupervised learning algorithms in detail with K-Means and Hierarchical Clustering algorithms.",
      answer: [
        "Unsupervised Learning trains on unlabeled datasets (inputs X only) to discover natural groupings, clusters, or hidden structural patterns.",
        "K-Means Clustering (Partitioning): Choose K clusters → initialize K centroids randomly → assign each point to the nearest centroid (Euclidean distance) → recompute centroids → repeat until convergence.",
        "Hierarchical Clustering: Builds a nested tree of clusters called a Dendrogram without requiring K beforehand.",
        "Two Hierarchical Approaches: Agglomerative (bottom-up: starts with each point as a cluster and merges closest pairs) and Divisive (top-down: splits one big cluster recursively).",
        "Comparison: K-Means is faster and scalable for large datasets when K is known; Hierarchical provides a visual dendrogram of multi-level cluster relationships."
      ],
      diagramTip: "Sketch K-Means cluster blobs around centroids next to a Hierarchical Clustering Dendrogram showing horizontal merge levels.",
      topicId: "ama-u4-t2",
      video: {
        url: "https://www.youtube.com/watch?v=4bAg6EVyKGI",
        label: "U4 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_12",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q4) + IMP Bank (Q2)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Explain the concept of a heuristic function with an example.",
      answer: [
        "A Heuristic Function, denoted h(n), estimates the remaining cost, distance, or effort required to reach the goal state from a given node n.",
        "Instead of exhaustively exploring all paths, h(n) provides an informed approximation that guides search algorithms (like A* and Greedy Best-First) toward promising paths faster.",
        "GPS Navigation Example: Straight-line (Euclidean) distance between the current city and destination estimates remaining travel distance while ignoring turns or traffic.",
        "8-Puzzle Example: Two standard heuristics are (1) Number of Misplaced Tiles not in their goal positions, and (2) Total Manhattan Distance (sum of vertical + horizontal steps each tile is from its goal)."
      ],
      formula: "h(n) = estimated cost from node n to goal  (with h(goal) = 0)",
      topicId: "ama-u2-t1",
      video: {
        url: "https://www.youtube.com/watch?v=-eASqgz1hM0",
        label: "U2 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_13",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q8) + IMP Bank (Q8)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Explain the process of Turing test in AI.",
      answer: [
        "Proposed by Alan Turing in 1950 (originally called the Imitation Game), the Turing Test evaluates whether a machine can exhibit intelligent behavior indistinguishable from a human.",
        "Setup involves three isolated rooms: a Human Interrogator (Judge), a Human Participant, and the AI Machine.",
        "Text-Only Interaction: The interrogator asks questions to both respondents exclusively via text terminals so physical appearance or voice does not bias the judgment.",
        "Passing Criterion: If the interrogator cannot reliably tell which respondent is the machine and which is the human, the machine is said to pass the Turing Test."
      ],
      diagramTip: "Draw three separated boxes: Human Interrogator connected via text-only channels to Room A (AI Machine) and Room B (Human Respondent).",
      topicId: "ama-u1-t2",
      video: {
        url: "https://www.youtube.com/watch?v=Up43fkRRwvc",
        label: "U1 - Watch Super 25 Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_14",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q11) + IMP Bank (Q15)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Compare propositional logic and first-order logic (FOL) along with their rules and usage in AI.",
      answer: [
        "Basic Units: Propositional Logic uses atomic True/False statements (P, Q) linked by connectives (∧, ∨, ¬, →), whereas First-Order Logic (FOL) uses predicates P(x), functions, constants, and variables.",
        "Quantifiers: Propositional Logic has no quantifiers; FOL supports Universal (∀ — for all) and Existential (∃ — there exists) quantifiers to express general facts cleanly.",
        "Expressiveness: Propositional Logic has low expressiveness and cannot represent relationships among objects; FOL has high expressiveness for complex real-world knowledge.",
        "Inference Rules: Propositional Logic uses truth tables and Modus Ponens; FOL adds Unification, Universal/Existential Instantiation, and Resolution.",
        "Usage in AI: Propositional Logic suits digital circuits and simple rule engines; FOL powers expert systems, automated theorem proving, semantic web, and NLP."
      ],
      formula: "Propositional: P → Q  |  FOL Example: ∀x (Human(x) → Mortal(x))",
      topicId: "ama-u3-t1",
      video: {
        url: "https://www.youtube.com/watch?v=Z-u25waWQpk",
        label: "U3 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_15",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q18) + IMP Bank (Q23)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Differentiate between supervised, unsupervised, and semi-supervised learning algorithms with examples.",
      answer: [
        "Supervised Learning: Trains on fully labeled data (input X paired with target output Y) to perform classification or regression (e.g., Linear Regression, Spam Detection).",
        "Unsupervised Learning: Trains on completely unlabeled data (input X only) to uncover clusters or hidden associations (e.g., K-Means Clustering, Customer Segmentation).",
        "Semi-Supervised Learning: Combines a small amount of labeled data with a large pool of unlabeled data to boost accuracy while reducing labeling effort (e.g., Semi-Supervised SVM, Face Recognition).",
        "Cost & Practical Tradeoff: Supervised learning yields high predictive accuracy but requires costly manual labeling; Semi-Supervised balances accuracy and labeling cost when labels are scarce."
      ],
      topicId: "ama-u4-t2",
      video: {
        url: "https://www.youtube.com/watch?v=4bAg6EVyKGI",
        label: "U4 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_16",
      unit: "U4",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q20) + IMP Bank (Q25)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Explain the concept of logistic regression with an example.",
      answer: [
        "Logistic Regression is a supervised classification algorithm used to predict the probability of a binary categorical outcome (0 or 1, Yes or No).",
        "Sigmoid Transformation: It passes a linear combination z = β₀ + β₁x through the S-shaped Sigmoid function, squashing any real value into a probability between 0 and 1.",
        "Decision Threshold: If predicted probability P ≥ 0.5, the instance is classified as Class 1; otherwise it is classified as Class 0.",
        "Example (Spam Detection): Features such as spam keyword count and sender reputation score are weighted to compute probability; emails with P ≥ 0.5 are flagged as Spam (1), else Not Spam (0)."
      ],
      formula: "f(x) = 1 / (1 + e⁻ᶻ) = e^(β₀ + β₁x) / (1 + e^(β₀ + β₁x)),  Threshold = 0.5",
      diagramTip: "Draw an S-shaped Sigmoid curve bounded between y = 0 and y = 1 with a dashed horizontal threshold line at P = 0.5.",
      topicId: "ama-u4-t2",
      video: {
        url: "https://www.youtube.com/watch?v=4bAg6EVyKGI",
        label: "U4 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_17",
      unit: "U5",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q21) + IMP Bank (Q26)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "What is cross-validation? Explain its types and significance.",
      answer: [
        "Cross-Validation (CV) is a resampling technique that partitions data into multiple training and validation subsets to reliably estimate how well a model generalizes to unseen data.",
        "K-Fold Cross-Validation: Splits the dataset into K equal folds; runs K iterations using K-1 folds for training and the remaining 1 fold for testing, then averages all K scores.",
        "Stratified K-Fold Cross-Validation: Preserves the original class proportions (e.g., diseased vs. healthy) inside every fold, preventing evaluation bias on imbalanced datasets.",
        "Significance: Reduces variance from a single lucky/unlucky train-test split, detects overfitting early, maximizes data usage, and aids hyperparameter tuning."
      ],
      diagramTip: "Draw 5 horizontal bars (5-Fold CV) highlighting 1 different Validation Fold in each row while the remaining 4 blocks serve as Training Folds.",
      topicId: "ama-u5-t1",
      video: {
        url: "https://www.youtube.com/watch?v=fx88D0ykGdU",
        label: "U5 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_18",
      unit: "U4",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q13) + IMP Bank (Q20)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Explain the difference between training and testing datasets.",
      answer: [
        "Training Dataset (70%–80% of data): Exposed to the algorithm during learning so the model can extract patterns and adjust internal weights/parameters.",
        "Testing Dataset (20%–30% of data): Strictly withheld during training and used only at the end to measure unbiased predictive performance on unseen data.",
        "Core Purpose: Training focuses on fitting the model to known examples, whereas Testing evaluates real-world accuracy and generalization ability.",
        "Overfitting Check: Comparing training error against testing error reveals overfitting when training accuracy is very high but testing accuracy drops sharply."
      ],
      topicId: "ama-u4-t1",
      video: {
        url: "https://www.youtube.com/watch?v=4bAg6EVyKGI",
        label: "U4 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_19",
      unit: "U4",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q17) + IMP Bank (Q22)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Explain the importance of data preprocessing in Machine Learning.",
      answer: [
        "Improves Data Quality: Raw real-world data contains noise, missing entries, duplicates, and inconsistencies; cleaning ensures the model learns valid patterns instead of errors.",
        "Feature Scaling: Normalization and standardization bring numerical attributes onto a comparable scale, which is vital for distance-based models like KNN and K-Means.",
        "Categorical Encoding: Converts non-numeric labels (e.g., city names or categories) into machine-readable numbers using One-Hot or Label Encoding.",
        "Boosts Model Performance: Dimensionality reduction and clean features speed up training convergence, increase accuracy, and prevent overfitting or underfitting."
      ],
      topicId: "ama-u4-t1",
      video: {
        url: "https://www.youtube.com/watch?v=4bAg6EVyKGI",
        label: "U4 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_20",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q14) + IMP Bank (Q21)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Compare data mining, data analytics, data science, and statistics.",
      answer: [
        "Data Mining: Focuses on discovering hidden patterns, clusters, and association rules inside large historical datasets (Tools: Weka, RapidMiner, SQL).",
        "Data Analytics: Examines past and current business data to answer specific questions, build dashboards, and guide business decisions (Tools: Excel, Power BI, Tableau).",
        "Data Science: Combines programming, statistics, machine learning, and AI to build predictive models and automated data products (Tools: Python, R, TensorFlow).",
        "Statistics: Provides the mathematical foundation for data collection, probability distributions, estimation, and hypothesis testing (Tools: R, SPSS, SAS)."
      ],
      topicId: "ama-u4-t1",
      video: {
        url: "https://www.youtube.com/watch?v=4bAg6EVyKGI",
        label: "U4 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_21",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q12) + IMP Bank (Q12)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Explain the different types of reasoning in AI.",
      answer: [
        "Deductive Reasoning: Moves from general rules/premises to a specific conclusion that is guaranteed true if the premises hold (e.g., 'All humans are mortal; Socrates is human → Socrates is mortal').",
        "Inductive Reasoning: Generalizes from specific repeated observations to a broad probable rule (e.g., observing the sun rise in the east every day → concluding it always rises in the east).",
        "Abductive Reasoning: Starts from an observed effect and infers the most plausible cause or explanation (e.g., 'The ground is wet → it probably rained').",
        "Probabilistic Reasoning: Quantifies uncertainty using probability theory and Bayes' Theorem to compute event likelihoods when data is incomplete or noisy."
      ],
      topicId: "ama-u3-t1",
      video: {
        url: "https://www.youtube.com/watch?v=Z-u25waWQpk",
        label: "U3 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_22",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q7) + IMP Bank (Q7)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Describe the different technologies of AI.",
      answer: [
        "Machine Learning (ML): Enables systems to learn patterns automatically from data and improve performance over time without explicit step-by-step programming.",
        "Natural Language Processing (NLP): Allows machines to understand, interpret, translate, and generate human text and speech for chatbots and voice assistants.",
        "Computer Vision: Equips AI systems to analyze and extract meaning from images and video streams for facial recognition, medical imaging, and autonomous vehicles.",
        "Reinforcement Learning & Robotics: Agents learn optimal physical or control actions by interacting with an environment through rewards and penalties (e.g., AlphaGo, industrial robots)."
      ],
      topicId: "ama-u1-t2",
      video: {
        url: "https://www.youtube.com/watch?v=Up43fkRRwvc",
        label: "U1 - Watch Super 25 Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_23",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Super 25 (Q10) + IMP Bank (Q10)",
      tags: ["Super 25", "Repeated in Super 25 + IMP Bank"],
      question: "Describe beyond classical search algorithms.",
      answer: [
        "Classical search assumes static, fully observable, deterministic worlds; Beyond Classical Search handles complex, dynamic, uncertain, or partially observable real-world environments.",
        "Local Search Algorithms: Focus purely on optimizing the current complete state rather than storing paths (e.g., Hill Climbing, Simulated Annealing, Genetic Algorithms).",
        "Adversarial Search: Handles competitive multi-agent games where an opponent actively counters moves (e.g., Minimax with Alpha-Beta Pruning in chess).",
        "Probabilistic & Online Search: Manages stochastic uncertainty using sampling (Monte Carlo Tree Search) and learns unknown environments while acting in real time (e.g., LRTA*)."
      ],
      topicId: "ama-u2-t1",
      video: {
        url: "https://www.youtube.com/watch?v=-eASqgz1hM0",
        label: "U2 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_24",
      unit: "U1",
      marks: 6,
      isRepeat: false,
      repeatInfo: "Super 25 Core IMP (Q2)",
      tags: ["Super 25", "High Priority"],
      question: "Explain different types of AI agents with examples.",
      answer: [
        "Simple Reflex Agents: Act strictly on the current percept using condition-action rules while ignoring history (e.g., a thermostat turning on a heater when temperature drops).",
        "Model-Based Reflex Agents: Maintain an internal state/model to track unobserved parts of partially observable environments (e.g., a self-driving car tracking nearby vehicles).",
        "Goal-Based Agents: Evaluate future states against explicit goal descriptions before selecting actions (e.g., GPS navigation finding a route to a destination).",
        "Utility-Based Agents: Choose actions that maximize a numerical utility score to balance tradeoffs like profit vs. risk (e.g., an automated stock trading AI).",
        "Learning Agents: Learn from past experience and feedback to adapt and improve decision quality over time (e.g., Netflix recommendation system)."
      ],
      topicId: "ama-u1-t2",
      video: {
        url: "https://www.youtube.com/watch?v=Up43fkRRwvc",
        label: "U1 - Watch Super 25 Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_25",
      unit: "U2",
      marks: 4,
      isRepeat: false,
      repeatInfo: "Super 25 Core IMP (Q5)",
      tags: ["Super 25", "High Priority"],
      question: "Explain how generate-and-test and depth-first search (DFS) differ in approach.",
      answer: [
        "Search Strategy: Generate-and-Test is an unstructured trial-and-error approach that generates candidate solutions one by one and checks if they satisfy the goal.",
        "Depth-First Search (DFS) is a systematic tree/graph traversal method that explores as deep as possible along one branch using a stack (LIFO) before backtracking.",
        "Memory & Path Tracking: Generate-and-Test keeps no memory of past attempts or search paths, whereas DFS tracks the active traversal path to avoid repeating explored branches.",
        "Examples: Trying random password combinations illustrates Generate-and-Test, whereas exploring a maze junction by junction and backtracking at dead ends illustrates DFS."
      ],
      topicId: "ama-u2-t1",
      video: {
        url: "https://www.youtube.com/watch?v=-eASqgz1hM0",
        label: "U2 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_26",
      unit: "U2",
      marks: 6,
      isRepeat: false,
      repeatInfo: "IMP Bank High Priority (Q6)",
      tags: ["IMP Bank", "High Priority"],
      question: "Explain A* Search, Greedy Best-First Search, and Problem Reduction Search algorithms in AI.",
      answer: [
        "A* Search Algorithm: Combines actual path cost from start g(n) and estimated heuristic cost to goal h(n) via f(n) = g(n) + h(n), expanding the node with the lowest f(n) for optimal pathfinding.",
        "Greedy Best-First Search: Expands the node that appears closest to the goal based solely on heuristic value h(n); it is fast but not guaranteed to find the shortest path.",
        "Problem Reduction Search: Breaks a large complex problem into smaller, easier sub-problems represented using AND-OR graphs (e.g., AO* search).",
        "Practical Role: A* is widely used in GPS routing and game pathfinding because an admissible heuristic guarantees an optimal solution while pruning unnecessary states."
      ],
      formula: "A* Evaluation: f(n) = g(n) + h(n)  |  Greedy Best-First: f(n) = h(n)",
      topicId: "ama-u2-t1",
      video: {
        url: "https://www.youtube.com/watch?v=-eASqgz1hM0",
        label: "U2 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_27",
      unit: "U5",
      marks: 4,
      isRepeat: false,
      repeatInfo: "IMP Bank High Priority (Q36 & Q37)",
      tags: ["IMP Bank", "High Priority"],
      question: "Describe the role of ROC curve and AUC in model evaluation.",
      answer: [
        "ROC (Receiver Operating Characteristic) Curve plots True Positive Rate (TPR / Sensitivity) on the Y-axis against False Positive Rate (FPR) on the X-axis across all probability thresholds.",
        "AUC (Area Under the ROC Curve) summarizes the ROC curve into a single scalar score between 0 and 1 measuring overall class separation ability.",
        "Interpretation: AUC = 1.0 indicates a perfect classifier, AUC = 0.5 equals random guessing (diagonal line), and closer to 1.0 means stronger discrimination.",
        "Threshold Independence: Unlike accuracy at a single cutoff, ROC-AUC evaluates classifier robustness across every decision threshold and helps compare competing models."
      ],
      formula: "TPR = TP / (TP + FN)  |  FPR = FP / (FP + TN)  |  Ideal AUC → 1.0",
      diagramTip: "Plot TPR (0 to 1) vs. FPR (0 to 1) showing the dashed diagonal random baseline (AUC = 0.5) and a bowed upper-left ROC curve shading AUC.",
      topicId: "ama-u5-t2",
      video: {
        url: "https://www.youtube.com/watch?v=fx88D0ykGdU",
        label: "U5 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_28",
      unit: "U5",
      marks: 4,
      isRepeat: false,
      repeatInfo: "IMP Bank High Priority (Q34)",
      tags: ["IMP Bank", "High Priority"],
      question: "Explain Accuracy, Precision, Recall (Sensitivity), and F1-Score using a confusion matrix.",
      answer: [
        "Accuracy measures overall correctness — the ratio of all correct predictions (TP + TN) to total predictions; best used on balanced datasets.",
        "Precision measures how many predicted positives are truly positive (TP / (TP + FP)); critical when False Positives are costly (e.g., spam filters).",
        "Recall (Sensitivity) measures how many actual positives were correctly detected (TP / (TP + FN)); critical when False Negatives are dangerous (e.g., disease screening).",
        "F1-Score is the harmonic mean of Precision and Recall, providing a single balanced metric when datasets have uneven class distributions."
      ],
      formula: "Accuracy = (TP+TN)/(TP+TN+FP+FN)  |  Precision = TP/(TP+FP)  |  Recall = TP/(TP+FN)  |  F1 = 2·P·R/(P+R)",
      topicId: "ama-u5-t2",
      video: {
        url: "https://www.youtube.com/watch?v=fx88D0ykGdU",
        label: "U5 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_29",
      unit: "U5",
      marks: 4,
      isRepeat: false,
      repeatInfo: "IMP Bank High Priority (Q32)",
      tags: ["IMP Bank", "High Priority"],
      question: "Discuss One-vs-One (OvO) and One-vs-Rest (OvR) classification strategies.",
      answer: [
        "One-vs-Rest (OvR): Breaks an N-class problem into N separate binary classifiers, each distinguishing one class against all remaining classes combined.",
        "One-vs-One (OvO): Trains one binary classifier for every unique pair of classes, requiring N(N - 1) / 2 total binary models.",
        "Final Prediction: OvR selects the class whose classifier outputs the highest confidence score/probability; OvO selects the class winning the most pairwise majority votes.",
        "Tradeoff: OvR trains fewer models and is faster for large N, while OvO trains on smaller balanced subsets and is more robust against class imbalance."
      ],
      formula: "OvR Models = N  |  OvO Models = N(N - 1) / 2",
      topicId: "ama-u5-t2",
      video: {
        url: "https://www.youtube.com/watch?v=fx88D0ykGdU",
        label: "U5 - Watch Unit Lecture ▶",
        match: "unit"
      }
    },
    {
      id: "ama_imp_30",
      unit: "U5",
      marks: 4,
      isRepeat: false,
      repeatInfo: "IMP Bank High Priority (Q35)",
      tags: ["IMP Bank", "High Priority"],
      question: "Compare and contrast binary and multiclass classification.",
      answer: [
        "Number of Classes: Binary classification predicts between exactly 2 mutually exclusive outcomes (e.g., 0/1, Spam/Not Spam), whereas Multiclass predicts among 3 or more classes (e.g., handwritten digits 0–9).",
        "Decision Boundaries: Binary classification separates data using a single decision boundary, while Multiclass requires multiple boundaries across feature space.",
        "Algorithms Used: Binary commonly uses Logistic Regression or Binary SVM; Multiclass uses Softmax Regression, Random Forest, KNN, or OvR/OvO SVM.",
        "Evaluation Matrix: Binary uses a 2 × 2 Confusion Matrix (TP, TN, FP, FN), whereas Multiclass uses an N × N Confusion Matrix with macro/micro-averaged metrics."
      ],
      topicId: "ama-u5-t2",
      video: {
        url: "https://www.youtube.com/watch?v=fx88D0ykGdU",
        label: "U5 - Watch Unit Lecture ▶",
        match: "unit"
      }
    }
  ];
})();
