/* Natural Language Processing (315329) — Complete Offline Study Data */
window.MSBTE_DATA.subjects["315329"] = {
  code: "315329",
  short: "NLP",
  name: "Natural Language Processing",
  icon: "🧠",
  accent: "#3b82f6",
  examPattern: "70 Marks (3 Hrs) • Passing: 28M • 5 Units (12+16+16+14+12)",
  videos: [
    { id: "v1", title: "NLP Exam Special — Sharath Sir (2h 40m)", url: "https://www.youtube.com/watch?v=39j4NEFzpxA", duration: "2:40:56", kind: "Exam Special", scope: "All Units" },
    { id: "v2", title: "NLP Exam Special Part 2 — Sharath Sir", url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", duration: "1:38:10", kind: "Exam Special", scope: "All Units" },
    { id: "v3", title: "NLP Special Lecture (K-Scheme)", url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ", duration: "1:07:02", kind: "Special Lecture", scope: "Core Concepts" },
    { id: "v4", title: "NLP Demo Lecture 1 (Unit I Basics)", url: "https://www.youtube.com/watch?v=-XZOI4oYXv8", duration: "19:56", kind: "Demo", scope: "Unit I" },
    { id: "v5", title: "NLP Demo Lecture 2", url: "https://www.youtube.com/watch?v=w4a0SrymMvQ", duration: "52:40", kind: "Demo", scope: "Unit I–II" },
    { id: "v6", title: "NLP Demo Lecture 3", url: "https://www.youtube.com/watch?v=ZUhSFY1so_M", duration: "40:30", kind: "Demo", scope: "Unit II" },
    { id: "v7", title: "UT Special Lecture — NLP Part 1", url: "https://www.youtube.com/watch?v=jfr40y3rN8Y", duration: "37:00", kind: "UT Special", scope: "Unit I–III" },
    { id: "v8", title: "UT Special Lecture — NLP Part 2", url: "https://www.youtube.com/watch?v=zt1KcFJqMto", duration: "34:26", kind: "UT Special", scope: "Unit III–V" }
  ],
  units: [
    {
      id: "U1",
      num: 1,
      title: "Natural Language Basics",
      marks: 12,
      topics: [
        {
          id: "nlp_u1_t1",
          title: "What is NLP? (NLU + NLG)",
          badges: ["fav"],
          marks: "2M / 4M",
          analogy: "Think of a human translator: first they LISTEN and understand what you mean (NLU), then they SPEAK back a clear reply (NLG).",
          svg: `<svg viewBox="0 0 360 110" width="100%" height="110"><rect x="10" y="30" width="95" height="50" rx="10" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/><text x="57" y="52" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e3a8a">Human Text</text><text x="57" y="68" text-anchor="middle" font-size="10" fill="#1e40af">"Book a cab"</text><path d="M105 55 L132 55" stroke="#3b82f6" stroke-width="2" marker-end="url(#arr)"/><rect x="135" y="20" width="95" height="70" rx="10" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><text x="182" y="45" text-anchor="middle" font-size="12" font-weight="bold" fill="#312e81">NLU</text><text x="182" y="62" text-anchor="middle" font-size="10" fill="#3730a3">Understands</text><text x="182" y="75" text-anchor="middle" font-size="10" fill="#3730a3">Intent &amp; Meaning</text><path d="M230 55 L257 55" stroke="#4f46e5" stroke-width="2"/><rect x="260" y="20" width="90" height="70" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="305" y="45" text-anchor="middle" font-size="12" font-weight="bold" fill="#14532d">NLG</text><text x="305" y="62" text-anchor="middle" font-size="10" fill="#166534">Generates</text><text x="305" y="75" text-anchor="middle" font-size="10" fill="#166534">Fluent Reply</text></svg>`,
          bullets: [
            "NLP lets computers read, understand, and generate human language.",
            "NLU (Understanding): Converts messy text into structured meaning (intent, entities).",
            "NLG (Generation): Turns structured data back into natural human sentences.",
            "Real-world uses: Google Translate, Chatbots, Sentiment Analysis, NER."
          ],
          formula: "NLP = NLU (Reading/Meaning) + NLG (Writing/Speaking)",
          tip: "In 2M questions, always define NLP and split it into NLU + NLG.",
          video: { url: "https://www.youtube.com/watch?v=-XZOI4oYXv8", label: "Unit / Exam-Special Lecture: NLP Basics", match: "unit" }
        },
        {
          id: "nlp_u1_t2",
          title: "Ambiguity in NLP (4 Types)",
          badges: ["imp", "fav"],
          marks: "2M / 4M",
          analogy: "If someone says 'I saw a bat', did they see a flying animal or a cricket bat? Human language is full of double meanings!",
          svg: `<svg viewBox="0 0 360 115" width="100%" height="115"><rect x="120" y="8" width="120" height="28" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="180" y="26" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Ambiguity (4 Types)</text><line x1="180" y1="36" x2="45" y2="60" stroke="#94a3b8" stroke-width="1.5"/><line x1="180" y1="36" x2="135" y2="60" stroke="#94a3b8" stroke-width="1.5"/><line x1="180" y1="36" x2="225" y2="60" stroke="#94a3b8" stroke-width="1.5"/><line x1="180" y1="36" x2="315" y2="60" stroke="#94a3b8" stroke-width="1.5"/><rect x="8" y="60" width="76" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6"/><text x="46" y="79" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e40af">Lexical</text><text x="46" y="93" text-anchor="middle" font-size="9" fill="#334155">1 word, 2+ meanings</text><rect x="96" y="60" width="78" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6"/><text x="135" y="79" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e40af">Syntactic</text><text x="135" y="93" text-anchor="middle" font-size="9" fill="#334155">2+ parse trees</text><rect x="186" y="60" width="78" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6"/><text x="225" y="79" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e40af">Semantic</text><text x="225" y="93" text-anchor="middle" font-size="9" fill="#334155">Sentence meaning</text><rect x="276" y="60" width="76" height="44" rx="7" fill="#eff6ff" stroke="#3b82f6"/><text x="314" y="79" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e40af">Pragmatic</text><text x="314" y="93" text-anchor="middle" font-size="9" fill="#334155">Context / intent</text></svg>`,
          bullets: [
            "Lexical: A single word has multiple meanings (e.g., 'bank' = river bank or money bank).",
            "Syntactic: A sentence has multiple grammar trees (e.g., 'saw the man with a telescope').",
            "Semantic: Words are clear, but the whole sentence has 2+ meanings.",
            "Pragmatic: Meaning depends on real-world situation/context."
          ],
          formula: null,
          tip: "List all 4 types with 1 short example each for easy full marks.",
          video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture: Ambiguity", match: "unit" }
        },
        {
          id: "nlp_u1_t3",
          title: "Text Corpora & Types",
          badges: ["fav"],
          marks: "4M",
          analogy: "A corpus is like a giant digital library of real-world books and articles that an AI reads to learn how humans talk.",
          svg: `<svg viewBox="0 0 360 105" width="100%" height="105"><rect x="12" y="20" width="105" height="65" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><text x="64" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">Monolingual</text><text x="64" y="58" text-anchor="middle" font-size="9.5" fill="#1e40af">1 Language only</text><text x="64" y="72" text-anchor="middle" font-size="9" fill="#475569">e.g. English Wiki</text><rect x="128" y="20" width="105" height="65" rx="9" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><text x="180" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#4c1d95">Multilingual</text><text x="180" y="58" text-anchor="middle" font-size="9.5" fill="#5b21b6">Many languages</text><text x="180" y="72" text-anchor="middle" font-size="9" fill="#475569">Not aligned</text><rect x="244" y="20" width="105" height="65" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><text x="296" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#14532d">Parallel</text><text x="296" y="58" text-anchor="middle" font-size="9.5" fill="#166534">Sentence-paired</text><text x="296" y="72" text-anchor="middle" font-size="9" fill="#475569">For Translation</text></svg>`,
          bullets: [
            "Text Corpus: A large, structured collection of real-world text used to train NLP models.",
            "Monolingual: Text in a single language (e.g., English Wikipedia).",
            "Multilingual: Texts in multiple languages without sentence-by-sentence pairing.",
            "Parallel: Paired translations (English ↔ Hindi) — essential for Machine Translation."
          ],
          formula: null,
          tip: "Mention Corpus Utilities too: Concordance (KWIC) and Collocations.",
          video: { url: "https://www.youtube.com/watch?v=w4a0SrymMvQ", label: "Unit / Exam-Special Lecture: Corpora", match: "unit" }
        },
        {
          id: "nlp_u1_t4",
          title: "Semantic Network & Lexical Relations",
          badges: ["imp", "fav"],
          marks: "2M / 4M",
          analogy: "A Semantic Network is like a family tree for words: 'Canary' → is-a → 'Bird' → can → 'Fly'.",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100"><rect x="18" y="32" width="80" height="36" rx="18" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="58" y="54" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Canary</text><line x1="98" y1="50" x2="145" y2="50" stroke="#475569" stroke-width="2"/><text x="121" y="43" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#2563eb">is-a</text><rect x="148" y="32" width="75" height="36" rx="18" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="185" y="54" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">Bird</text><line x1="223" y1="50" x2="270" y2="50" stroke="#475569" stroke-width="2"/><text x="246" y="43" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#16a34a">can</text><rect x="273" y="32" width="70" height="36" rx="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="308" y="54" text-anchor="middle" font-size="11" font-weight="bold" fill="#14532d">Fly</text></svg>`,
          bullets: [
            "Nodes = concepts/words; Directed Edges = semantic relations (is-a, has-part, can).",
            "Synonymy: Same meaning (happy / joyful). Antonymy: Opposite (hot / cold).",
            "Hyponymy: Specific-to-general (dog is-a animal).",
            "Polysemy: One word with multiple related meanings (e.g., 'head' of a person / department)."
          ],
          formula: null,
          tip: "Always draw the simple 3-node Canary → Bird → Fly diagram in 4M answers!",
          video: { url: "https://www.youtube.com/watch?v=jfr40y3rN8Y", label: "Unit / Exam-Special Lecture: Semantic Networks", match: "unit" }
        },
        {
          id: "nlp_u1_t5",
          title: "Word Order Typologies (SVO, SOV, VSO)",
          badges: ["fav"],
          marks: "4M",
          analogy: "Different languages arrange Subject, Verb, and Object like different seating plans at a dinner table.",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100"><rect x="12" y="15" width="336" height="24" rx="6" fill="#eff6ff" stroke="#93c5fd"/><text x="24" y="31" font-size="11" font-weight="bold" fill="#1e40af">SVO (English):</text><text x="120" y="31" font-size="11" fill="#334155">She (S)  eats (V)  apples (O)</text><rect x="12" y="44" width="336" height="24" rx="6" fill="#f5f3ff" stroke="#c4b5fd"/><text x="24" y="60" font-size="11" font-weight="bold" fill="#5b21b6">SOV (Hindi):</text><text x="120" y="60" font-size="11" fill="#334155">Rahul (S)  aam (O)  khata hai (V)</text><rect x="12" y="73" width="336" height="24" rx="6" fill="#ecfdf5" stroke="#6ee7b7"/><text x="24" y="89" font-size="11" font-weight="bold" fill="#065f46">VSO (Arabic):</text><text x="120" y="89" font-size="11" fill="#334155">Verb (V)  Subject (S)  Object (O)</text></svg>`,
          bullets: [
            "SVO (Subject-Verb-Object): English, French, Mandarin.",
            "SOV (Subject-Object-Verb): Hindi, Marathi, Japanese.",
            "VSO (Verb-Subject-Object): Classical Arabic, Irish.",
            "Helps machine translation systems reorder words accurately."
          ],
          formula: null,
          tip: "Give 1 clear example sentence for SVO and SOV.",
          video: { url: "https://www.youtube.com/watch?v=jfr40y3rN8Y", label: "Unit / Exam-Special Lecture: Typology", match: "unit" }
        }
      ]
    },
    {
      id: "U2",
      num: 2,
      title: "Text Normalization & Preprocessing",
      marks: 16,
      topics: [
        {
          id: "nlp_u2_t1",
          title: "Tokenization & Subword (BPE)",
          badges: ["imp", "fav"],
          marks: "2M / 4M",
          analogy: "Tokenization is like chopping a long sentence into bite-sized LEGO bricks. If a word is too rare, BPE splits it into smaller known bricks!",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100"><rect x="10" y="14" width="340" height="26" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/><text x="180" y="31" text-anchor="middle" font-size="11" fill="#334155">Raw: "unhappiness"</text><path d="M180 40 L180 56" stroke="#3b82f6" stroke-width="2"/><rect x="45" y="58" width="60" height="28" rx="6" fill="#dbeafe" stroke="#3b82f6"/><text x="75" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">un</text><rect x="120" y="58" width="100" height="28" rx="6" fill="#dbeafe" stroke="#3b82f6"/><text x="170" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">happi</text><rect x="235" y="58" width="80" height="28" rx="6" fill="#dbeafe" stroke="#3b82f6"/><text x="275" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">ness</text></svg>`,
          bullets: [
            "Tokenization: Splitting raw text into words, punctuation, or sentences.",
            "Subword Tokenization (BPE): Splits rare/unknown words into frequent subwords.",
            "BPE Steps: Start with characters → count adjacent pairs → merge most frequent pair → repeat.",
            "Solves the Out-Of-Vocabulary (OOV) problem in models like GPT."
          ],
          formula: null,
          tip: "In BPE 4M answers, show a small merge trace like 'e' + 's' → 'es'.",
          video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture: Tokenization & BPE", match: "unit" }
        },
        {
          id: "nlp_u2_t2",
          title: "Stemming vs. Lemmatization (100% Repeat!)",
          badges: ["imp", "repeat", "fav"],
          marks: "4M",
          analogy: "Stemming is like using scissors to chop off word endings fast (sometimes making fake words like 'car' from 'caring'). Lemmatization is like checking a dictionary to get the real root word ('care').",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100"><rect x="12" y="14" width="160" height="74" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/><text x="92" y="34" text-anchor="middle" font-size="11" font-weight="bold" fill="#991b1b">Stemming (Fast Chop)</text><text x="92" y="54" text-anchor="middle" font-size="11" fill="#334155">"caring" → "car" ❌</text><text x="92" y="72" text-anchor="middle" font-size="10" fill="#64748b">Rule-based suffix strip</text><rect x="188" y="14" width="160" height="74" rx="10" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/><text x="268" y="34" text-anchor="middle" font-size="11" font-weight="bold" fill="#14532d">Lemmatization (Smart)</text><text x="268" y="54" text-anchor="middle" font-size="11" fill="#334155">"caring" → "care" ✅</text><text x="268" y="72" text-anchor="middle" font-size="10" fill="#64748b">Uses dictionary + POS</text></svg>`,
          bullets: [
            "Appeared verbatim in BOTH Winter 2025 Q.2(b) and Summer 2026 Q.2(b)!",
            "Stemming: Fast heuristic suffix stripping; may produce non-dictionary stems.",
            "Lemmatization: Uses vocabulary + morphological analysis; always returns valid dictionary words.",
            "Porter Stemmer: 5 sequential steps; 'running' → 'run', 'happily' → 'happi', 'cats' → 'cat'."
          ],
          formula: null,
          tip: "Draw a 4-row comparison table (Technique, Output, Speed, Example) for guaranteed 4/4 marks!",
          video: { url: "https://www.youtube.com/watch?v=ZUhSFY1so_M", label: "Unit / Exam-Special Lecture: Stemming vs Lemmatization", match: "unit" }
        },
        {
          id: "nlp_u2_t3",
          title: "Regular Expressions (Regex) & Preprocessing Pipeline",
          badges: ["imp", "fav"],
          marks: "2M / 6M",
          analogy: "Regex is like a super-smart Ctrl+F search filter that can spot any 10-digit phone number or strip messy HTML tags in one line.",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95"><rect x="8" y="25" width="60" height="40" rx="7" fill="#dbeafe" stroke="#3b82f6"/><text x="38" y="49" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e3a8a">1.Tokenize</text><line x1="68" y1="45" x2="78" y2="45" stroke="#64748b" stroke-width="1.5"/><rect x="78" y="25" width="62" height="40" rx="7" fill="#e0e7ff" stroke="#4f46e5"/><text x="109" y="49" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#312e81">2.Clean</text><line x1="140" y1="45" x2="150" y2="45" stroke="#64748b" stroke-width="1.5"/><rect x="150" y="25" width="64" height="40" rx="7" fill="#ede9fe" stroke="#7c3aed"/><text x="182" y="49" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#4c1d95">3.Lowercase</text><line x1="214" y1="45" x2="224" y2="45" stroke="#64748b" stroke-width="1.5"/><rect x="224" y="25" width="62" height="40" rx="7" fill="#fef3c7" stroke="#d97706"/><text x="255" y="49" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#92400e">4.Stopword</text><line x1="286" y1="45" x2="296" y2="45" stroke="#64748b" stroke-width="1.5"/><rect x="296" y="25" width="56" height="40" rx="7" fill="#dcfce7" stroke="#16a34a"/><text x="324" y="49" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#14532d">5.Stem</text></svg>`,
          bullets: [
            "Regex: A search pattern for matching/cleaning text (HTML tags, URLs, emails, phone numbers).",
            "10-digit Indian phone regex: r'^\\d{10}$' or r'^(\\+91[\\-\\s]?)?[5-8]\\d{9}$'.",
            "5-Stage Pipeline: Tokenize → Strip Noise (Regex) → Lowercase/Expand → Stopwords → Stem/Lemma."
          ],
          formula: "r'^\\d{10}$'  (Matches exact 10-digit number)",
          tip: "Memorize the 5 pipeline stages in order for 6M questions.",
          video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture: Regex & Cleaning", match: "unit" }
        },
        {
          id: "nlp_u2_t4",
          title: "N-Grams (Unigram, Bigram, Trigram)",
          badges: ["imp", "fav"],
          marks: "4M / 6M",
          analogy: "Reading 1 word at a time (Unigram) can miss 'not happy'. Reading 2 words together (Bigram) catches 'not happy' as one negative clue!",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95"><rect x="10" y="12" width="340" height="22" rx="5" fill="#f1f5f9"/><text x="180" y="27" text-anchor="middle" font-size="10.5" fill="#334155">"The wheels on the bus go round" (N = 7 words)</text><rect x="10" y="42" width="106" height="40" rx="7" fill="#dbeafe" stroke="#3b82f6"/><text x="63" y="59" text-anchor="middle" font-size="10" font-weight="bold" fill="#1e3a8a">Unigram (n=1)</text><text x="63" y="73" text-anchor="middle" font-size="9.5" fill="#1e40af">7 tokens</text><rect x="127" y="42" width="106" height="40" rx="7" fill="#ede9fe" stroke="#7c3aed"/><text x="180" y="59" text-anchor="middle" font-size="10" font-weight="bold" fill="#4c1d95">Bigram (n=2)</text><text x="180" y="73" text-anchor="middle" font-size="9.5" fill="#5b21b6">6 pairs</text><rect x="244" y="42" width="106" height="40" rx="7" fill="#dcfce7" stroke="#16a34a"/><text x="297" y="59" text-anchor="middle" font-size="10" font-weight="bold" fill="#14532d">Trigram (n=3)</text><text x="297" y="73" text-anchor="middle" font-size="9.5" fill="#166534">5 triplets</text></svg>`,
          bullets: [
            "An N-gram is a contiguous sequence of N words from a text.",
            "Count formula for a sentence of L words: L - n + 1.",
            "Unigram (n=1): single words. Bigram (n=2): 2-word pairs. Trigram (n=3): 3-word triplets.",
            "Preserves local word order and negation (e.g., 'not good')."
          ],
          formula: "Number of N-grams = L - n + 1",
          tip: "Show the exact list of Unigrams, Bigrams, and Trigrams for the given sentence.",
          video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture: N-Grams", match: "unit" }
        }
      ]
    },
    {
      id: "U3",
      num: 3,
      title: "Text Syntax & Structure",
      marks: 16,
      topics: [
        {
          id: "nlp_u3_t1",
          title: "POS Tagging & Approaches (Rule, HMM, Brill's)",
          badges: ["imp", "fav"],
          marks: "4M / 6M",
          analogy: "POS Tagging is like labeling every player on a cricket team by role: Batsman (Noun), Bowler (Verb), All-rounder (Adjective).",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95"><rect x="14" y="18" width="95" height="58" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="61" y="38" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1e3a8a">Rule-Based</text><text x="61" y="54" text-anchor="middle" font-size="9" fill="#334155">Hand-crafted</text><text x="61" y="66" text-anchor="middle" font-size="9" fill="#334155">dictionary rules</text><rect x="132" y="18" width="95" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed"/><text x="179" y="38" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#4c1d95">HMM (Stochastic)</text><text x="179" y="54" text-anchor="middle" font-size="9" fill="#334155">Probabilities +</text><text x="179" y="66" text-anchor="middle" font-size="9" fill="#334155">Viterbi algorithm</text><rect x="250" y="18" width="95" height="58" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="297" y="38" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#14532d">Brill's TBL</text><text x="297" y="54" text-anchor="middle" font-size="9" fill="#334155">Hybrid: learns</text><text x="297" y="66" text-anchor="middle" font-size="9" fill="#334155">error-fix rules</text></svg>`,
          bullets: [
            "POS Tagging assigns grammatical tags (NNP, VBD, JJ, IN) to every word.",
            "Rule-Based: Uses hand-written grammar & suffix rules.",
            "Stochastic (HMM): Picks tag sequence maximizing Transition × Emission probability via Viterbi.",
            "Brill's TBL: Hybrid approach that learns transformation rules to fix initial tag errors."
          ],
          formula: "HMM: argmax P(ti | ti-1) * P(wi | ti)",
          tip: "4 common POS challenges: Lexical ambiguity ('book'), OOV words, Garden-path sentences, Preposition vs Particle.",
          video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture: POS Tagging", match: "unit" }
        },
        {
          id: "nlp_u3_t2",
          title: "NER & BIO / IOB Tagging",
          badges: ["imp", "fav"],
          marks: "2M / 4M",
          analogy: "BIO tagging is like using a highlighter: B = Start highlighting a name, I = Keep highlighting the rest of the name, O = Don't highlight.",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95"><rect x="12" y="20" width="76" height="52" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="50" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#14532d">Jane</text><text x="50" y="60" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">B-PER</text><rect x="98" y="20" width="76" height="52" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="136" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">visited</text><text x="136" y="60" text-anchor="middle" font-size="10" fill="#64748b">O</text><rect x="184" y="20" width="76" height="52" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="222" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">United</text><text x="222" y="60" text-anchor="middle" font-size="10" font-weight="bold" fill="#1d4ed8">B-LOC</text><rect x="270" y="20" width="76" height="52" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="308" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">States</text><text x="308" y="60" text-anchor="middle" font-size="10" font-weight="bold" fill="#1d4ed8">I-LOC</text></svg>`,
          bullets: [
            "NER (Named Entity Recognition) finds and classifies names: PER, ORG, LOC, TIME, MONEY.",
            "B (Begin): First word of a named entity.",
            "I (Inside): Continuation word of a multi-word entity.",
            "O (Outside): Normal word, not an entity."
          ],
          formula: null,
          tip: "Always show a 4–5 word tagged example sentence in BIO questions.",
          video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture: NER & BIO", match: "unit" }
        },
        {
          id: "nlp_u3_t3",
          title: "Parsing (Top-Down, Bottom-Up) & Parse Trees",
          badges: ["fav"],
          marks: "2M / 4M / 6M",
          analogy: "Top-Down parsing starts from the roof (S) and builds down to the words. Bottom-Up starts from the bricks (words) and builds up to the roof (S).",
          svg: `<svg viewBox="0 0 360 105" width="100%" height="105"><circle cx="180" cy="20" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="180" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">S</text><line x1="170" y1="31" x2="115" y2="55" stroke="#64748b" stroke-width="1.5"/><line x1="190" y1="31" x2="245" y2="55" stroke="#64748b" stroke-width="1.5"/><rect x="85" y="55" width="60" height="24" rx="6" fill="#ede9fe" stroke="#7c3aed"/><text x="115" y="71" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#4c1d95">NP</text><rect x="215" y="55" width="60" height="24" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="245" y="71" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#14532d">VP</text><text x="115" y="96" text-anchor="middle" font-size="10" fill="#475569">Root → Non-terminals → Leaves</text></svg>`,
          bullets: [
            "Top-Down Parsing: Starts at root S and expands CFG rules downward to match words.",
            "Bottom-Up Parsing: Starts at input words and reduces them upward to root S.",
            "Parse Tree components: Root (S), Non-Terminals (NP, VP, PP), Terminal leaves (words).",
            "PP-Attachment Ambiguity: 'saw the man with a telescope' has 2 valid trees (VP vs NP attach)."
          ],
          formula: "S -> NP VP",
          tip: "In PP-Attachment 4M questions, draw BOTH trees side by side!",
          video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture: Parsing & Trees", match: "unit" }
        },
        {
          id: "nlp_u3_t4",
          title: "Chunking (Shallow Parsing) & NLTK Code",
          badges: ["imp"],
          marks: "4M / 6M",
          analogy: "Chunking is like putting brackets around groups of words that belong together: [The smart student] [solved] [the problem].",
          svg: `<svg viewBox="0 0 360 85" width="100%" height="85"><rect x="14" y="20" width="150" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><text x="89" y="38" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1e3a8a">NP: {&lt;DT&gt;?&lt;JJ&gt;*&lt;NN.*&gt;+}</text><text x="89" y="54" text-anchor="middle" font-size="9.5" fill="#334155">"The smart student"</text><rect x="186" y="20" width="160" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><text x="266" y="38" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#14532d">VP: {&lt;VB.*&gt;&lt;NP|PP&gt;*}</text><text x="266" y="54" text-anchor="middle" font-size="9.5" fill="#334155">"solved the problem"</text></svg>`,
          bullets: [
            "Chunking (shallow parsing) groups POS-tagged words into non-overlapping phrases (NP, VP, PP).",
            "Much faster than full deep parsing.",
            "NLTK uses RegexpParser(grammar) with regex rules over POS tags.",
            "Summer 2026 Q.6(b) asked the full 10-line NLTK Chunking Python program."
          ],
          formula: "NP: {<DT>?<JJ>*<NN.*>+}",
          tip: "Practice the 10-line NLTK RegexpParser script from Summer 2026 Q.6(b).",
          video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture: Chunking", match: "unit" }
        }
      ]
    },
    {
      id: "U4",
      num: 4,
      title: "Text Feature Extraction",
      marks: 14,
      topics: [
        {
          id: "nlp_u4_t1",
          title: "One-Hot Encoding, BoW & TF-IDF",
          badges: ["imp", "fav"],
          marks: "2M / 4M",
          analogy: "TF-IDF is like a teacher grading an essay: common words like 'the' get almost 0 points, while rare topic words like 'transformer' get high points!",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95"><rect x="12" y="18" width="102" height="58" rx="8" fill="#f1f5f9" stroke="#64748b"/><text x="63" y="38" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">One-Hot</text><text x="63" y="54" text-anchor="middle" font-size="9" fill="#475569">[0, 0, 1, 0...]</text><text x="63" y="67" text-anchor="middle" font-size="8.5" fill="#64748b">Sparse, no order</text><rect x="129" y="18" width="102" height="58" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="180" y="38" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#1e3a8a">Bag of Words</text><text x="180" y="54" text-anchor="middle" font-size="9" fill="#1e40af">Word counts</text><text x="180" y="67" text-anchor="middle" font-size="8.5" fill="#475569">Ignores meaning</text><rect x="246" y="18" width="102" height="58" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="297" y="38" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#14532d">TF-IDF</text><text x="297" y="54" text-anchor="middle" font-size="9" fill="#166534">TF × log(N/df)</text><text x="297" y="67" text-anchor="middle" font-size="8.5" fill="#475569">Weights rare words</text></svg>`,
          bullets: [
            "One-Hot Encoding: Binary vector of length |V| with a single 1; very sparse.",
            "TF-IDF: Weights words high if frequent in one doc (TF) but rare across all docs (IDF).",
            "3 Disadvantages of TF-IDF: Loses word order, zero semantic meaning, high sparsity."
          ],
          formula: "TF-IDF = TF(t,d) × log(N / df(t))",
          tip: "Always write both TF and IDF formulas before solving a TF-IDF example.",
          video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture: TF-IDF & BoW", match: "unit" }
        },
        {
          id: "nlp_u4_t2",
          title: "Cosine Similarity & VSM (Guaranteed Numerical!)",
          badges: ["imp", "repeat", "fav"],
          marks: "2M / 6M",
          analogy: "Cosine Similarity measures the angle between two arrows. Even if one essay is 10 pages and another is 1 page, if they point in the same direction (small angle), they are about the same topic!",
          svg: `<svg viewBox="0 0 360 100" width="100%" height="100"><line x1="60" y1="82" x2="260" y2="82" stroke="#94a3b8" stroke-width="1.5"/><line x1="60" y1="82" x2="60" y2="15" stroke="#94a3b8" stroke-width="1.5"/><line x1="60" y1="82" x2="220" y2="30" stroke="#2563eb" stroke-width="2.5"/><text x="226" y="32" font-size="11" font-weight="bold" fill="#1e3a8a">Doc A</text><line x1="60" y1="82" x2="235" y2="62" stroke="#16a34a" stroke-width="2.5"/><text x="242" y="65" font-size="11" font-weight="bold" fill="#14532d">Doc B</text><path d="M125 61 A 65 65 0 0 1 130 74" fill="none" stroke="#d97706" stroke-width="2"/><text x="142" y="69" font-size="11" font-weight="bold" fill="#b45309">θ</text></svg>`,
          bullets: [
            "Vector Space Model (VSM): Represents documents as vectors in multi-dimensional space.",
            "Cosine Similarity = (A · B) / (||A|| × ||B||), ranges from 0 (unrelated) to 1 (identical).",
            "Winter 2025 Q.5(c) numerical: A=[3,0,2,5,1], B=[1,2,0,3,4] → 22 / (√39 × √30) = 0.6432."
          ],
          formula: "cos(θ) = (Σ Ai·Bi) / (√ΣAi² × √ΣBi²)",
          tip: "Show all 4 steps: Dot Product → ||A|| → ||B|| → Final Ratio & Interpretation.",
          video: { url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ", label: "Unit / Exam-Special Lecture: Cosine Similarity", match: "unit" }
        },
        {
          id: "nlp_u4_t3",
          title: "Word2Vec vs. Contextual Embeddings (BERT)",
          badges: ["imp", "fav"],
          marks: "4M / 6M",
          analogy: "Word2Vec gives 'bank' ONE fixed meaning forever. BERT reads the whole sentence first, so 'river bank' and 'money bank' get two different meanings!",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95"><rect x="12" y="16" width="158" height="64" rx="8" fill="#fef3c7" stroke="#d97706"/><text x="91" y="36" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">Word2Vec (Static)</text><text x="91" y="53" text-anchor="middle" font-size="9.5" fill="#334155">1 fixed vector per word</text><text x="91" y="68" text-anchor="middle" font-size="9" fill="#64748b">Fails on Polysemy</text><rect x="190" y="16" width="158" height="64" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="269" y="36" text-anchor="middle" font-size="11" font-weight="bold" fill="#14532d">BERT (Contextual)</text><text x="269" y="53" text-anchor="middle" font-size="9.5" fill="#334155">Dynamic vector by context</text><text x="269" y="68" text-anchor="middle" font-size="9" fill="#64748b">Solves Polysemy ✅</text></svg>`,
          bullets: [
            "Word2Vec (CBOW / Skip-Gram): Dense 100–300D vectors; captures analogies (king - man + woman ≈ queen).",
            "Polysemy Problem: Static embeddings assign one vector regardless of context.",
            "BERT Solution: Bidirectional self-attention creates context-aware vectors for each word."
          ],
          formula: "v(king) - v(man) + v(woman) ≈ v(queen)",
          tip: "Use the 'river bank' vs 'money bank' example to explain how BERT solves polysemy.",
          video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture: Word2Vec & BERT", match: "unit" }
        }
      ]
    },
    {
      id: "U5",
      num: 5,
      title: "NLP Application & Transformers",
      marks: 12,
      topics: [
        {
          id: "nlp_u5_t1",
          title: "Transformer Architecture & Self-Attention",
          badges: ["imp", "repeat", "fav"],
          marks: "2M / 4M / 6M",
          analogy: "Older models read words one-by-one like reading through a keyhole. Transformers look at the WHOLE sentence at once using Self-Attention!",
          svg: `<svg viewBox="0 0 360 105" width="100%" height="105"><rect x="20" y="14" width="135" height="76" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="87" y="34" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">Encoder (N=6)</text><text x="87" y="52" text-anchor="middle" font-size="9.5" fill="#1e40af">Multi-Head Attention</text><text x="87" y="67" text-anchor="middle" font-size="9.5" fill="#1e40af">+ Feed Forward</text><text x="87" y="81" text-anchor="middle" font-size="8.5" fill="#475569">+ Add &amp; Norm</text><path d="M155 52 L200 52" stroke="#475569" stroke-width="2"/><rect x="205" y="14" width="135" height="76" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="272" y="34" text-anchor="middle" font-size="11" font-weight="bold" fill="#14532d">Decoder (N=6)</text><text x="272" y="52" text-anchor="middle" font-size="9.5" fill="#166534">Masked Attention</text><text x="272" y="67" text-anchor="middle" font-size="9.5" fill="#166534">+ Cross-Attention</text><text x="272" y="81" text-anchor="middle" font-size="8.5" fill="#475569">+ FFN &amp; Softmax</text></svg>`,
          bullets: [
            "Positional Encoding: Adds word-order info since there is no recurrence (RNN).",
            "Encoder: Multi-Head Self-Attention + Feed-Forward Network + Add & Norm.",
            "Decoder: Masked Attention + Encoder-Decoder Cross-Attention + FFN.",
            "2 Challenges: O(N²) quadratic memory/time complexity + huge GPU/data cost."
          ],
          formula: "Attention(Q,K,V) = softmax((Q·Kᵀ) / √dk) · V",
          tip: "Always draw the Encoder-Decoder block diagram and write the Attention(Q,K,V) formula!",
          video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture: Transformers", match: "unit" }
        },
        {
          id: "nlp_u5_t2",
          title: "Transfer Learning & Hugging Face",
          badges: ["imp", "fav"],
          marks: "4M / 6M",
          analogy: "Transfer Learning is like learning to ride a bicycle first, then easily learning to ride a motorbike instead of starting from zero!",
          svg: `<svg viewBox="0 0 360 90" width="100%" height="90"><rect x="16" y="20" width="145" height="50" rx="9" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><text x="88" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#4c1d95">1. Pre-training</text><text x="88" y="58" text-anchor="middle" font-size="9.5" fill="#5b21b6">Huge unlabeled text</text><path d="M161 45 L195 45" stroke="#475569" stroke-width="2"/><rect x="199" y="20" width="145" height="50" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><text x="271" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#14532d">2. Fine-tuning</text><text x="271" y="58" text-anchor="middle" font-size="9.5" fill="#166534">Small task dataset</text></svg>`,
          bullets: [
            "Pre-train a base model (BERT/GPT) on massive text, then fine-tune on your small dataset.",
            "Benefits: Needs less labeled data, faster training, higher accuracy.",
            "Hugging Face Datasets: Uses Apache Arrow memory mapping (load_dataset('imdb')).",
            "Sentiment Classification in Python: TfidfVectorizer + MultinomialNB (S-26 Q.6c)."
          ],
          formula: "from datasets import load_dataset; ds = load_dataset('imdb')",
          tip: "For 6M Sentiment Classification, know TfidfVectorizer + MultinomialNB.",
          video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture: Transfer Learning", match: "unit" }
        }
      ]
    }
  ],
  imps: [
    {
      id: "nlp_imp_1", unit: "U2", marks: 4, tags: ["Super 25", "100% Repeat"],
      question: "Differentiate between Stemming and Lemmatization.",
      answer: [
        "Technique: Stemming uses fast heuristic suffix-stripping; Lemmatization uses dictionary + morphological analysis.",
        "Output: Stemming can produce invalid words ('caring' → 'car'); Lemmatization always returns valid dictionary words ('caring' → 'care').",
        "Speed: Stemming is fast and lightweight; Lemmatization is slower due to POS & vocabulary lookup."
      ],
      diagramTip: "Draw a 4-row comparison table (Technique, Output, Speed, Example).",
      topicId: "nlp_u2_t2",
      video: { url: "https://www.youtube.com/watch?v=ZUhSFY1so_M", label: "Unit / Exam-Special Lecture", match: "unit" }
    },
    {
      id: "nlp_imp_2", unit: "U4", marks: 6, tags: ["Super 25", "100% Repeat"],
      question: "Calculate Cosine Similarity for Document A = [3, 0, 2, 5, 1] and Document B = [1, 2, 0, 3, 4] and interpret the result.",
      answer: [
        "Dot Product (A · B) = (3×1) + (0×2) + (2×0) + (5×3) + (1×4) = 22.",
        "||A|| = √(3² + 0² + 2² + 5² + 1²) = √39 ≈ 6.245.",
        "||B|| = √(1² + 2² + 0² + 3² + 4²) = √30 ≈ 5.477.",
        "cos(θ) = 22 / (6.245 × 5.477) = 0.6432 (64.32% similarity — strong-to-moderate topical alignment)."
      ],
      formula: "cos(θ) = (A · B) / (||A|| × ||B||)",
      topicId: "nlp_u4_t2",
      video: { url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ", label: "Unit / Exam-Special Lecture", match: "unit" }
    },
    {
      id: "nlp_imp_3", unit: "U5", marks: 6, tags: ["Super 25", "100% Repeat"],
      question: "Explain Transformer Architecture with Encoder-Decoder diagram and working.",
      answer: [
        "Non-recurrent architecture using Self-Attention and Positional Encoding.",
        "Encoder (N=6): Multi-Head Self-Attention + Feed-Forward Network with Add & Norm.",
        "Decoder (N=6): Masked Self-Attention + Encoder-Decoder Cross-Attention + FFN.",
        "Scaled Dot-Product Attention: softmax((Q·Kᵀ)/√dk) · V."
      ],
      formula: "Attention(Q,K,V) = softmax((Q·Kᵀ) / √dk) · V",
      diagramTip: "Draw Encoder (left) feeding Cross-Attention of Decoder (right).",
      topicId: "nlp_u5_t1",
      video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" }
    },
    {
      id: "nlp_imp_4", unit: "U2", marks: 4, tags: ["Super 25", "100% Repeat"],
      question: "Explain Byte-Pair Encoding (BPE) tokenization with a trace.",
      answer: [
        "Iterative subword tokenization algorithm.",
        "1. Start with character vocabulary + </w>.",
        "2. Count adjacent character pair frequencies across the corpus.",
        "3. Merge the most frequent pair (e.g., 'e' + 's' → 'es') and repeat until target vocab size."
      ],
      topicId: "nlp_u2_t1",
      video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" }
    },
    {
      id: "nlp_imp_5", unit: "U3", marks: 4, tags: ["Super 25"],
      question: "Define BIO / IOB Tagging format in NER with an example.",
      answer: [
        "B (Begin): Start of a named entity.",
        "I (Inside): Continuation of a multi-word named entity.",
        "O (Outside): Not part of any named entity.",
        "Example ('Jane visited Google in London'): Jane/B-PER, visited/O, Google/B-ORG, in/O, London/B-LOC."
      ],
      topicId: "nlp_u3_t2",
      video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" }
    },
    {
      id: "nlp_imp_6", unit: "U1", marks: 2, tags: ["Super 25"],
      question: "Define Ambiguity in NLP and state its 4 types.",
      answer: [
        "Ambiguity means a word, phrase, or sentence can have 2 or more distinct meanings.",
        "4 Types: Lexical (word), Syntactic (grammar tree), Semantic (sentence meaning), Pragmatic (context)."
      ],
      topicId: "nlp_u1_t2",
      video: { url: "https://www.youtube.com/watch?v=-XZOI4oYXv8", label: "Unit / Exam-Special Lecture", match: "unit" }
    },
    {
      id: "nlp_imp_7", unit: "U4", marks: 4, tags: ["Super 25"],
      question: "Explain how Contextual Embeddings (BERT) solve Polysemy.",
      answer: [
        "Static embeddings (Word2Vec) give one fixed vector per word ('bank').",
        "BERT uses bidirectional self-attention to generate dynamic vectors based on surrounding words.",
        "Thus 'river bank' and 'money bank' get different numerical vectors."
      ],
      topicId: "nlp_u4_t3",
      video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" }
    },
    {
      id: "nlp_imp_8", unit: "U5", marks: 4, tags: ["Super 25", "100% Repeat"],
      question: "Explain Transfer Learning in NLP and mention its benefits.",
      answer: [
        "Pre-train a language model (BERT/GPT) on huge unlabeled text, then fine-tune on a smaller labeled task.",
        "Benefits: Less labeled data needed, faster convergence, higher accuracy."
      ],
      topicId: "nlp_u5_t2",
      video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" }
    }
  ],
  papers: [
    {
      id: "nlp_s26",
      type: "pyq",
      title: "MSBTE Summer 2026 (25226)",
      subtitle: "Actual PYQ • 70 Marks • 26 Sub-Questions",
      questions: [
        { id: "s26_1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U1", topicId: "nlp_u1_t2", prompt: "Define ambiguity in Natural Language Processing.", answer: ["Property where a word, phrase, or sentence has multiple distinct interpretations.", "4 Types: Lexical, Syntactic, Semantic, Pragmatic."], video: { url: "https://www.youtube.com/watch?v=-XZOI4oYXv8", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_1b", qGroup: "Q.1", label: "Q.1 (b)", marks: 2, unit: "U2", topicId: "nlp_u2_t1", prompt: "Define Tokenization & Subword Tokenization.", answer: ["Tokenization: Splitting raw text into discrete tokens (words, punctuation).", "Subword Tokenization: Splitting rare/OOV words into frequent subword units (e.g., BPE)."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_1c", qGroup: "Q.1", label: "Q.1 (c)", marks: 2, unit: "U3", topicId: "nlp_u3_t3", prompt: "Differentiate Top-Down vs. Bottom-Up Parsing.", answer: ["Top-Down: Starts from root S and applies rules downward to match words.", "Bottom-Up: Starts from input words and applies shift-reduce rules upward to root S."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_1d", qGroup: "Q.1", label: "Q.1 (d)", marks: 2, unit: "U4", topicId: "nlp_u4_t1", prompt: "State 3 disadvantages of TF-IDF.", answer: ["1. Loses word order & context.", "2. Zero semantic understanding (no synonyms).", "3. High sparsity (huge zero-filled vectors)."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_1e", qGroup: "Q.1", label: "Q.1 (e)", marks: 2, unit: "U2", topicId: "nlp_u2_t3", prompt: "List practical uses of Regular Expressions in NLP.", answer: ["1. Text cleaning (removing HTML tags, URLs, special symbols).", "2. Pattern matching & extraction (emails, phone numbers, dates)."], video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_1f", qGroup: "Q.1", label: "Q.1 (f)", marks: 2, unit: "U4", topicId: "nlp_u4_t2", prompt: "Define Cosine Similarity with mathematical formula.", answer: ["Measures the cosine of angle θ between two non-zero vectors.", "Formula: cos(θ) = (A · B) / (||A|| ||B||)."], formula: "cos(θ) = (Σ Ai·Bi) / (√ΣAi² × √ΣBi²)", video: { url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_1g", qGroup: "Q.1", label: "Q.1 (g)", marks: 2, unit: "U1", topicId: "nlp_u1_t1", prompt: "Enlist 4 real-world applications of NLP.", answer: ["1. Machine Translation (Google Translate).", "2. Sentiment Analysis.", "3. Information Extraction & NER.", "4. Chatbots & Virtual Assistants."], video: { url: "https://www.youtube.com/watch?v=-XZOI4oYXv8", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U1", topicId: "nlp_u1_t3", prompt: "Describe Text Corpora, significance, and types (Monolingual, Multilingual, Parallel).", answer: ["Large structured text collections used to train & benchmark NLP models.", "Monolingual: 1 language (English Wiki).", "Multilingual: Multiple languages, not aligned.", "Parallel: Sentence-paired translations (for MT)."], video: { url: "https://www.youtube.com/watch?v=w4a0SrymMvQ", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_2b", qGroup: "Q.2", label: "Q.2 (b)", marks: 4, unit: "U2", topicId: "nlp_u2_t2", prompt: "Differentiate Stemming vs. Lemmatization.", answer: ["Technique: Heuristic suffix stripping vs. dictionary + morphological analysis.", "Output: May yield non-words ('car') vs. valid dictionary lemma ('care').", "Speed: Fast & light vs. slower lookup."], video: { url: "https://www.youtube.com/watch?v=ZUhSFY1so_M", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_2c", qGroup: "Q.2", label: "Q.2 (c)", marks: 4, unit: "U3", topicId: "nlp_u3_t3", prompt: "Components and derivation of a Parse Tree (S, NP, VP).", answer: ["Root Node: S (Sentence).", "Non-Terminals: NP, VP, PP.", "Terminal Leaves: Actual words.", "Derivation: Uses CFG rules like S -> NP VP."], diagramTip: "Draw S -> NP VP tree.", video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_2d", qGroup: "Q.2", label: "Q.2 (d)", marks: 4, unit: "U5", topicId: "nlp_u5_t2", prompt: "Explain Transfer Learning in NLP and its advantages.", answer: ["Pre-train on huge unlabeled text (BERT/GPT), then fine-tune on small task data.", "Advantages: Less labeled data needed, faster convergence, higher accuracy."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_3a", qGroup: "Q.3", label: "Q.3 (a)", marks: 4, unit: "U2", topicId: "nlp_u2_t1", prompt: "Explain Byte-Pair Encoding (BPE) tokenization with trace.", answer: ["1. Initialize character vocab + </w>.", "2. Count adjacent pair frequencies.", "3. Merge highest-frequency pair (e.g., 'e'+'s' -> 'es').", "4. Repeat until target vocab size."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_3b", qGroup: "Q.3", label: "Q.3 (b)", marks: 4, unit: "U4", topicId: "nlp_u4_t3", prompt: "Explain how Contextual Embeddings (BERT) solve Polysemy.", answer: ["Static embeddings (Word2Vec) give 1 fixed vector per word.", "BERT uses bidirectional self-attention to create context-dependent vectors ('river bank' vs 'money bank')."], video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_3c", qGroup: "Q.3", label: "Q.3 (c)", marks: 4, unit: "U5", topicId: "nlp_u5_t1", prompt: "Transformer architecture with Encoder-Decoder diagram.", answer: ["Positional Encoding injects word order.", "Encoder: Multi-Head Self-Attention + FFN + Add & Norm.", "Decoder: Masked Attention + Cross-Attention + FFN."], diagramTip: "Draw Encoder & Decoder blocks.", video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_3d", qGroup: "Q.3", label: "Q.3 (d)", marks: 4, unit: "U2", topicId: "nlp_u2_t4", prompt: "Explain N-grams with Unigram, Bigram, Trigram extraction for 'The wheels on the bus go round'.", answer: ["Unigrams (7): ['The', 'wheels', 'on', 'the', 'bus', 'go', 'round'].", "Bigrams (6): [('The','wheels'), ('wheels','on'), ...].", "Trigrams (5): [('The','wheels','on'), ...]."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_4a", qGroup: "Q.4", label: "Q.4 (a)", marks: 4, unit: "U1", topicId: "nlp_u1_t4", prompt: "Concept of Semantic Network in NLP with diagram.", answer: ["Directed graph: Nodes = concepts, Edges = semantic relations (is-a, has-part, can).", "Example: [Canary] --is-a--> [Bird] --can--> [Fly]."], diagramTip: "Draw Canary -> Bird -> Fly.", video: { url: "https://www.youtube.com/watch?v=jfr40y3rN8Y", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_4b", qGroup: "Q.4", label: "Q.4 (b)", marks: 4, unit: "U2", topicId: "nlp_u2_t3", prompt: "Rule-based tokenization in spaCy with Python code.", answer: ["Uses spacy.matcher.Matcher with token attribute patterns."], code: "import spacy\nfrom spacy.matcher import Matcher\nnlp = spacy.load('en_core_web_sm')\nmatcher = Matcher(nlp.vocab)\nmatcher.add('NLP', [[{'LOWER':'natural'},{'LOWER':'language'}]])\ndoc = nlp('Natural language processing')\nfor mid, s, e in matcher(doc): print(doc[s:e].text)", video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_4c", qGroup: "Q.4", label: "Q.4 (c)", marks: 4, unit: "U3", topicId: "nlp_u3_t3", prompt: "PP-Attachment Ambiguity syntax trees for 'The girl saw...'", answer: ["Tree 1 (Verb Attach): PP attaches to VP (used telescope to see).", "Tree 2 (Noun Attach): PP attaches to NP (man had telescope)."], diagramTip: "Draw both parse trees side by side.", video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_4d", qGroup: "Q.4", label: "Q.4 (d)", marks: 4, unit: "U4", topicId: "nlp_u4_t1", prompt: "Explain TF-IDF with step-by-step mathematical calculation.", answer: ["TF = term count / total words in doc.", "IDF = log(N / docs containing term).", "TF-IDF = TF × IDF."], formula: "TF-IDF = TF(t,d) × log(N / df(t))", video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_4e", qGroup: "Q.4", label: "Q.4 (e)", marks: 4, unit: "U5", topicId: "nlp_u5_t2", prompt: "Explain Hugging Face Datasets library & programmatic usage.", answer: ["Uses Apache Arrow memory mapping for fast streaming without RAM overflow.", "Usage: from datasets import load_dataset; ds = load_dataset('imdb')."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_5a", qGroup: "Q.5", label: "Q.5 (a)", marks: 6, unit: "U2", topicId: "nlp_u2_t3", prompt: "Raw Text Preprocessing Pipeline: 5 stages with code/regex.", answer: ["1. Sentence Segmentation & Tokenization.", "2. Noise Cleaning (re.sub for HTML/URLs).", "3. Lowercasing & Contraction Expansion.", "4. Stopword Removal.", "5. Stemming / Lemmatization."], video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_5b", qGroup: "Q.5", label: "Q.5 (b)", marks: 6, unit: "U3", topicId: "nlp_u3_t3", prompt: "Working of Parser & CFG Tree: 'She believes he knows...'", answer: ["CFG Rules: S -> NP VP, VP -> V S', S' -> NP VP.", "Shows clausal complement parsing where embedded sentence acts as object."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_5c", qGroup: "Q.5", label: "Q.5 (c)", marks: 6, unit: "U4", topicId: "nlp_u4_t3", prompt: "Contextual Embeddings (BERT) vs. Static & 4 Applications.", answer: ["Static (Word2Vec) = fixed lookup; Contextual (BERT) = dynamic per context.", "4 Applications: Question Answering, NER, Sentence Matching, Sentiment Analysis."], video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_6a", qGroup: "Q.6", label: "Q.6 (a)", marks: 6, unit: "U3", topicId: "nlp_u3_t1", prompt: "Explain Approaches to POS Tagging: Rule-Based, HMM, Brill's TBL.", answer: ["1. Rule-Based: Hand-crafted grammar & suffix rules.", "2. HMM: Maximizes transition × emission probability via Viterbi.", "3. Brill's TBL: Learns error-fixing transformation rules."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_6b", qGroup: "Q.6", label: "Q.6 (b)", marks: 6, unit: "U3", topicId: "nlp_u3_t4", prompt: "Python Program for Chunking using NLTK (Regex Grammar).", answer: ["Tokenize -> pos_tag -> RegexpParser(grammar) -> parse."], code: "import nltk\nfrom nltk import RegexpParser, pos_tag, word_tokenize\ntagged = pos_tag(word_tokenize('The smart student solved the problem'))\ngrammar = r'NP: {<DT>?<JJ>*<NN.*>+} \\n VP: {<VB.*><NP|PP>*}'\ntree = RegexpParser(grammar).parse(tagged)\nprint(tree)", video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "s26_6c", qGroup: "Q.6", label: "Q.6 (c)", marks: 6, unit: "U5", topicId: "nlp_u5_t2", prompt: "Implement sentiment classification application in Python.", answer: ["Pipeline: train_test_split -> TfidfVectorizer -> MultinomialNB -> accuracy_score."], code: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nvec = TfidfVectorizer(stop_words='english')\nX = vec.fit_transform(['Great product!', 'Terrible quality'])\nclf = MultinomialNB().fit(X, [1, 0])\nprint(clf.predict(vec.transform(['Awesome!'])))", video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "nlp_w25",
      type: "pyq",
      title: "MSBTE Winter 2025 (12526)",
      subtitle: "Actual PYQ • 70 Marks • 26 Sub-Questions",
      questions: [
        { id: "w25_1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U1", topicId: "nlp_u1_t1", prompt: "Define NLP (NLU + NLG).", answer: ["NLP enables computers to understand and generate human language.", "NLU: Understands intent/meaning; NLG: Generates fluent text."], video: { url: "https://www.youtube.com/watch?v=-XZOI4oYXv8", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_1b", qGroup: "Q.1", label: "Q.1 (b)", marks: 2, unit: "U2", topicId: "nlp_u2_t3", prompt: "Define Regular Expressions (Regex).", answer: ["Sequence of characters defining a formal search pattern for matching, cleaning, and extracting text."], video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_1c", qGroup: "Q.1", label: "Q.1 (c)", marks: 2, unit: "U2", topicId: "nlp_u2_t3", prompt: "Write a Regular Expression to match a 10-digit phone number.", answer: ["Standard: r'^\\d{10}$'", "Indian format: r'^(\\+91[\\-\\s]?)?[5-8]\\d{9}$'"], formula: "r'^\\d{10}$'", video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_1d", qGroup: "Q.1", label: "Q.1 (d)", marks: 2, unit: "U5", topicId: "nlp_u5_t1", prompt: "Mention any two challenges faced while using Transformers.", answer: ["1. Quadratic O(N²) attention memory/compute bottleneck.", "2. Massive training data and GPU/TPU cost."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_1e", qGroup: "Q.1", label: "Q.1 (e)", marks: 2, unit: "U4", topicId: "nlp_u4_t1", prompt: "Define One-Hot Encoding.", answer: ["Represents each word in vocab |V| as a binary vector with one 1 and all other 0s.", "Drawback: High sparsity, no semantics."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_1f", qGroup: "Q.1", label: "Q.1 (f)", marks: 2, unit: "U3", topicId: "nlp_u3_t2", prompt: "Define Named Entity Recognition (NER).", answer: ["Locates and classifies entities in text into PER, ORG, LOC, TIME, MONEY."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_1g", qGroup: "Q.1", label: "Q.1 (g)", marks: 2, unit: "U1", topicId: "nlp_u1_t4", prompt: "Explain the concept of Semantic Network in NLP.", answer: ["Directed graph of Nodes (concepts) and Edges (is-a, has-part relations) used in WordNet."], video: { url: "https://www.youtube.com/watch?v=jfr40y3rN8Y", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U1", topicId: "nlp_u1_t4", prompt: "Define Lexical Semantic Relations: Synonymy, Antonymy, Hyponymy, Polysemy.", answer: ["Synonymy: Same meaning.", "Antonymy: Opposite meaning.", "Hyponymy: is-a hierarchy.", "Polysemy: 1 word, multiple related meanings."], video: { url: "https://www.youtube.com/watch?v=jfr40y3rN8Y", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_2b", qGroup: "Q.2", label: "Q.2 (b)", marks: 4, unit: "U2", topicId: "nlp_u2_t2", prompt: "Differentiate Stemming vs. Lemmatization.", answer: ["Technique: Heuristic suffix strip vs. dictionary + POS analysis.", "Output: Non-word possible ('car') vs. valid lemma ('care').", "Speed: Fast vs. slower."], video: { url: "https://www.youtube.com/watch?v=ZUhSFY1so_M", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_2c", qGroup: "Q.2", label: "Q.2 (c)", marks: 4, unit: "U5", topicId: "nlp_u5_t2", prompt: "Hugging Face integration with custom dataset & Trainer API.", answer: ["Load dataset -> Tokenize with AutoTokenizer -> Configure TrainingArguments -> Run Trainer.train()."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_2d", qGroup: "Q.2", label: "Q.2 (d)", marks: 4, unit: "U3", topicId: "nlp_u3_t1", prompt: "POS tagging for 'Sachin Tendulkar played cricket for India'.", answer: ["Sachin/NNP, Tendulkar/NNP, played/VBD, cricket/NN, for/IN, India/NNP."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_3a", qGroup: "Q.3", label: "Q.3 (a)", marks: 4, unit: "U1", topicId: "nlp_u1_t1", prompt: "Explain 4 real-world applications of NLP with examples.", answer: ["Machine Translation, Sentiment Analysis, Chatbots, Information Extraction/NER."], video: { url: "https://www.youtube.com/watch?v=-XZOI4oYXv8", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_3b", qGroup: "Q.3", label: "Q.3 (b)", marks: 4, unit: "U3", topicId: "nlp_u3_t3", prompt: "Explain Dependency Parsing with an example.", answer: ["Represents grammatical relations as directed arcs between head and dependent words (nsubj, dobj)."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_3c", qGroup: "Q.3", label: "Q.3 (c)", marks: 4, unit: "U1", topicId: "nlp_u1_t3", prompt: "Explain Corpora Annotation and Utilities with examples.", answer: ["Annotation adds POS/NER tags to raw text.", "Utilities: Concordance (KWIC), Collocations, Frequency Distribution."], video: { url: "https://www.youtube.com/watch?v=w4a0SrymMvQ", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_3d", qGroup: "Q.3", label: "Q.3 (d)", marks: 4, unit: "U3", topicId: "nlp_u3_t2", prompt: "Define BIO / IOB Tagging format in NER with example.", answer: ["B=Begin, I=Inside, O=Outside.", "Albert/B-PER, is/O, going/O, to/O, United/B-LOC, States/I-LOC."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_4a", qGroup: "Q.4", label: "Q.4 (a)", marks: 4, unit: "U1", topicId: "nlp_u1_t5", prompt: "Explain Different Types of Word Order Typologies (SVO, SOV, VSO) with Examples.", answer: ["SVO: English ('She eats apples').", "SOV: Hindi/Marathi ('Rahul aam khata hai').", "VSO: Classical Arabic."], video: { url: "https://www.youtube.com/watch?v=jfr40y3rN8Y", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_4b", qGroup: "Q.4", label: "Q.4 (b)", marks: 4, unit: "U5", topicId: "nlp_u5_t2", prompt: "Explain Transfer Learning in NLP. Mention Its Benefits.", answer: ["Pre-train on huge unlabeled text, fine-tune on small task data.", "Benefits: Less data, faster training, better accuracy."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_4c", qGroup: "Q.4", label: "Q.4 (c)", marks: 4, unit: "U3", topicId: "nlp_u3_t4", prompt: "Explain the Process of Chunking with Examples.", answer: ["Shallow parsing grouping POS-tagged words into NP, VP, PP phrases."], video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_4d", qGroup: "Q.4", label: "Q.4 (d)", marks: 4, unit: "U4", topicId: "nlp_u4_t3", prompt: "Differentiate Between Bag-of-Words (BoW) and Word2Vec.", answer: ["BoW: High-dim sparse counts, no semantics.", "Word2Vec: Low-dim dense vectors (100-300D), captures semantic similarity."], video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_4e", qGroup: "Q.4", label: "Q.4 (e)", marks: 4, unit: "U2", topicId: "nlp_u2_t1", prompt: "Explain Byte Pair Encoding (BPE) in Tokenization.", answer: ["Iteratively merges most frequent adjacent character pairs; solves OOV words (used in GPT)."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_5a", qGroup: "Q.5", label: "Q.5 (a)", marks: 6, unit: "U5", topicId: "nlp_u5_t1", prompt: "Explain Transformer Architecture with Encoder-Decoder Diagram and Working.", answer: ["Positional Encoding + Encoder (6 layers: Multi-Head Attention + FFN) + Decoder (Masked + Cross-Attention + FFN)."], formula: "Attention(Q,K,V) = softmax((Q·Kᵀ)/√dk)·V", diagramTip: "Draw Encoder-Decoder architecture.", video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_5b", qGroup: "Q.5", label: "Q.5 (b)", marks: 6, unit: "U2", topicId: "nlp_u2_t2", prompt: "Define Stemming. Explain Porter Stemmer Algorithm. Stem: 'running', 'happily', 'cats', 'flying'.", answer: ["5 sequential suffix-stripping steps.", "running -> run, happily -> happi, cats -> cat, flying -> fly/fli."], video: { url: "https://www.youtube.com/watch?v=ZUhSFY1so_M", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_5c", qGroup: "Q.5", label: "Q.5 (c)", marks: 6, unit: "U4", topicId: "nlp_u4_t2", prompt: "Given Document A = [3,0,2,5,1], B = [1,2,0,3,4]: i) Calculate Cosine Similarity. ii) Interpret.", answer: ["A·B = 22; ||A|| = √39 ≈ 6.245; ||B|| = √30 ≈ 5.477.", "cos(θ) = 22 / 34.205 = 0.6432 (64.32% strong-to-moderate similarity)."], formula: "cos(θ) = 0.6432", video: { url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_6a", qGroup: "Q.6", label: "Q.6 (a)", marks: 6, unit: "U3", topicId: "nlp_u3_t1", prompt: "Describe POS Tagging. Discuss 4 Major Challenges with Examples.", answer: ["1. Lexical Ambiguity ('book' Noun vs Verb).", "2. OOV / unseen words.", "3. Syntactic Garden-Path sentences.", "4. Preposition vs Particle ('gave up')."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_6b", qGroup: "Q.6", label: "Q.6 (b)", marks: 6, unit: "U4", topicId: "nlp_u4_t2", prompt: "Explain Vector Space Model (VSM) with Respect to Words and Vectors.", answer: ["Maps words/docs into multi-dimensional geometric space.", "Weighted by Binary, TF, or TF-IDF; similarity via Cosine of angle θ."], video: { url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "w25_6c", qGroup: "Q.6", label: "Q.6 (c)", marks: 6, unit: "U2", topicId: "nlp_u2_t4", prompt: "Explain N-Grams Vectors with Examples for Unigram, Bigram, Trigram.", answer: ["Contiguous sequence of N items.", "Unigram (n=1), Bigram (n=2), Trigram (n=3) preserve local context like 'not good'."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "nlp_prac_1",
      type: "practice",
      title: "Practice Paper 1 — High-Repeat Core",
      subtitle: "70 Marks Model Paper • Full Syllabus Practice",
      questions: [
        { id: "np1_1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U1", topicId: "nlp_u1_t1", prompt: "Define NLU and NLG.", answer: ["NLU: Understands unstructured text.", "NLG: Generates fluent human text."], video: { url: "https://www.youtube.com/watch?v=-XZOI4oYXv8", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_1b", qGroup: "Q.1", label: "Q.1 (b)", marks: 2, unit: "U1", topicId: "nlp_u1_t2", prompt: "List the 4 types of Ambiguity in NLP.", answer: ["Lexical, Syntactic, Semantic, Pragmatic."], video: { url: "https://www.youtube.com/watch?v=-XZOI4oYXv8", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_1c", qGroup: "Q.1", label: "Q.1 (c)", marks: 2, unit: "U2", topicId: "nlp_u2_t3", prompt: "Write a Regex to match a 10-digit mobile number.", answer: ["r'^\\d{10}$'"], video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_1d", qGroup: "Q.1", label: "Q.1 (d)", marks: 2, unit: "U3", topicId: "nlp_u3_t2", prompt: "What is NER? Give 2 entity categories.", answer: ["Named Entity Recognition classifies PER, ORG, LOC, TIME."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_1e", qGroup: "Q.1", label: "Q.1 (e)", marks: 2, unit: "U4", topicId: "nlp_u4_t1", prompt: "State 2 limitations of One-Hot Encoding.", answer: ["High sparsity (mostly 0s) and zero semantic similarity."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_1f", qGroup: "Q.1", label: "Q.1 (f)", marks: 2, unit: "U4", topicId: "nlp_u4_t2", prompt: "Write the formula for Cosine Similarity.", answer: ["cos(θ) = (A · B) / (||A|| ||B||)."], video: { url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_1g", qGroup: "Q.1", label: "Q.1 (g)", marks: 2, unit: "U5", topicId: "nlp_u5_t1", prompt: "State 2 challenges of Transformers.", answer: ["O(N²) attention complexity and high GPU/data cost."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U2", topicId: "nlp_u2_t2", prompt: "Differentiate Stemming vs Lemmatization with examples.", answer: ["Fast suffix strip vs dictionary lemma; 'caring' -> 'car' vs 'care'."], video: { url: "https://www.youtube.com/watch?v=ZUhSFY1so_M", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_2b", qGroup: "Q.2", label: "Q.2 (b)", marks: 4, unit: "U1", topicId: "nlp_u1_t3", prompt: "Explain Monolingual, Multilingual, and Parallel Corpora.", answer: ["1 language vs many unaligned vs sentence-aligned translations."], video: { url: "https://www.youtube.com/watch?v=w4a0SrymMvQ", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_2c", qGroup: "Q.2", label: "Q.2 (c)", marks: 4, unit: "U3", topicId: "nlp_u3_t2", prompt: "Explain BIO Tagging in NER with an example.", answer: ["B=Begin, I=Inside, O=Outside; e.g. 'Jane/B-PER visited/O London/B-LOC'."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_2d", qGroup: "Q.2", label: "Q.2 (d)", marks: 4, unit: "U5", topicId: "nlp_u5_t2", prompt: "Explain Transfer Learning in NLP and its benefits.", answer: ["Pre-train on huge text, fine-tune on small dataset; faster & higher accuracy."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_5a", qGroup: "Q.5", label: "Q.5 (a)", marks: 6, unit: "U5", topicId: "nlp_u5_t1", prompt: "Explain Transformer Architecture with Encoder-Decoder diagram.", answer: ["Positional Encoding, Encoder (Self-Attention + FFN), Decoder (Masked + Cross-Attention + FFN)."], diagramTip: "Draw Encoder-Decoder blocks.", video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_5b", qGroup: "Q.5", label: "Q.5 (b)", marks: 6, unit: "U4", topicId: "nlp_u4_t2", prompt: "Calculate Cosine Similarity for A=[3,0,2,5,1] and B=[1,2,0,3,4].", answer: ["Dot=22, ||A||=√39, ||B||=√30, cos(θ)=0.6432."], video: { url: "https://www.youtube.com/watch?v=IYjHbLrQ5mQ", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np1_6a", qGroup: "Q.6", label: "Q.6 (a)", marks: 6, unit: "U3", topicId: "nlp_u3_t1", prompt: "Explain Rule-Based, HMM, and Brill's TBL POS Tagging.", answer: ["Hand rules vs transition×emission probabilities vs error-fixing rules."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "nlp_prac_2",
      type: "practice",
      title: "Practice Paper 2 — Coding & Numericals",
      subtitle: "70 Marks Model Paper • High-Yield Practice",
      questions: [
        { id: "np2_1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U2", topicId: "nlp_u2_t1", prompt: "Define Subword Tokenization.", answer: ["Splits rare words into frequent subwords (e.g., BPE) to handle OOV."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np2_1b", qGroup: "Q.1", label: "Q.1 (b)", marks: 2, unit: "U3", topicId: "nlp_u3_t3", prompt: "Differentiate Top-Down and Bottom-Up Parsing.", answer: ["Root S -> words vs words -> Root S."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np2_2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U2", topicId: "nlp_u2_t4", prompt: "Extract Unigrams, Bigrams, Trigrams for 'The wheels on the bus go round'.", answer: ["7 Unigrams, 6 Bigrams, 5 Trigrams."], video: { url: "https://www.youtube.com/watch?v=39j4NEFzpxA", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np2_4b", qGroup: "Q.4", label: "Q.4 (b)", marks: 4, unit: "U2", topicId: "nlp_u2_t3", prompt: "Write spaCy Matcher Python code for rule-based matching.", answer: ["Use spacy.matcher.Matcher with LOWER pattern."], video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np2_6b", qGroup: "Q.6", label: "Q.6 (b)", marks: 6, unit: "U3", topicId: "nlp_u3_t4", prompt: "Write NLTK Python program for Regex Chunking.", answer: ["word_tokenize -> pos_tag -> RegexpParser(grammar).parse(tagged)."], video: { url: "https://www.youtube.com/watch?v=3bsNu4OcY8A", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "np2_6c", qGroup: "Q.6", label: "Q.6 (c)", marks: 6, unit: "U5", topicId: "nlp_u5_t2", prompt: "Write Python Sentiment Classification using TfidfVectorizer + MultinomialNB.", answer: ["Split -> TfidfVectorizer -> MultinomialNB -> accuracy_score."], video: { url: "https://www.youtube.com/watch?v=zt1KcFJqMto", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    }
  ],
  quizzes: [
    {
      id: "nlp_q_all",
      unit: "ALL",
      title: "Full NLP Quick Diagnostic (8 Qs)",
      questions: [
        { id: "nq1", unit: "U1", topicId: "nlp_u1_t2", q: "Which ambiguity occurs when a single word like 'bank' has 2+ meanings?", options: ["Syntactic", "Lexical", "Pragmatic", "Phonetic"], ans: 1, explain: "Lexical ambiguity happens at the single-word level." },
        { id: "nq2", unit: "U2", topicId: "nlp_u2_t2", q: "Which normalization method ALWAYS returns a valid dictionary word?", options: ["Stemming", "Lemmatization", "Regex", "One-Hot"], ans: 1, explain: "Lemmatization uses a dictionary + POS tag to return a valid lemma." },
        { id: "nq3", unit: "U2", topicId: "nlp_u2_t4", q: "How many Bigrams are in a 7-word sentence?", options: ["7", "6", "5", "8"], ans: 1, explain: "Formula: L - n + 1 = 7 - 2 + 1 = 6 Bigrams." },
        { id: "nq4", unit: "U3", topicId: "nlp_u3_t2", q: "In BIO tagging, what does 'B-LOC' mean?", options: ["End of Location", "Beginning of Location", "Outside Location", "Inside Location"], ans: 1, explain: "B stands for Begin (start of a named entity)." },
        { id: "nq5", unit: "U4", topicId: "nlp_u4_t2", q: "Cosine Similarity of 1.0 between two document vectors means:", options: ["Completely unrelated", "Identical direction/topic", "Opposite meaning", "Zero dot product"], ans: 1, explain: "cos(0°) = 1 means both vectors point in the exact same direction." },
        { id: "nq6", unit: "U4", topicId: "nlp_u4_t3", q: "Which model solves Polysemy using bidirectional context?", options: ["Bag-of-Words", "One-Hot", "BERT", "TF-IDF"], ans: 2, explain: "BERT creates dynamic contextual embeddings based on surrounding words." },
        { id: "nq7", unit: "U5", topicId: "nlp_u5_t1", q: "What is the time/memory complexity of standard Transformer Self-Attention?", options: ["O(N)", "O(log N)", "O(N²)", "O(1)"], ans: 2, explain: "Self-attention compares every token with every other token: O(N²)." },
        { id: "nq8", unit: "U5", topicId: "nlp_u5_t2", q: "Hugging Face Datasets uses which format for fast memory-mapped loading?", options: ["CSV", "Apache Arrow", "XML", "Pickle"], ans: 1, explain: "Apache Arrow enables zero-copy memory mapping without RAM overflow." }
      ]
    }
  ]
};
