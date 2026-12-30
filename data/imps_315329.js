(function () {
  if (!window.MSBTE_DATA || !window.MSBTE_DATA.subjects || !window.MSBTE_DATA.subjects["315329"]) {
    return;
  }

  window.MSBTE_DATA.subjects["315329"].imps = [
    {
      id: "nlp_imp_1",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Direct 100% Repeat in Winter 2025 (Q.2b) & Summer 2026 (Q.2b) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26", "100% Repeat"],
      question: "Differentiate between Stemming and Lemmatization with suitable examples.",
      answer: [
        "Approach: Stemming uses fast heuristic rule-based suffix chopping, whereas Lemmatization performs full morphological analysis and dictionary lookup.",
        "Output Validity: Stemming may produce non-dictionary roots (e.g., 'studies' -> 'studi', 'happily' -> 'happili'), while Lemmatization always returns a valid dictionary word/lemma (e.g., 'studies' -> 'study', 'happy').",
        "Context Awareness: Stemming ignores sentence context and POS tags; Lemmatization uses POS context to resolve irregular forms accurately (e.g., 'better' -> 'good').",
        "Speed & Tools: Stemming is faster and ideal for search indexing (Porter, Lancaster, Snowball); Lemmatization is slower and relies on lexical databases like WordNet or spaCy for high-accuracy NLP."
      ],
      diagramTip: "Draw a clean 4-row comparison table with columns: Parameter | Stemming | Lemmatization (Method, Output Validity, POS Context, Speed/Examples).",
      topicId: "nlp_u2_t2",
      video: {
        url: "https://www.youtube.com/watch?v=39j4NEFzpxA",
        label: "Unit 2 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_2",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.5c) & Summer 2026 (Q.1f) + Guaranteed Numerical",
      tags: ["Super 30", "Repeated W25 & S26", "Guaranteed Numerical"],
      question: "Compute the Cosine Similarity between document vectors A = [3, 0, 2, 5, 1] and B = [1, 2, 0, 3, 4], and interpret the result for NLP.",
      answer: [
        "Step 1 (Dot Product): A · B = (3×1) + (0×2) + (2×0) + (5×3) + (1×4) = 3 + 0 + 0 + 15 + 4 = 22.",
        "Step 2 (Vector Magnitudes): ||A|| = √(3² + 0² + 2² + 5² + 1²) = √39 ≈ 6.2450, and ||B|| = √(1² + 2² + 0² + 3² + 4²) = √30 ≈ 5.4772.",
        "Step 3 (Cosine Similarity): cos(θ) = 22 / (√39 × √30) = 22 / 34.2053 ≈ 0.6432 (64.32% similarity).",
        "NLP Interpretation: An angle θ ≈ 50.0° indicates moderate-to-high topical and lexical overlap between the two documents.",
        "Length Invariance: Because vectors are normalized by their magnitudes, Cosine Similarity compares orientation rather than raw word count, avoiding bias between short and long documents."
      ],
      formula: "cos(θ) = (A · B) / (||A|| × ||B||) = Σ(Aᵢ × Bᵢ) / [√(ΣAᵢ²) × √(ΣBᵢ²)]",
      diagramTip: "Sketch two vectors A and B from the origin in 2D space with angle θ ≈ 50° between them to illustrate angular similarity.",
      topicId: "nlp_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ",
        label: "Unit 4 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_3",
      unit: "U5",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.5a) & Summer 2026 (Q.3c) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26"],
      question: "Explain the Transformer Architecture (Encoder-Decoder) and Scaled Dot-Product Self-Attention with equations.",
      answer: [
        "Core Innovation: Introduced by Vaswani et al. (2017), the Transformer eliminates sequential RNNs and uses Self-Attention with Positional Encoding, enabling massive parallel GPU training.",
        "Encoder-Decoder Stack: Each Encoder block has Multi-Head Self-Attention + Feed-Forward Network (FFN) with Residual Connections and Layer Normalization; the Decoder adds Masked Self-Attention and Encoder-Decoder Cross-Attention.",
        "Query, Key, Value (Q, K, V): Each token embedding is projected into Query (what this token looks for), Key (what each token offers), and Value (content to aggregate) vectors.",
        "Scaling Factor (√d_k): Dividing dot products by √d_k prevents large values from pushing softmax into tiny-gradient saturation zones.",
        "Challenge: Self-Attention has quadratic time and memory complexity O(N²) with sequence length N, demanding high GPU compute."
      ],
      formula: "Attention(Q, K, V) = softmax((Q Kᵀ) / √d_k) V  |  MultiHead(Q,K,V) = Concat(head₁,...,headₕ) Wᴼ  |  FFN(x) = max(0, xW₁ + b₁)W₂ + b₂",
      diagramTip: "Draw the side-by-side Encoder (Input Embedding + Positional Encoding -> Multi-Head Attention -> Add & Norm -> FFN -> Add & Norm) and Decoder block diagram.",
      topicId: "nlp_u5_t1",
      video: {
        url: "https://www.youtube.com/watch?v=zt1KcFJqMto",
        label: "Unit 5 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_4",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.6a) & Summer 2026 (Q.6a) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26"],
      question: "Compare and explain the approaches to POS Tagging: Rule-Based, Stochastic (HMM), and Brill's Transformation-Based Learning (TBL).",
      answer: [
        "Rule-Based POS Tagging: Uses a dictionary lexicon to list possible tags for each word and applies hand-crafted linguistic context rules to eliminate invalid tags.",
        "Stochastic (HMM) Tagging: Assigns the most probable tag sequence using Transition probability P(tᵢ|tᵢ₋₁) and Emission probability P(wᵢ|tᵢ), decoded efficiently via the Viterbi algorithm.",
        "Brill's Transformation-Based Learning (TBL): A hybrid approach that assigns each word its most frequent baseline tag first, then iteratively learns and applies error-correcting transformation rules from tagged training data.",
        "Trade-offs: Rule-based systems need heavy manual linguistics effort; HMM handles unseen words probabilistically from corpora; Brill's TBL produces compact, human-readable rule logs with strong accuracy."
      ],
      formula: "T̂ = argmax_T P(T | W) = argmax_T Π P(tᵢ | tᵢ₋₁) × P(wᵢ | tᵢ)",
      diagramTip: "Present a 3-column comparison table (Rule-Based vs. Stochastic HMM vs. Brill's TBL) comparing Mechanism, Training Data Need, Unknown Word Handling, and Interpretability.",
      topicId: "nlp_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=3bsNu4OcY8A",
        label: "Unit 3 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_5",
      unit: "U5",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.2c, Q.4b) & Summer 2026 (Q.4e) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26"],
      question: "Explain Transfer Learning in NLP and describe the Hugging Face Ecosystem with its key classes.",
      answer: [
        "Transfer Learning Concept: A large foundational language model (e.g., BERT, GPT) is first pre-trained on massive unlabelled text corpora to learn grammar and semantics, then fine-tuned on a small labeled dataset for a specific downstream task.",
        "Efficiency Benefit: Saves enormous compute cost, training time, and labeled data compared to training deep NLP models from scratch.",
        "Hugging Face Ecosystem: Open-source NLP platform comprising four core pillars — Hub (pretrained model weights), Tokenizers (fast Rust subword tokenizers), Datasets (Apache Arrow streaming datasets), and Accelerate (distributed multi-GPU training).",
        "Key Transformers Classes: AutoTokenizer automatically loads matching subword tokenization rules, while AutoModelForSequenceClassification loads pretrained weights with a classification head for tasks like sentiment analysis."
      ],
      diagramTip: "Draw a 2-stage Transfer Learning diagram: Stage 1 (Pre-training on Large Corpus -> Base Transformer) -> Stage 2 (Fine-tuning on Task Data -> Sentiment/NER/QA Model).",
      topicId: "nlp_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=zt1KcFJqMto",
        label: "Unit 5 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_6",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.1a, Q.3a) & Summer 2026 (Q.1a, Q.1g, Q.2a)",
      tags: ["Super 30", "Repeated W25 & S26"],
      question: "Define NLP. Differentiate between NLU and NLG and list four real-world NLP applications.",
      answer: [
        "NLP Definition: Natural Language Processing bridges human communication and computer execution, enabling machines to read, interpret, and generate human language.",
        "NLU (Natural Language Understanding): Converts unstructured raw text into structured machine meaning via morphological, syntactic, and semantic analysis to extract user intent.",
        "NLG (Natural Language Generation): Produces fluent, grammatically correct human-readable responses from structured data through text planning, sentence planning, and text realization.",
        "Four Core Applications: Machine Translation (e.g., English to Hindi), Sentiment Analysis (product reviews), Named Entity Recognition / Information Extraction, and Virtual Chatbots / Text Summarization."
      ],
      diagramTip: "Draw a simple block diagram: Raw Human Input -> [NLU: Parse & Intent] -> Structured Representation -> [NLG: Plan & Realize] -> Human-Readable Output.",
      topicId: "nlp_u1_t1",
      video: {
        url: "https://www.youtube.com/watch?v=-XZOI4oYXv8",
        label: "Unit 1 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_7",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.3b) & Summer 2026 (Q.4c, Q.5b) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26"],
      question: "Differentiate between Constituency Parsing and Dependency Parsing with structure and suitability for free word-order languages.",
      answer: [
        "Constituency Parsing: Breaks a sentence into nested phrase-structure constituents (S, NP, VP, PP) governed by Context-Free Grammar (CFG) rules.",
        "Dependency Parsing: Maps direct, labeled grammatical links (e.g., nsubj, dobj) between a head word and its dependent words without intermediate phrase nodes.",
        "Tree Nodes: Constituency trees contain both non-terminal phrase labels (NP, VP) and terminal words; Dependency trees contain only the sentence's actual words connected by directed arcs.",
        "Free Word-Order Languages: Dependency parsing handles flexible word-order languages (like Hindi or Marathi) far more cleanly than rigid phrase-structure constituency grammars."
      ],
      diagramTip: "Draw side-by-side trees for 'The dog chased the cat': Left = Constituency tree (S -> NP + VP), Right = Dependency arcs radiating from root verb 'chased'.",
      topicId: "nlp_u3_t3",
      video: {
        url: "https://www.youtube.com/watch?v=3bsNu4OcY8A",
        label: "Unit 3 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_8",
      unit: "U3",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.4c) & Summer 2026 (Q.6b) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26", "Python Code"],
      question: "Explain Partial Parsing (Chunking and Chinking) and write Python NLTK code using RegexpParser to extract Noun Phrases (NP).",
      answer: [
        "Chunking (Shallow Parsing): Groups POS-tagged tokens into non-overlapping syntactic phrases such as Noun Phrases (NP) or Verb Phrases (VP) without building a full deep parse tree.",
        "Chinking: The reverse operation that defines token patterns to exclude from an existing chunk (for example, stripping out prepositions or verbs inside a broad match).",
        "Regex Grammar Syntax: Curly braces `{...}` mark tokens to include in a chunk (e.g., `{<DT>?<JJ>*<NN>}`), while inverted braces `}...{` mark tokens to chink out (e.g., `}<IN>+{`).",
        "Output Structure: NLTK's `RegexpParser.parse()` outputs a flat tree structure highlighting extracted phrase subtrees ready for information extraction."
      ],
      code: "import nltk\nsentence = [(\"the\", \"DT\"), (\"big\", \"JJ\"), (\"dog\", \"NN\"), (\"barked\", \"VBD\")]\ngrammar = r\"\"\"\n  NP: {<DT>?<JJ>*<NN>}\n      }<VBD|IN>+{  # Chink out verbs or prepositions\n\"\"\"\ncp = nltk.RegexpParser(grammar)\nresult = cp.parse(sentence)\nprint(result)",
      diagramTip: "Draw the resulting flat chunk tree: S -> [NP: (the/DT, big/JJ, dog/NN)] + (barked/VBD).",
      topicId: "nlp_u3_t4",
      video: {
        url: "https://www.youtube.com/watch?v=3bsNu4OcY8A",
        label: "Unit 3 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_9",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.6c) & Summer 2026 (Q.3d) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26"],
      question: "Explain N-Gram Language Modeling (Unigrams, Bigrams, Trigrams) with an example sentence, Markov assumption, and trade-offs.",
      answer: [
        "Definition: An N-Gram is a contiguous sequence of N tokens extracted from a text corpus to model local word order and predict the next word.",
        "Types on 'The wheels on the bus': Unigrams (N=1): ['The', 'wheels', 'on', 'the', 'bus']; Bigrams (N=2): [('The','wheels'), ('wheels','on'), ('on','the'), ('the','bus')]; Trigrams (N=3): [('The','wheels','on'), ('wheels','on','the'), ('on','the','bus')].",
        "Markov Assumption: Simplifies sequence probability by assuming the next word depends only on the immediately preceding (N − 1) words instead of the entire sentence history.",
        "Trade-off: Increasing N captures richer syntactic context, but exponentially increases vocabulary matrix sparsity, memory requirements, and zero-probability unseen sequences."
      ],
      formula: "P(w₁, w₂, ..., wₘ) ≈ Π P(wᵢ | wᵢ₋ₙ₊₁, ..., wᵢ₋₁)  [Bigram: P(wᵢ | wᵢ₋₁) = Count(wᵢ₋₁, wᵢ) / Count(wᵢ₋₁)]",
      topicId: "nlp_u2_t4",
      video: {
        url: "https://www.youtube.com/watch?v=ZUhSFY1so_M",
        label: "Unit 2 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_10",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.4e) & Summer 2026 (Q.3a) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26"],
      question: "Explain Byte-Pair Encoding (BPE) subword tokenization step-by-step and state how it solves the Out-Of-Vocabulary (OOV) problem.",
      answer: [
        "Core Idea: BPE is a data-driven subword tokenization algorithm that iteratively merges the most frequent adjacent character or symbol pairs in a training corpus.",
        "Step 1 (Base Vocabulary): Split every word into individual characters and append an end-of-word marker (`</w>`) to preserve word boundaries.",
        "Step 2 (Iterative Merging): Count all adjacent symbol pairs across the corpus, merge the highest-frequency pair into a new subword token, and repeat until the target vocabulary size is reached.",
        "OOV Resolution: Unseen or rare compound words are decomposed into known subword pieces (or characters) instead of failing as `<UNK>`, which is why modern transformers like GPT and BERT rely on subword tokenizers."
      ],
      diagramTip: "Show a 3-step mini merge trace (e.g., 'l o w </w>', 'l o w e r </w>' -> merge 'l'+'o' -> 'lo', then 'lo'+'w' -> 'low').",
      topicId: "nlp_u2_t1",
      video: {
        url: "https://www.youtube.com/watch?v=39j4NEFzpxA",
        label: "Unit 2 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_11",
      unit: "U2",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.1b, Q.1c) & Summer 2026 (Q.1e) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26", "Python Code"],
      question: "Explain Regular Expressions (Regex) operators, operator precedence, and practical NLP applications with a phone-number pattern.",
      answer: [
        "Pattern Operators: Regular expressions match text patterns using anchors (`^` start, `$` end), wildcards (`.`), character classes (`\\d`, `[a-z]`), quantifiers (`*`, `+`, `?`, `{n,m}`), and alternation (`|`).",
        "Operator Precedence (Highest to Lowest): (1) Parentheses `()` grouping, (2) Quantifiers `* + ? {n,m}`, (3) Concatenation (sequence), and (4) Disjunction / Alternation `|`.",
        "Text Cleaning Applications: Strips HTML tags (`<.*?>`), URLs, email handles, extra whitespace, and non-alphanumeric punctuation from raw scraped text.",
        "Information Extraction: Extracts structured entities like 10-digit Indian phone numbers (`^(\\+91[-\\s]?)?[6-9]\\d{9}$`), dates, zip codes, and currency figures."
      ],
      code: "import re\ntext = \"Contact 9876543210 or visit <b>https://msbte.org</b>\"\nphones = re.findall(r'\\b[6-9]\\d{9}\\b', text)\nclean = re.sub(r'<.*?>|https?://\\S+', '', text).strip()",
      topicId: "nlp_u2_t3",
      video: {
        url: "https://www.youtube.com/watch?v=ZUhSFY1so_M",
        label: "Unit 2 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_12",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.3c) & Summer 2026 (Q.2a) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26"],
      question: "Define a Text Corpus. Explain its significance, classifications, and linguistic annotation utilities.",
      answer: [
        "Definition: A Text Corpus (plural: Corpora) is a large, structured, machine-readable collection of written or spoken texts used as empirical training and benchmarking data for NLP.",
        "Classifications: Divided into Monolingual (single language), Multilingual (multiple languages), Parallel (sentence-aligned translations for Machine Translation), and Spoken (transcribed audio) corpora.",
        "Linguistic Annotations: Raw corpora are enriched with metadata such as Part-of-Speech (POS) tags, syntactic parse treebanks, and Named Entity Recognition (NER) labels.",
        "Analysis Utilities: Studied using Keyword-in-Context (KWIC) concordance tools, collocation extractors, and word frequency distributions."
      ],
      topicId: "nlp_u1_t3",
      video: {
        url: "https://www.youtube.com/watch?v=w4a0SrymMvQ",
        label: "Unit 1 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_13",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.1) & Summer 2026 (Q.1a) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26"],
      question: "Explain the Levels of Linguistic Analysis in NLP and classify the four types of Ambiguity.",
      answer: [
        "Phonological & Morphological Levels: Phonology analyzes speech sound patterns; Morphology analyzes internal word structure (roots, stems, prefixes, suffixes).",
        "Lexical & Syntactic Levels: Lexical analysis determines individual word meanings/POS; Syntactic analysis verifies sentence grammar via parse trees.",
        "Semantic, Pragmatic & Discourse Levels: Semantics extracts literal sentence meaning; Pragmatics interprets speaker intent in real-world context; Discourse links references across multiple sentences.",
        "Four Types of Ambiguity: (1) Lexical (word has multiple meanings, e.g., 'bank'), (2) Syntactic (multiple valid parse trees), (3) Semantic (multiple logical scope interpretations), and (4) Pragmatic (meaning depends on real-world context or sarcasm)."
      ],
      diagramTip: "Draw a 6-step vertical ladder from bottom (Phonetics/Phonology -> Morphology -> Lexical -> Syntax -> Semantics -> Pragmatics/Discourse) at the top.",
      topicId: "nlp_u1_t2",
      video: {
        url: "https://www.youtube.com/watch?v=-XZOI4oYXv8",
        label: "Unit 1 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_14",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.1g) & Summer 2026 (Q.4a) + Exam Master Guide",
      tags: ["Super 30", "Repeated W25 & S26"],
      question: "Explain Semantic Networks and WordNet concepts (Synsets, Hypernymy, Meronymy) in NLP.",
      answer: [
        "Semantic Network: A graph-based knowledge representation where nodes represent concepts or words and labeled directed edges express semantic relationships like `IS-A` and `HAS-A` / `PART-OF`.",
        "WordNet Architecture: A large lexical database of English that groups synonymous words into unordered sets called Synsets (synonym sets), each representing a distinct semantic concept.",
        "Hierarchical Relations: WordNet interlinks Synsets via Hypernymy/Hyponymy (`IS-A` hierarchy, e.g., Dog -> Canine -> Animal) and Meronymy/Holonymy (`PART-OF` relation, e.g., Wheel -> Car).",
        "NLP Utilities: Widely used for Lemmatization (WordNetLemmatizer), Word Sense Disambiguation (WSD), query expansion, and measuring semantic similarity."
      ],
      diagramTip: "Draw a mini Semantic Network graph: [Animal] <--IS-A-- [Dog] --HAS-A--> [Tail], and [Vehicle] <--IS-A-- [Car] --HAS-A--> [Wheel].",
      topicId: "nlp_u1_t4",
      video: {
        url: "https://www.youtube.com/watch?v=jfr40y3rN8Y",
        label: "Unit 1 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_15",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Summer 2026 (Q.1d, Q.4d) + Exam Master Guide",
      tags: ["Super 30", "Repeated in S26", "Python Code"],
      question: "Explain TF-IDF (Term Frequency - Inverse Document Frequency) with mathematical formulas, Python Scikit-Learn code, and limitations.",
      answer: [
        "Term Frequency (TF): Measures how frequently a term `t` appears in document `d` relative to the total words in `d`, capturing local relevance.",
        "Inverse Document Frequency (IDF): Penalizes words that appear across nearly all documents (like 'the', 'is') and boosts rare, informative domain keywords across corpus `D` of size `N`.",
        "Combined TF-IDF Weight: Multiplying TF × IDF gives a high score only when a word occurs often in one specific document but rarely in the rest of the corpus.",
        "Key Limitations: Produces high-dimensional sparse matrices, ignores word order/grammar, and has zero semantic awareness (treats synonyms as orthogonal dimensions)."
      ],
      formula: "TF(t, d) = Count(t in d) / Total words in d  |  IDF(t, D) = log₁₀(N / DF(t))  |  TF-IDF = TF × IDF",
      code: "from sklearn.feature_extraction.text import TfidfVectorizer\ncorpus = [\"cat sat on the mat\", \"dog sat on the log\"]\ntfidf = TfidfVectorizer()\nX = tfidf.fit_transform(corpus)\nprint(tfidf.get_feature_names_out())\nprint(X.toarray())",
      topicId: "nlp_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ",
        label: "Unit 4 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_16",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Summer 2026 (Q.3b, Q.5c) + Exam Master Guide",
      tags: ["Super 30", "Repeated in S26"],
      question: "Differentiate between Static Word Embeddings (Word2Vec) and Contextual Word Embeddings (BERT, ELMo), and explain Word Sense Disambiguation (WSD).",
      answer: [
        "Static Embeddings (Word2Vec, GloVe): Assign a single fixed numerical vector to each word regardless of surrounding sentence context, failing on polysemous words.",
        "Contextual Embeddings (BERT, ELMo): Generate dynamic word vectors on the fly based on the entire surrounding sentence, producing different vectors for different meanings of the same word.",
        "Word Sense Disambiguation (WSD): Resolves the exact intended sense of an ambiguous word in context — for example, mapping 'river bank' and 'money bank' to distant regions in vector space.",
        "Architectures: BERT uses bidirectional Transformer Self-Attention to inspect left and right context simultaneously, while ELMo derives contextual vectors from deep bidirectional LSTMs."
      ],
      diagramTip: "Show 'bank' in two sentences ('river bank' vs. 'bank account') producing the SAME vector under Word2Vec but TWO DISTINCT vectors under BERT.",
      topicId: "nlp_u4_t3",
      video: {
        url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ",
        label: "Unit 4 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_17",
      unit: "U5",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Summer 2026 (Q.5a, Q.6c) + Exam Master Guide",
      tags: ["Super 30", "Repeated in S26", "Python Code"],
      question: "Design an End-to-End Sentiment Classification Pipeline in Python using Scikit-Learn and list the 6 stages of an NLP application pipeline.",
      answer: [
        "Six End-to-End NLP Stages: (1) Data Acquisition & EDA, (2) Text Cleaning & Preprocessing, (3) Feature Extraction (TF-IDF/Embeddings), (4) Model Training, (5) Evaluation (Confusion Matrix & F1), and (6) Serialization (`joblib`) & Deployment.",
        "Scikit-Learn Pipeline: Chains `TfidfVectorizer` (lowercase, stopword removal, unigram+bigram features) directly into a `MultinomialNB` classifier so preprocessing and inference stay consistent.",
        "Training & Prediction: `.fit(train_texts, train_labels)` learns vocabulary weights and class priors; `.predict()` classifies unseen customer reviews as Positive (`1`) or Negative (`0`).",
        "Applications: Powers e-commerce product review analysis, social media brand monitoring, and automated customer feedback triage."
      ],
      code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import Pipeline\n\ntrain_texts = [\"I love this smartphone it is amazing\", \"Terrible customer service slow delivery\"]\ntrain_labels = [1, 0]  # 1 = Positive, 0 = Negative\n\nnlp_pipeline = Pipeline([\n    ('tfidf', TfidfVectorizer(lowercase=True, stop_words='english', ngram_range=(1, 2))),\n    ('classifier', MultinomialNB())\n])\nnlp_pipeline.fit(train_texts, train_labels)\nprint(nlp_pipeline.predict([\"Great product loved it\"]))  # Output: [1]",
      diagramTip: "Draw a 6-box horizontal flow: Raw Text -> Preprocessing -> TF-IDF Vectorizer -> MultinomialNB -> Evaluation -> Deployment.",
      topicId: "nlp_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=zt1KcFJqMto",
        label: "Unit 5 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_18",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Summer 2026 (Q.1c, Q.2c, Q.5b) + Exam Master Guide",
      tags: ["Super 30", "Repeated in S26"],
      question: "Compare Top-Down Parsing and Bottom-Up Parsing strategies with Context-Free Grammar (CFG) parse tree construction.",
      answer: [
        "Top-Down Parsing (Goal-Driven): Starts at the root start symbol `S` and repeatedly expands non-terminals using CFG production rules (`S -> NP VP`) downward until matching the input words.",
        "Bottom-Up Parsing (Data-Driven): Starts from the input terminal words and applies shift-reduce grammar reductions upward to combine constituents until reconstructing the root `S`.",
        "Pros & Cons of Top-Down: Never builds constituents irrelevant to `S`, but can waste effort backtracking on rules that do not match the actual input words and risks infinite left recursion.",
        "Pros & Cons of Bottom-Up: Guided directly by actual input words and avoids left-recursion traps, though it may build valid local subtrees that never connect into a valid full sentence `S`."
      ],
      diagramTip: "Draw two arrows beside a mini parse tree (S -> NP + VP): downward arrow labeled 'Top-Down (Expand from S)' and upward arrow labeled 'Bottom-Up (Reduce from words)'.",
      topicId: "nlp_u3_t3",
      video: {
        url: "https://www.youtube.com/watch?v=3bsNu4OcY8A",
        label: "Unit 3 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_19",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Summer 2026 (Q.5a) + Exam Master Guide",
      tags: ["Super 30", "Repeated in S26"],
      question: "Describe the 5-Stage Raw Text Cleaning and Preprocessing Pipeline in NLP with suitable operations at each stage.",
      answer: [
        "Stage 1 (Raw Text Collection): Gathers unstructured text from web scraping, documents, reviews, or social media streams.",
        "Stage 2 (Noise Removal via Regex): Strips HTML tags, URLs, emojis, extra whitespace, and unwanted special symbols using Regular Expressions.",
        "Stage 3 (Case Folding & Contraction Expansion): Converts text to lowercase for uniformity and expands contractions (e.g., \"can't\" -> \"cannot\") into standard tokens.",
        "Stage 4 (Tokenization & Stopword Removal): Splits continuous text into word or subword tokens and filters out high-frequency functional words ('is', 'the', 'at').",
        "Stage 5 (Stemming / Lemmatization): Reduces inflected words to their root or dictionary base form so feature matrices remain compact and consistent."
      ],
      diagramTip: "Draw a 5-step pipeline flowchart showing a sample raw string getting cleaner at every block until final normalized tokens emerge.",
      topicId: "nlp_u2_t3",
      video: {
        url: "https://www.youtube.com/watch?v=ZUhSFY1so_M",
        label: "Unit 2 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_20",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Summer 2026 (Q.4c) + Exam Master Guide",
      tags: ["Super 30", "Repeated in S26"],
      question: "Explain Syntactic Ambiguity and PP-Attachment with two distinct parse trees for 'The girl saw the boy with a telescope'.",
      answer: [
        "Syntactic Ambiguity: Occurs when a single grammatically valid sentence can be parsed into two or more structurally different parse trees carrying distinct meanings.",
        "PP-Attachment Ambiguity: Happens when a Prepositional Phrase (PP, here 'with a telescope') can legitimately attach to either the Verb Phrase (VP) or the Noun Phrase (NP).",
        "Parse Tree 1 (VP Attachment): `VP -> V NP PP` attaches 'with a telescope' to the verb 'saw', meaning the girl used the telescope as an instrument to see the boy.",
        "Parse Tree 2 (NP Attachment): `NP -> NP PP` attaches 'with a telescope' inside the object NP 'the boy', meaning the boy was holding/carrying the telescope."
      ],
      diagramTip: "Draw BOTH parse trees side-by-side: Tree 1 has VP branching into (V, NP, PP); Tree 2 has VP -> (V, NP) where NP branches into (Det, N, PP).",
      topicId: "nlp_u3_t3",
      video: {
        url: "https://www.youtube.com/watch?v=3bsNu4OcY8A",
        label: "Unit 3 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_21",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.2d, Q.6a) + Exam Master Guide",
      tags: ["Super 30", "Repeated in W25"],
      question: "Explain Part-of-Speech (POS) Tagging, English Open vs. Closed Word Classes, and the Penn Treebank Tagset with a tagged example.",
      answer: [
        "POS Tagging: The automated process of labeling each word in a sentence with its grammatical role based on both its definition and sentence context.",
        "Open vs. Closed Word Classes: Open classes continuously accept new words and carry core meaning (Nouns, Verbs, Adjectives, Adverbs); Closed classes have fixed membership and provide grammatical structure (Prepositions, Pronouns, Determiners, Conjunctions).",
        "Penn Treebank Tagset: Standard 36-tag English tagset including `NNP` (Proper Noun), `NN` (Singular Noun), `VBD` (Past-tense Verb), `VBZ` (3rd-person Verb), `JJ` (Adjective), `DT` (Determiner), and `IN` (Preposition).",
        "Tagged Example: 'Sachin (NNP) played (VBD) cricket (NN) for (IN) India (NNP)' — resolves POS ambiguity and feeds downstream parsing and NER."
      ],
      topicId: "nlp_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=3bsNu4OcY8A",
        label: "Unit 3 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_22",
      unit: "U3",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.1f, Q.3d) + Exam Master Guide",
      tags: ["Super 30", "Repeated in W25"],
      question: "Explain Named Entity Recognition (NER) and the BIO / IOB Tagging Scheme with a labeled sentence example.",
      answer: [
        "NER Objective: Automatically locates proper-noun spans in unstructured text and classifies them into predefined categories such as Person (`PER`), Organization (`ORG`), Location (`LOC`), Date, or Money.",
        "BIO / IOB Format: Assigns a prefix to every token — `B-` marks the Beginning of an entity, `I-` marks tokens Inside a multi-word entity, and `O` marks tokens Outside any entity.",
        "Labeled Example: 'Jane (B-PER) Smith (I-PER) lives (O) in (O) United (B-LOC) States (I-LOC)'.",
        "Boundary Precision: Distinguishing `B-` from `I-` prevents consecutive entities of the same type from accidentally merging into a single span."
      ],
      diagramTip: "Write the sentence horizontally in a table row with the corresponding BIO tags (`B-PER`, `I-PER`, `O`, `O`, `B-LOC`, `I-LOC`) directly underneath each word.",
      topicId: "nlp_u3_t2",
      video: {
        url: "https://www.youtube.com/watch?v=3bsNu4OcY8A",
        label: "Unit 3 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_23",
      unit: "U2",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.5b) + Exam Master Guide",
      tags: ["Super 30", "Repeated in W25"],
      question: "Explain the Porter Stemmer algorithm architecture, measure (m), rules, word tracing, and compare it with Lancaster and Snowball stemmers.",
      answer: [
        "Word Measure (m): Porter Stemmer represents words as `[C](VC)^m[V]` (consonant/vowel groups), where `m` counts Vowel-Consonant sequences to guard against stripping short roots too aggressively.",
        "5 Sequential Phases: Passes each word through 5 ordered rule sets — Step 1 handles plurals & past participles (`SSES -> SS`, `IES -> I`, `S -> ''`, `-ing` removal), while Steps 2–5 strip derivational suffixes.",
        "Word Tracing: 'caresses' -> 'caress', 'running' -> 'run', 'happily' -> 'happili'.",
        "Errors: Can suffer from over-stemming (merging unrelated words to the same root) or under-stemming (failing to merge truly related variants).",
        "Stemmer Comparison: Porter is moderate and predictable; Lancaster is faster and far more aggressive (high over-stemming); Snowball (Porter2) refines Porter's rules with better accuracy and multi-language support."
      ],
      formula: "Word Pattern: [C](VC)ᵐ[V]   (m = count of VC repetitions; rules fire conditionally on m > 0 or m > 1)",
      topicId: "nlp_u2_t2",
      video: {
        url: "https://www.youtube.com/watch?v=39j4NEFzpxA",
        label: "Unit 2 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_24",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.6b) + Exam Master Guide",
      tags: ["Super 30", "Repeated in W25"],
      question: "Explain the Vector Space Model (VSM) geometry, Term-Document Matrix, and term weighting schemes in NLP.",
      answer: [
        "VSM Concept: Represents documents and search queries as numerical vectors inside a |V|-dimensional Euclidean space where each unique vocabulary term forms an orthogonal axis.",
        "Term-Document Matrix: Rows correspond to vocabulary terms and columns correspond to documents (or vice versa), storing numerical term weights in each cell.",
        "Three Weighting Schemes: (1) Binary Weighting (`0` absent, `1` present), (2) Term Frequency (TF raw count in document), and (3) TF-IDF (statistically scales local frequency by inverse document frequency).",
        "Similarity & Applications: Document relevance is ranked using geometric angle (Cosine Similarity) or distance, powering search engines, document clustering, and text classification."
      ],
      diagramTip: "Draw a 3D coordinate space (axes: Term1, Term2, Term3) with vectors D1, D2, and Query Q showing small angle θ between Q and the matching document.",
      topicId: "nlp_u4_t2",
      video: {
        url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ",
        label: "Unit 4 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_25",
      unit: "U4",
      marks: 6,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.4d) + Exam Master Guide",
      tags: ["Super 30", "Repeated in W25"],
      question: "Compare Word2Vec CBOW and Skip-Gram architectures, explain Negative Sampling, and contrast Word2Vec with Bag-of-Words (BoW).",
      answer: [
        "CBOW (Continuous Bag-of-Words): Predicts the center target word `w_t` from averaged surrounding context window words; trains faster and performs strongly on frequent words.",
        "Skip-Gram: Predicts surrounding context words given a single center target word `w_t`; trains slower but excels on small datasets and rare words.",
        "Negative Sampling: Speeds up training by converting expensive full-vocabulary Softmax into fast binary classification over 1 true context word plus a few randomly sampled negative words.",
        "Word2Vec vs. BoW: BoW produces sparse, high-dimensional (`|V|`), orthogonal count vectors with zero semantics; Word2Vec learns dense, low-dimensional (50–300 dim) vectors capturing semantic analogies (`v_king - v_man + v_woman ≈ v_queen`)."
      ],
      formula: "Vector Analogy: v(king) − v(man) + v(woman) ≈ v(queen)",
      diagramTip: "Draw CBOW (multiple context inputs -> Projection/Average -> 1 target word) beside Skip-Gram (1 target word -> Projection -> multiple context outputs).",
      topicId: "nlp_u4_t3",
      video: {
        url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ",
        label: "Unit 4 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_26",
      unit: "U4",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.1e) + Exam Master Guide",
      tags: ["Super 30", "Repeated in W25"],
      question: "Differentiate between One-Hot Encoding and Bag-of-Words (BoW) text representations and state their limitations.",
      answer: [
        "One-Hot Encoding: Represents each individual word as a binary vector of length `|V|` containing a single `1` at its vocabulary index and `0` everywhere else.",
        "Bag-of-Words (BoW): Represents an entire document by summing word counts (frequency histogram) across the vocabulary, effectively aggregating One-Hot word vectors.",
        "Sparsity & Dimensionality: Both create massive, memory-heavy sparse matrices dominated by zeros as vocabulary size grows.",
        "Semantic & Order Loss: Neither preserves word order/grammar ('dog bites man' equals 'man bites dog' in BoW), and every word vector is orthogonal, capturing zero similarity between synonyms."
      ],
      topicId: "nlp_u4_t1",
      video: {
        url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ",
        label: "Unit 4 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_27",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.2a) + Exam Master Guide",
      tags: ["Super 30", "Repeated in W25"],
      question: "Explain Lexical Semantic Relations in NLP: Synonymy, Antonymy, Hyponymy, Meronymy, and Polysemy with examples.",
      answer: [
        "Synonymy & Antonymy: Synonymy links words with similar meanings (e.g., big / large); Antonymy links words with opposite meanings (e.g., hot / cold).",
        "Hyponymy / Hypernymy (IS-A): Hierarchical specific-to-general relation where a hyponym is a subtype of its hypernym (e.g., 'car' is a hyponym of 'vehicle'; 'dog' -> 'canine').",
        "Meronymy (HAS-A / PART-OF): Structural part-to-whole relation (e.g., 'wheel' is a meronym of 'car').",
        "Polysemy: A single word form carrying multiple distinct senses depending on context (e.g., 'bank' of a river vs. financial 'bank'), creating Lexical Ambiguity in NLP."
      ],
      topicId: "nlp_u1_t4",
      video: {
        url: "https://www.youtube.com/watch?v=w4a0SrymMvQ",
        label: "Unit 1 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_28",
      unit: "U1",
      marks: 4,
      isRepeat: true,
      repeatInfo: "Repeated in Winter 2025 (Q.4a) + Exam Master Guide",
      tags: ["Super 30", "Repeated in W25"],
      question: "Explain Word Order Typology in natural languages (SVO, SOV, VSO) with examples and state its importance in Machine Translation.",
      answer: [
        "Core Classification: Categorizes world languages by the dominant syntactic ordering of Subject (S), Verb (V), and Object (O) in simple declarative clauses.",
        "Major Typologies: SOV (~45% of languages, e.g., Hindi, Marathi, Japanese), SVO (~42% of languages, e.g., English, Mandarin), and VSO (e.g., Arabic, Irish).",
        "Head Directionality: Distinguishes Head-Initial grammars (verbs/prepositions precede objects) from Head-Final grammars (verbs/postpositions follow objects).",
        "NLP & Machine Translation Impact: Translating between SVO English and SOV Hindi/Marathi requires explicit constituent reordering rules or attention alignment so translated sentences remain grammatical."
      ],
      topicId: "nlp_u1_t5",
      video: {
        url: "https://www.youtube.com/watch?v=jfr40y3rN8Y",
        label: "Unit 1 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_29",
      unit: "U5",
      marks: 6,
      isRepeat: false,
      repeatInfo: "Super 30 Core IMP (Unit 5 — Exam Master + 55Plus Guide)",
      tags: ["Super 30", "High Priority"],
      question: "Explain Confusion Matrix and NLP Classification Evaluation Metrics (Accuracy, Precision, Recall, Specificity, F1-Score) with a solved numerical.",
      answer: [
        "Confusion Matrix: A 2×2 table comparing actual vs. predicted labels via True Positives (TP), False Positives (FP), False Negatives (FN), and True Negatives (TN).",
        "Precision vs. Recall: Precision measures how many predicted positives are truly positive (`TP/(TP+FP)`); Recall (Sensitivity) measures how many actual positives were successfully caught (`TP/(TP+FN)`).",
        "F1-Score & Specificity: F1-Score is the harmonic mean of Precision and Recall (crucial for imbalanced datasets), while Specificity (`TN/(TN+FP)`) tracks true negative accuracy.",
        "Solved Numerical (N=1000, TP=70, FN=30, FP=20, TN=880): Accuracy = 950/1000 = 95.0%; Precision = 70/90 = 77.78%; Recall = 70/100 = 70.0%; Specificity = 880/900 = 97.78%; F1-Score = 2×(0.7778×0.70)/(0.7778+0.70) = 73.68%."
      ],
      formula: "Acc = (TP+TN)/N  |  P = TP/(TP+FP)  |  R = TP/(TP+FN)  |  Spec = TN/(TN+FP)  |  F1 = 2PR/(P+R) = 2TP/(2TP+FP+FN)",
      diagramTip: "Draw the 2×2 Confusion Matrix box with Actual Positive/Negative rows and Predicted Positive/Negative columns filled with TP=70, FN=30, FP=20, TN=880.",
      topicId: "nlp_u5_t2",
      video: {
        url: "https://www.youtube.com/watch?v=zt1KcFJqMto",
        label: "Unit 5 NLP Lecture",
        match: "unit"
      }
    },
    {
      id: "nlp_imp_30",
      unit: "U3",
      marks: 6,
      isRepeat: false,
      repeatInfo: "Super 30 Core IMP (Unit 3 — Exam Master + 55Plus Guide)",
      tags: ["Super 30", "High Priority"],
      question: "Explain Hidden Markov Models (HMM) for POS Tagging with Transition Probability, Emission Probability, and the Viterbi Decoding algorithm.",
      answer: [
        "HMM Formulation: Models POS tagging as a probabilistic sequence problem where POS tags (`T`) are hidden states and the observed words (`W`) are emissions generated by those states.",
        "Transition Probability P(tᵢ | tᵢ₋₁): Measures how likely tag `tᵢ` is to follow the previous tag `tᵢ₋₁` (bigram Markov assumption, e.g., `NN` frequently follows `DT`).",
        "Emission Probability P(wᵢ | tᵢ): Measures how likely a hidden POS tag `tᵢ` is to emit a specific observed word `wᵢ` (e.g., `P('book' | NN)` vs. `P('book' | VB)`).",
        "Viterbi Algorithm: Dynamic programming decoder that finds the globally highest-probability tag sequence `T̂` in O(N² × T) time without enumerating all exponential tag paths."
      ],
      formula: "T̂ = argmax_T Π P(tᵢ | tᵢ₋₁) × P(wᵢ | tᵢ)   |   Viterbi Time Complexity: O(N² · T)",
      diagramTip: "Draw a 2-row HMM state diagram: top row = hidden POS tags (DT -> JJ -> NN) linked by transition arrows; downward arrows to bottom row = observed words ('the', 'big', 'dog') labeled with emission probabilities.",
      topicId: "nlp_u3_t1",
      video: {
        url: "https://www.youtube.com/watch?v=3bsNu4OcY8A",
        label: "Unit 3 NLP Lecture",
        match: "unit"
      }
    }
  ];
})();
