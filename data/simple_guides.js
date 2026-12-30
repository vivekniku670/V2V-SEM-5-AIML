/* ==========================================================================
   Simple Everyday Explanations & Daily-Life Examples (All 63 Topics)
   Written in plain, friendly English using normal everyday situations.
   ========================================================================== */
(function () {
  "use strict";

  window.MSBTE_SIMPLE_GUIDES = {
    /* ======================================================================
       315329 — NATURAL LANGUAGE PROCESSING (NLP) — 18 Topics
       ====================================================================== */
    "nlp_u1_t1": {
      plain: "Computers only understand 0s and 1s, while humans speak English, Hindi, or Marathi. NLP is the bridge that lets a computer listen to what we say (NLU) and reply back in normal human words (NLG).",
      dailyLife: "When you say 'Hey Google, set an alarm for 6:30 AM', your phone first understands what you mean (NLU — like ears + brain) and then speaks back 'Alarm set for 6:30 AM' (NLG — like mouth). WhatsApp voice typing and Google Translate do the exact same thing every day.",
      example: "Input: 'Book 2 train tickets to Pune.' → NLU figures out Action = Book Ticket, Count = 2, City = Pune. → NLG replies: 'Found 4 trains to Pune. Which time would you like?'",
      mistake: "Always split NLP into its two halves — NLU (Understanding) and NLG (Generation) — instead of writing only one general line."
    },
    "nlp_u1_t2": {
      plain: "Human sentences are messy because one word or sentence can mean two completely different things. Ambiguity is simply the confusion a computer feels when it isn't sure which meaning you meant.",
      dailyLife: "If your friend texts 'Bring a bat tomorrow', do they mean a cricket bat for a match or a flying animal? You know from the chat context, but a computer gets confused! Same with 'I saw a man with a telescope' — did YOU hold the telescope, or was the MAN holding it?",
      example: "4 everyday types: Lexical ('bank' = money bank vs river bank), Syntactic ('old men and women' — are women old too?), Semantic ('I like ice cream more than my friend'), Pragmatic ('Can you pass the salt?' = polite request, not asking if your arms work!).",
      mistake: "Write all 4 types (Lexical, Syntactic, Semantic, Pragmatic) with 1 short everyday sentence for each to get full marks."
    },
    "nlp_u1_t3": {
      plain: "A text corpus is just a huge, organized folder of real human writing — like lakhs of news articles, books, or chats — that we feed to a computer so it can learn how people actually talk.",
      dailyLife: "Think of how a kid learns to speak: by hearing thousands of conversations at home and reading storybooks. A corpus is that same giant bookshelf for a computer. A 'Parallel Corpus' is simply a story printed with English on the left page and Marathi/Hindi on the right page!",
      example: "Types made easy: Monolingual (only English news), Multilingual (English + Hindi + Marathi), Parallel (sentence-by-sentence translation pairs for Google Translate), and Annotated (words already labeled as Noun, Verb, etc.).",
      mistake: "Mention Concordance (finding every line where a word appears) and Collocations (words that always appear together like 'fast food' or 'heavy rain')."
    },
    "nlp_u1_t4": {
      plain: "A Semantic Network is a simple mind-map of how words are related to each other, using circles for words and labeled arrows showing how they connect.",
      dailyLife: "Think of a family tree on paper: 'Mango' —(is-a)→ 'Fruit', 'Mango' —(color)→ 'Yellow', 'Fruit' —(has)→ 'Seeds'. Even without someone telling you, you immediately know a Mango has seeds just by following the arrows!",
      example: "Classic 4-mark mind-map: [Canary] —(is-a)→ [Bird] —(can)→ [Fly], and [Bird] —(has)→ [Wings]. Word relations: Synonym (big/large), Antonym (hot/cold), Hyponym (rose is a type of flower), Meronym (wheel is part of a car).",
      mistake: "Draw the neat Canary → Bird → Fly bubble diagram with labeled arrows — it takes 20 seconds and earns easy marks."
    },
    "nlp_u1_t5": {
      plain: "Different languages put the Doer (Subject), the Action (Verb), and the Thing (Object) in different orders inside a sentence.",
      dailyLife: "In English, you say 'Rahul eats mango' (Subject → Verb → Object = SVO). In Hindi or Marathi, you say 'Rahul aam khaata hai' / 'Rahul amba khato' (Subject → Object → Verb = SOV). Same exact meaning, just the word order flips!",
      example: "SVO (English, Chinese): 'I (S) drink (V) chai (O)'. SOV (Hindi, Marathi, Japanese): 'Main (S) chai (O) peeta hoon (V)'. VSO (Arabic, Irish): 'Drink (V) I (S) chai (O)'.",
      mistake: "Always give 1 clean example sentence with S, V, O underlined under each word — SVO (English) and SOV (Hindi/Marathi) are easiest to remember."
    },
    "nlp_u2_t1": {
      plain: "Before a computer can read a paragraph, it has to chop it into individual pieces called tokens (sentences, words, or small word pieces). Subword tokenization (BPE) breaks rare or long words into familiar smaller pieces.",
      dailyLife: "You never shove a whole pizza into your mouth at once — you cut it into slices first. Tokenization slices a sentence into words. And if you see a weird new word like 'unhappily', your brain naturally reads 'un' + 'happy' + 'ly' — that's exactly what BPE subword splitting does!",
      example: "Sentence: 'Chai is great!' → Word tokens: ['Chai', 'is', 'great', '!']. BPE sees 'lowest' & 'newer' and keeps merging the most frequent letter pairs ('e'+'r' → 'er', 'e'+'s'+'t' → 'est') so even brand-new words don't break the model.",
      mistake: "When explaining BPE, show a 2-step merge example (like 'l o w e s t' merging 'e'+'s' → 'es') so the examiner sees you understand how merges work."
    },
    "nlp_u2_t2": {
      plain: "Both Stemming and Lemmatization bring different forms of a word ('running', 'ran', 'runs') back to one simple base form — Stemming just chops off the ending quickly, while Lemmatization checks a real dictionary.",
      dailyLife: "Imagine shortening names on an attendance list. Stemming is using scissors blindly to cut the last 3 letters — super fast, so 'studies' becomes 'studi' (not even a real word!). Lemmatization is like an English teacher checking the dictionary — takes a second longer, so 'studies' properly becomes 'study' and 'better' becomes 'good'.",
      example: "Input: 'studies', 'running', 'better' → Stemmer (Porter): 'studi', 'run', 'better' (blind rule chop). Lemmatizer (WordNet): 'study', 'run', 'good' (valid real English words!).",
      mistake: "Always make a neat 4-row table comparing Method, Valid Word?, Speed, and Examples ('studies' & 'better') — this question repeats almost every exam."
    },
    "nlp_u2_t3": {
      plain: "Regular Expressions (Regex) are smart search patterns that spot things like phone numbers or emails in seconds. The Text Preprocessing Pipeline is the fixed cleaning routine every text goes through before an AI reads it.",
      dailyLife: "Cleaning text is just like washing vegetables before cooking: first lowercase everything (wash), remove punctuation/HTML tags (peel), split into words (chop), drop filler words like 'is/the/a' (throw away stems), and lemmatize (ready for the pot). Regex is like a sieve that catches only 10-digit mobile numbers!",
      example: "Raw text: 'Call me at 9876543210!!!' → Regex r'^\\d{10}$' verifies the 10-digit mobile number. Pipeline order: 1. Lowercase → 2. Noise/Punctuation Removal → 3. Tokenization → 4. Stopword Removal → 5. Stemming/Lemmatization.",
      mistake: "Memorize the exact 5 preprocessing steps in order — skipping or scrambling the order costs marks in 6-mark questions."
    },
    "nlp_u2_t4": {
      plain: "N-grams simply group nearby words together in small windows of 1, 2, or 3 words so the computer notices word pairs instead of reading words completely alone.",
      dailyLife: "When your phone keyboard suggests the next word while texting — you type 'Good' and it suggests 'morning', or you type 'Happy' and it suggests 'birthday' — that's N-grams! Reading 1 word alone misses 'not good', while a 2-word pair (Bigram) keeps 'not good' together.",
      example: "Sentence: 'I love hot chai' (L = 4 words). Unigrams (n=1): ['I', 'love', 'hot', 'chai'] (4). Bigrams (n=2): ['I love', 'love hot', 'hot chai'] (3). Trigrams (n=3): ['I love hot', 'love hot chai'] (2). Formula: L − n + 1.",
      mistake: "Always write the count formula (L − n + 1) and list EVERY group cleanly in brackets without skipping overlapping pairs."
    },
    "nlp_u3_t1": {
      plain: "POS (Part-of-Speech) Tagging simply puts a grammar label — like Noun, Verb, or Adjective — on every word in a sentence so the computer knows what role each word plays.",
      dailyLife: "Think of a cricket team sheet: every player has a role tag — Batsman, Bowler, Wicketkeeper. POS tagging puts role tags on words! Notice how 'book' changes role: 'Read a book' (Noun) vs 'Book a ticket' (Verb) — just like an all-rounder playing different roles.",
      example: "Sentence: 'The cat chased mice.' → The/DT (Determiner), cat/NN (Noun), chased/VBD (Past Verb), mice/NNS (Plural Noun). 3 ways to tag: Rule-based (fixed grammar rules), HMM (uses probability of neighboring tags), and Brill's (starts simple, then auto-fixes mistakes).",
      mistake: "Remember the classic ambiguity example ('book' as Noun vs Verb) and name all 3 approaches: Rule-based, Stochastic (HMM), and Transformation-based (Brill)."
    },
    "nlp_u3_t2": {
      plain: "NER (Named Entity Recognition) spots real-world names inside text — like People, Cities, Companies, Dates, and Money — and BIO tagging marks exactly where each name starts and ends.",
      dailyLife: "Imagine reading a newspaper with a yellow highlighter and marking every Person, City, and Company name. When a name has two words like 'New Delhi', BIO tells the computer: 'New' = B-LOC (Beginning of Location), 'Delhi' = I-LOC (Inside Location), and ordinary words = O (Outside).",
      example: "Sentence: 'Rohan visited New Delhi yesterday.' → Rohan (B-PER), visited (O), New (B-LOC), Delhi (I-LOC), yesterday (B-DATE). Without B vs I, two names sitting side-by-side would blur into one!",
      mistake: "Always show a 4–5 word sentence with B-, I-, and O tags written cleanly under each word."
    },
    "nlp_u3_t3": {
      plain: "Parsing checks whether a sentence follows proper grammar and draws a tree showing which words group together into phrases.",
      dailyLife: "Building a Parse Tree is like assembling a LEGO house: Top-Down starts from the full picture on the box ('Sentence') and breaks it into walls and roof down to individual words. Bottom-Up picks up the LEGO bricks (words) first and snaps them together until the whole house ('Sentence') is complete!",
      example: "Rule: S → NP VP. For 'The cat chased mice': S splits into NP (DT 'The' + NN 'cat') and VP (VBD 'chased' + NNS 'mice'). PP-Attachment ambiguity: 'I saw the man with binoculars' has 2 valid trees depending on who holds the binoculars.",
      mistake: "When asked about ambiguity in parsing, draw BOTH side-by-side trees for 'saw the man with a telescope/binoculars'."
    },
    "nlp_u3_t4": {
      plain: "Chunking (Shallow Parsing) doesn't draw a giant full grammar tree — it just quickly puts neat brackets around useful groups of words like Noun Phrases ('the tall boy').",
      dailyLife: "Think of scanning a long WhatsApp message from your teacher just to grab the key facts — '[The Sem 5 exam] starts on [next Monday]'. You don't analyze every tiny grammar rule; you just grab the meaningful chunks quickly!",
      example: "Pattern: NP: {<DT>?<JJ>*<NN.*>+} means 'optional a/the, any number of adjectives, followed by a noun'. On 'the cute brown dog', it grabs the whole chunk [NP the cute brown dog] in one go using NLTK's RegexpParser.",
      mistake: "Remember the regex symbols in NLTK chunking: ? = 0 or 1, * = 0 or more, + = 1 or more."
    },
    "nlp_u4_t1": {
      plain: "Computers can't do math on words directly, so we turn text into numbers. Bag of Words simply counts words, while TF-IDF gives higher scores to important keywords and lowers boring filler words like 'the' or 'is'.",
      dailyLife: "Imagine you read 50 college notices. The words 'college', 'the', and 'is' appear in EVERY notice, so they tell you nothing special (score drops to 0). If the word 'Holiday' appears 3 times in just ONE notice, your eyes jump straight to it — that's a high TF-IDF score!",
      example: "If 'the' is in 100 out of 100 docs → IDF = log(100/100) = log(1) = 0 → TF-IDF = 0! If 'Holiday' is in only 2 of 100 docs → IDF = log(50) is big → high score! Formula: TF-IDF = TF(t,d) × log(N / df).",
      mistake: "Always write BOTH formulas separately (TF and IDF) before plugging in numbers."
    },
    "nlp_u4_t2": {
      plain: "Cosine Similarity checks how similar two documents are by looking at the angle between their word-number lists — ignoring whether one document is short and the other is super long.",
      dailyLife: "Suppose you write a 1-paragraph review saying 'Great movie, awesome acting' and your friend writes a 2-page essay praising the same movie. Both point in the SAME direction (angle ≈ 0°, Cosine ≈ 1.0 = very similar!), even though one is longer. Two completely different topics sit at 90° (Cosine = 0).",
      example: "Vectors A = [1, 2], B = [2, 4]. Dot product = (1×2)+(2×4) = 10. ||A|| = √5, ||B|| = √20 = 2√5. Cosine = 10 / (√5 × 2√5) = 10/10 = 1.0 (100% identical topic!).",
      mistake: "Show all 4 steps clearly: 1. Dot product, 2. Length ||A||, 3. Length ||B||, 4. Final ratio + meaning (closer to 1 = more similar)."
    },
    "nlp_u4_t3": {
      plain: "Word embeddings turn each word into a list of numbers so similar words live close together. Word2Vec gives every word ONE fixed meaning forever, while BERT looks at the whole sentence to understand the exact meaning.",
      dailyLife: "Word2Vec is like a printed pocket dictionary that gives the word 'bank' ONE fixed address on a map — whether you're talking about SBI Bank or a river bank. BERT is like a smart friend who reads the full sentence first: 'deposited cash in bank' vs 'sat near river bank' and gives each one a different meaning!",
      example: "Word2Vec magic math: vector('King') − vector('Man') + vector('Woman') ≈ vector('Queen')! BERT is Bidirectional (reads left-to-right AND right-to-left simultaneously) so it solves double-meaning words cleanly.",
      mistake: "Always use the 'river bank' vs 'money bank' example to contrast Word2Vec (static) vs BERT (contextual)."
    },
    "nlp_u5_t1": {
      plain: "Transformers are the engine behind ChatGPT and BERT. Instead of reading a sentence slowly word-by-word like older models, Self-Attention lets every word look at ALL other words at the exact same time.",
      dailyLife: "Older RNN models read a page through a tiny straw — one word at a time, forgetting the start by the time they reach the end. A Transformer opens the whole page flat on the desk and draws bright connecting lines between related words instantly — like connecting 'it' directly back to 'the dog'!",
      example: "Sentence: 'The dog didn't cross the street because it was tired.' Self-Attention gives high weight linking 'it' → 'dog'. Formula: Attention(Q, K, V) = softmax((Q·Kᵀ) / √dk) · V. Positional Encoding tells the model word order.",
      mistake: "Draw the Encoder-Decoder boxes and mention Positional Encoding + Parallel Processing (no RNN bottleneck)."
    },
    "nlp_u5_t2": {
      plain: "Transfer Learning means taking an AI that has already read millions of web pages and teaching it just your specific job in minutes — and Hugging Face is the free online app-store where you download these ready-made models.",
      dailyLife: "If you already know how to ride a bicycle, learning to ride a scooter takes just 1 day instead of starting from scratch! Transfer Learning does the same: you grab a pre-trained model like BERT from Hugging Face and fine-tune it on your small movie-review dataset.",
      example: "2-line Hugging Face workflow: load_dataset('imdb') fetches reviews, and pipeline('sentiment-analysis') predicts Positive/Negative in seconds. For classic ML: TfidfVectorizer converts text → MultinomialNB classifies it.",
      mistake: "Know both the Hugging Face 3-step fine-tuning flow AND the short scikit-learn TfidfVectorizer + MultinomialNB snippet."
    },

    /* ======================================================================
       315326 — DATA ANALYTICS (DAN) — 8 Topics
       ====================================================================== */
    "dan_u1_t1": {
      plain: "Data Analytics turns messy raw numbers into clear answers — starting from 'what happened?' all the way to 'what should we do next?' — by following a neat 6-step recipe called the Data Life Cycle.",
      dailyLife: "Think of checking your Sem 4 marks: Descriptive = 'I got 68%'. Diagnostic = 'Why? Because I lost marks in Maths'. Predictive = 'If I study the same way, I'll get ~70% in Sem 5'. Prescriptive = 'Practice 2 Maths papers every week to cross 85%!'.",
      example: "6 Life Cycle steps in order: 1. Discovery (ask the question) → 2. Data Prep (clean errors) → 3. Model Planning → 4. Model Building → 5. Communicate Results (charts) → 6. Operationalize (use it live!).",
      mistake: "Draw all 6 Data Life Cycle stages in exact sequence with arrows — never jump straight from Discovery to Model Building."
    },
    "dan_u1_t2": {
      plain: "Measurement Scales classify what kind of data you have (names, ranks, temperatures, or real counts). The Central Limit Theorem says that if you take averages of big enough random groups (n ≥ 30), they ALWAYS form a neat symmetric bell curve.",
      dailyLife: "4 Scales at a sports day: Nominal = jersey numbers (#7, #18 — just labels, no order). Ordinal = Gold, Silver, Bronze medals (order matters, gaps don't). Interval = 30°C vs 15°C (0°C doesn't mean 'no heat'). Ratio = height or ₹500 pocket money (₹0 truly means zero money!).",
      example: "CLT in action: Even if individual student exam marks are wildly uneven, if you pick 30 random students again and again and plot their average score, the averages form a smooth Bell Curve with Standard Error = σ / √n.",
      mistake: "Always write 'n ≥ 30' in any Central Limit Theorem answer and give 1 daily example per scale (NOIR: Nominal, Ordinal, Interval, Ratio)."
    },
    "dan_u2_t1": {
      plain: "Mean, Median, and Mode are three simple ways to find the 'typical' value of a dataset: the fair average (Mean), the exact middle person (Median), and the most popular value (Mode).",
      dailyLife: "Suppose 5 friends have ₹10, ₹20, ₹20, ₹30, and ₹500 in their pockets. Mean = ₹116 (fooled by the rich friend!). Median = ₹20 (middle friend when lined up by cash). Mode = ₹20 (most common amount). That's why Median is better when one weird number is huge!",
      example: "If you know Mean = 50 and Median = 52 for a slightly lopsided dataset, the Empirical Formula instantly gives Mode = 3(Median) − 2(Mean) = 3(52) − 2(50) = 156 − 100 = 56.",
      mistake: "Always sort numbers from smallest to biggest BEFORE finding the Median, and double-check the sign in Mode = 3(Median) − 2(Mean)."
    },
    "dan_u2_t2": {
      plain: "A Boxplot summarizes ANY big list of numbers into just 5 key landmarks (Min, Q1, Median, Q3, Max). IQR measures the middle half of the data and sets two fences to automatically catch weird extreme values (Outliers).",
      dailyLife: "Line up 100 students by height. Q1 is the 25th student, Median is the 50th, Q3 is the 75th. The middle 50% sit comfortably inside the box (IQR = Q3 − Q1). If a 7-foot basketball player walks in past the 1.5×IQR fence, the Boxplot puts a separate dot on them as an Outlier!",
      example: "Suppose Q1 = 30, Q3 = 60 → IQR = 60 − 30 = 30. Lower Fence = 30 − 1.5(30) = −15. Upper Fence = 60 + 1.5(30) = 105. Any value above 105 (like 120) is officially flagged as an Outlier!",
      mistake: "Step 1 is ALWAYS sorting the raw data in ascending order — unsorted data makes Q1, Median, and Q3 completely wrong."
    },
    "dan_u2_t3": {
      plain: "Correlation tells you if two things move together, Linear Regression draws the best straight line to predict one from the other, and Chi-Square checks if two categories are genuinely linked or just coincidence.",
      dailyLife: "Correlation: More hours studied → higher marks (positive r near +1); more gaming before exam → lower marks (negative r near −1); shoe size vs marks (r ≈ 0, unrelated!). Regression predicts: 'If you study 5 hours, your predicted score is y = mx + c'. Chi-Square checks: 'Do hostel students really prefer chai over coffee more than day-scholars?'",
      example: "Chi-Square: Observed count O vs Expected count E = (Row Total × Col Total) / Grand Total. Sum up (O − E)² / E across all cells. If calculated χ² > table value, the two categories are genuinely linked!",
      mistake: "Remember: Correlation r ALWAYS stays between −1 and +1. And for Chi-Square, write Degrees of Freedom df = (rows − 1)(cols − 1)."
    },
    "dan_u3_t1": {
      plain: "A Pivot Table is Excel's instant summary machine: instead of manually adding thousands of rows, you just drag column names into 4 boxes and watch totals appear automatically. Slicers are big clickable filter buttons for it.",
      dailyLife: "Imagine a kirana shop's yearly register with 10,000 daily bills. In 10 seconds, a Pivot Table answers 'Total Maggi & Biscuit sales per month in Pune vs Mumbai' — and Slicers act like TV remote buttons so the shop owner just taps 'Mumbai' or 'January' to update all charts at once!",
      example: "The 4 Drop Zones: Rows (left labels, e.g., City), Columns (top headers, e.g., Month), Values (numbers summed/averaged, e.g., Sales ₹), Filters (page-level dropdown, e.g., Year). Combine 3 Pivot Charts + Slicers = Live Dashboard!",
      mistake: "Always name ALL 4 Pivot Table Drop Zones (Filters, Columns, Rows, Values) in your exam answer."
    },
    "dan_u4_t1": {
      plain: "In Excel charts, Chart Area is the entire outer frame (including title and legend), while Plot Area is just the inner drawing box where bars or lines sit. Slice Explosion pulls one pie slice out slightly to highlight it.",
      dailyLife: "Look at a framed family photo hanging on a wall: the whole wooden frame + white border + caption is the Chart Area, and the actual photograph inside is the Plot Area. Pulling one slice slightly out of a pizza so everyone notices it is literally Slice Explosion!",
      example: "Want to plot only Column A (Student Name) and Column D (Final Marks) while skipping Columns B & C? Select Column A, hold down the Ctrl key on your keyboard, and drag across Column D — that's Non-Adjacent Cell Selection!",
      mistake: "Write 'Hold Ctrl key' clearly for non-adjacent selection, and draw a tiny box-inside-a-box sketch for Chart Area vs Plot Area."
    },
    "dan_u5_t1": {
      plain: "Matplotlib's Pyplot lets you draw clean graphs in Python with 4–5 simple lines of code — just like plotting on graph paper, labeling the X and Y axes, zooming into a range, and saving it as a crisp image.",
      dailyLife: "Saving a graph in Python with plt.savefig() is just like clicking a photo of a whiteboard BEFORE erasing it. If you call plt.show() first, Matplotlib wipes the whiteboard clean, and plt.savefig() saves a totally blank white photo!",
      example: "Basic 5-line recipe: plt.plot(x, y) → plt.xlabel('Hours') → plt.ylabel('Marks') → plt.xlim(0, 10) → plt.savefig('chart.png', dpi=300) → plt.show(). Use dpi=300 for sharp print quality.",
      mistake: "ALWAYS put plt.savefig() BEFORE plt.show() in every Python exam script — calling show() first gives a blank image!"
    },

    /* ======================================================================
       315321 — ADVANCE COMPUTER NETWORK (ACN) — 6 Topics
       ====================================================================== */
    "acn_u1_t1": {
      plain: "Every phone and laptop on the internet needs a unique home address called an IP address. IPv4 (32-bit) is running out, so IPv6 (128-bit) gives practically unlimited addresses. Subnetting slices one big network into neat smaller sections, and Fragmentation chops huge packets to fit narrow cables.",
      dailyLife: "IPv4 is like 4-digit intercom numbers that ran out once the city grew huge; IPv6 is like giving every grain of sand on Earth its own address! Subnetting is like dividing one giant hostel building into Wing A, Wing B, Wing C, and Wing D so announcements don't disturb everyone. Fragmentation is splitting a big sofa into 3 boxes to fit through a narrow staircase, then re-assembling it ONLY inside your final flat!",
      example: "Split 192.168.1.0/24 into 4 subnets: borrow 2 host bits (2² = 4) → new mask /26 (255.255.255.192). Block size = 256 − 192 = 64 → Subnets start at .0, .64, .128, .192. Usable devices per subnet = 2⁶ − 2 = 62.",
      mistake: "Remember two golden facts: Usable Hosts = 2^h − 2 (skip Network & Broadcast IPs), and Fragment reassembly happens ONLY at the final destination."
    },
    "acn_u1_t2": {
      plain: "ARP finds a device's permanent hardware MAC address when you only know its IP address (RARP does the reverse). Port numbers act like flat numbers inside a computer so data reaches the right app (Browser vs Email).",
      dailyLife: "Think of a college classroom: IP address is a student's roll number, and MAC address is their face! ARP is the teacher shouting to the whole class (Broadcast): 'Who is Roll No. 15?' and ONLY Roll No. 15 raises their hand (Unicast) saying 'Me!'. And Port numbers are like counter numbers at a bank: Counter 80 = Web (HTTP), Counter 443 = Secure Web (HTTPS), Counter 25 = Email (SMTP).",
      example: "ICANN 3 Port Ranges: Well-Known (0–1023, like HTTP 80, HTTPS 443, FTP 21, SSH 22), Registered (1024–49151, for apps like MySQL 3306), Dynamic/Private (49152–65535, temporary ports for your browser tabs).",
      mistake: "Write all 3 ICANN port ranges with exact numbers (0–1023, 1024–49151, 49152–65535) and note ARP Request = Broadcast, ARP Reply = Unicast."
    },
    "acn_u2_t1": {
      plain: "Routers are internet traffic police deciding the fastest road for your data. Distance Vector (RIP / Bellman-Ford) asks only immediate neighbors, while Link State (OSPF / Dijkstra) shares a complete map of the whole network.",
      dailyLife: "Imagine trying to reach a new café in an unknown city. Distance Vector (RIP) is asking a shopkeeper on each corner 'Which way?' — simple, but slow and rumors can send you in circles! Link State (OSPF) is opening Google Maps with live traffic for EVERY road and running Dijkstra's algorithm to instantly pick the shortest route!",
      example: "RIP (DVR): uses Hop Count metric (max 15 hops, 16 = unreachable), updates every 30s, suffers Count-to-Infinity. OSPF (LSR): uses Cost/Bandwidth metric, no hop limit, fast convergence using 5 packets (Hello, DBD, LSR, LSU, LSAck).",
      mistake: "Pair them accurately: DVR = Bellman-Ford = RIP; LSR = Dijkstra = OSPF — students frequently swap Bellman-Ford and Dijkstra!"
    },
    "acn_u3_t1": {
      plain: "TCP sends data reliably like registered courier with signatures (starting with a 3-Way Handshake), while UDP just tosses data super fast without checking receipts (great for live gaming or video calls).",
      dailyLife: "TCP 3-Way Handshake is literally a normal phone call: You say 'Hello, can you hear me?' (SYN) → Friend says 'Yes! Can you hear ME?' (SYN-ACK) → You say 'Yes, loud and clear!' (ACK) → Now you talk! Flow control is your friend saying 'Slow down, you're speaking too fast!', and Congestion control is slowing down because the whole highway has traffic.",
      example: "TCP Handshake numbers: Client sends SYN (seq=100) → Server replies SYN-ACK (seq=300, ack=101) → Client sends ACK (ack=301). UDP has a tiny 8-byte header, zero handshake, used by DNS, Zoom, and BGMI/Valorant!",
      mistake: "Always draw diagonal downward arrows between Client and Server vertical lines, and label SYN, SYN+ACK, ACK clearly."
    },
    "acn_u4_t1": {
      plain: "Application Layer protocols power the everyday apps you touch: DNS turns website names into IP numbers, SMTP sends email, POP3/IMAP receive email, FTP moves files, and PGP locks emails privately.",
      dailyLife: "DNS is your phone's Contacts app — you tap 'Mom' instead of memorizing 10 digits! SMTP is the postman carrying your letter out; POP3 downloads mail to 1 device and deletes it from the post office, while IMAP keeps mail synced on both your phone and laptop. FTP is a moving truck with two doors: Door 21 for instructions, Door 20 for heavy boxes!",
      example: "Quick port cheat-sheet: DNS = 53, HTTP = 80, HTTPS = 443, SMTP = 25, POP3 = 110, IMAP = 143, FTP Control = 21 & FTP Data = 20. PGP encrypts emails using both symmetric + asymmetric keys.",
      mistake: "Never forget FTP uses TWO separate ports (Port 21 for Control commands, Port 20 for actual Data transfer)."
    },
    "acn_u5_t1": {
      plain: "Modern networks separate the 'thinking brain' (SDN Control Plane) from the 'packet-forwarding muscles' (Data Plane), replace heavy hardware boxes with software apps (NFV), encrypt web traffic with TLS, and jumped from 1G voice to ultra-fast 5G.",
      dailyLife: "Old routers were like traffic cops at every signal making independent guesses. SDN puts ONE central traffic control room watching the entire city and instructing every signal via OpenFlow! NFV is like replacing a separate calculator, torch, camera, and radio with apps running on ONE smartphone. TLS is the little padlock 🔒 beside https:// that scrambles your password from hackers.",
      example: "SDN 3 layers: Application Plane (network apps) ↔ Control Plane (central SDN Controller) —[OpenFlow]→ Data Plane (dumb fast switches). Mobile jump: 1G (analog voice) → 2G (SMS) → 3G (mobile web) → 4G (HD video/VoLTE) → 5G (ultra-low latency IoT/AR).",
      mistake: "Always label 'OpenFlow' on the arrow between the SDN Control Plane and Data Plane — examiners look specifically for that word."
    },

    /* ======================================================================
       315324 — ADVANCED DATABASE MANAGEMENT SYSTEM (ADBMS) — 12 Topics
       ====================================================================== */
    "adb_u1_t1": {
      plain: "Database architectures simply decide where the screen (UI), the brain (App Logic), and the storage (Database) live — all on 1 computer (1-Tier), split into 2 (2-Tier), or cleanly separated into 3 layers (3-Tier).",
      dailyLife: "Think of eating food: 1-Tier = you cook and eat in your own hostel room (everything in one place). 2-Tier = you walk straight into a tiny dhaba kitchen and tell the chef directly (Client → DB). 3-Tier = a proper restaurant: You (Client) tell the Waiter (App Server), who talks to the Kitchen (Database Server) — much safer and handles big crowds!",
      example: "1-Tier: MS Access / local SQLite on your laptop. 2-Tier: College library desktop PC talking directly to the SQL Server. 3-Tier: Swiggy/Amazon app on your phone → Web/App Server → Database Server.",
      mistake: "Draw the 3 neat boxes with arrows (Client ↔ Application Server ↔ Database Server) and mention security & scalability advantages."
    },
    "adb_u1_t2": {
      plain: "A Transaction is a single logical task (like a money transfer) that must follow ACID rules: either ALL steps finish completely, or NONE of them happen — never half-done!",
      dailyLife: "When you send ₹500 to your friend on GPay, two things must happen: minus ₹500 from you, plus ₹500 to them. If your internet dies in the middle, Atomicity ensures ₹500 doesn't vanish into thin air — the bank cancels the whole thing (Rollback) and puts ₹500 right back in your account!",
      example: "5 States of a Transaction: Active (running) → Partially Committed (last step done) → Committed (permanently saved!). If power fails at any step → Failed → Aborted (Rollback restores original balance).",
      mistake: "Include ALL 5 states in your state diagram — students very often forget 'Partially Committed' between Active and Committed."
    },
    "adb_u1_t3": {
      plain: "When thousands of people edit the same database at the same time (like booking the last train seat), Concurrency Control uses digital locks and timestamps so two people don't overwrite each other.",
      dailyLife: "A Shared Lock (Read) is like a college notice board — 20 students can read it together without any problem. An Exclusive Lock (Write) is like a washroom door lock — only ONE person inside at a time until they finish! Two-Phase Locking (2PL) says: collect all keys you need first (Growing), and once you hand back even ONE key (Shrinking), you can't grab any new key.",
      example: "Deadlock happens if T1 holds Lock A waiting for B, while T2 holds Lock B waiting for A — just like two autos stuck nose-to-nose in a narrow lane! A Wait-For Graph detects this cycle (T1 ↔ T2) and aborts one.",
      mistake: "Draw a quick 2-column table comparing Shared Lock (S — read only, multiple allowed) vs Exclusive Lock (X — read & write, only 1 allowed)."
    },
    "adb_u2_t1": {
      plain: "Parallel Databases connect multiple processors together to run huge queries faster, differing mainly in whether those processors share RAM, share Hard Disks, or keep everything separate.",
      dailyLife: "Imagine 4 cooks preparing a wedding feast: Shared Memory = all 4 share 1 kitchen table and 1 fridge (easy to talk, but crowded!). Shared Disk = each cook has their own table, sharing 1 giant pantry. Shared Nothing = 4 completely separate kitchen stations with their own table and fridge — scales to 1,000 cooks effortlessly!",
      example: "Shared Memory (fast communication, poor scalability past ~32 CPUs) • Shared Disk (good fault tolerance, disk bus bottleneck) • Shared Nothing (used by Google, Amazon & Hadoop — best scalability!).",
      mistake: "Draw the 3 mini block diagrams showing CPU, Memory (M), and Disk (D) connections — it takes 30 seconds and guarantees full marks."
    },
    "adb_u2_t2": {
      plain: "Speedup checks if adding more computers finishes the SAME job faster. Scaleup checks if adding more computers lets you finish a BIGGER job in the same time.",
      dailyLife: "Cleaning a classroom: If 1 student cleans 1 room in 40 minutes, then 4 students clean that SAME 1 room in 10 minutes — that's 4× Speedup! If 4 students clean 4 whole classrooms in 40 minutes (same time, 4× bigger workload!) — that's Scaleup!",
      example: "Formula: Speedup = Time on small system / Time on large system = T_small / T_large. Example: T_small = 40s, T_large = 10s → Speedup = 40 / 10 = 4 (Linear Speedup). Scaleup = T_small_problem_small_sys / T_large_problem_large_sys ≈ 1.",
      mistake: "Write BOTH formulas clearly and mention why perfect linear speedup fails in real life (startup cost, interference, and data skew)."
    },
    "adb_u2_t3": {
      plain: "A Distributed DBMS stores one logical database spread across multiple cities/servers, yet makes it feel like one single database to the user.",
      dailyLife: "Homogeneous DDBMS is like Domino's Pizza outlets across India — every branch uses the exact same menu, oven, and recipe (same DBMS software everywhere). Heterogeneous DDBMS is like a mall food court — one stall uses Oracle, another uses MySQL, another uses PostgreSQL, all connected through a translator layer!",
      example: "Every site runs two helpers: TP (Transaction Processor — handles user queries) and DP (Data Processor — reads/writes local disk data). Data is split via Horizontal Fragmentation (rows by city) or Vertical Fragmentation (columns).",
      mistake: "Always mention TP (Transaction Processor) and DP (Data Processor) plus Transparency (users don't need to know which city holds their row)."
    },
    "adb_u3_t1": {
      plain: "Regular SQL tables only store flat rows and columns. OODBMS saves complete programming objects (like Java/Python objects) directly, while ORDBMS upgrades classic SQL tables so they can hold objects, arrays, and inherited tables.",
      dailyLife: "Think of storing a bicycle: Regular SQL forces you to unscrew the wheels, seat, and frame into 3 separate boxes and re-assemble it every time you want to ride! OODBMS parks the whole bicycle straight into the garage. ORDBMS is a neat multi-shelf SQL garage that also lets a 'Student' table inherit Name & Age from a 'Person' table automatically!",
      example: "SQL Table Inheritance example:\nCREATE TABLE Person (id INT, name VARCHAR(50));\nCREATE TABLE Student (roll_no INT) UNDER Person;\nNow Student automatically has id, name, AND roll_no!",
      mistake: "Always write that exact 2-line SQL `UNDER` inheritance syntax — it is a favorite 4-mark question."
    },
    "adb_u3_t2": {
      plain: "XML stores structured data using custom tags (like HTML, but for data). XML Schema sets strict rules for those tags, XPath navigates to a specific tag like a folder path, and XQuery filters/transforms XML just like SQL.",
      dailyLife: "Think of a house: XML Document is the actual house with rooms (`<student><name>Asha</name></student>`). XML Schema (XSD) is the architect's strict blueprint ('every student MUST have 1 name and 1 integer roll number'). XPath (`/college/student/name`) is the GPS address straight to Asha's room, and XQuery is asking 'List all students who scored above 80!'",
      example: "XSD snippet: `<xs:element name='marks' type='xs:integer'/>`. XPath: `//student[marks>80]/name`. XQuery uses FLWOR (For, Let, Where, Order by, Return) — super easy to remember as 'FLOWER'!",
      mistake: "Remember the acronym FLWOR (For, Let, Where, Order by, Return) for XQuery and include `<xs:element>` in XML Schema answers."
    },
    "adb_u4_t1": {
      plain: "The CAP Theorem says a distributed database split across servers can only guarantee TWO out of three promises at the same time: Consistency (everyone sees the latest data), Availability (always replies), and Partition Tolerance (survives broken internet cables).",
      dailyLife: "Imagine two railway ticket counters in different cities when the phone line between them cuts off (Partition!). You have only 2 choices: either STOP selling tickets until the cable is fixed so you never double-book a seat (CP — Consistent, like Banks/MongoDB), OR keep selling tickets and fix any clash later (AP — Available, like Instagram likes/Cassandra)!",
      example: "CAP picks: CP = MongoDB, HBase; AP = Cassandra, DynamoDB; CA = Single-node MySQL/PostgreSQL. BASE (the relaxed NoSQL alternative to ACID): Basically Available, Soft state, Eventually consistent.",
      mistake: "Draw the CAP triangle with C, A, P on the three corners and expand every letter of BASE cleanly."
    },
    "adb_u4_t2": {
      plain: "NoSQL databases ditch rigid fixed-column tables so apps can store flexible, fast-changing big data in 4 styles: Key-Value, Document (JSON), Column-Family, and Graph.",
      dailyLife: "Match each NoSQL type to real life: Key-Value (Redis) = coat-check token #42 → your jacket! Document (MongoDB) = a flexible admission form saved as a JSON page where one student can list 2 hobbies and another lists 5. Columnar (Cassandra) = giant Excel sheets optimized for columns. Graph (Neo4j) = Instagram's 'friends of friends' web!",
      example: "MongoDB Shell basics: `use college` (switch DB), `db.students.insertOne({name:'Riya', sem:5})`, `db.students.find({sem:5})`, and string tip: `'Welcome MSBTE'.replace('MSBTE','MongoDB')` → `'Welcome MongoDB'`.",
      mistake: "Give 1 concrete real-world database name for every NoSQL type (Redis, MongoDB, Cassandra, Neo4j)."
    },
    "adb_u5_t1": {
      plain: "A Data Warehouse is a giant read-only storehouse built for analyzing years of history — NOT day-to-day billing. ETL (Extract, Transform, Load) is the pipeline that cleans and pours data from daily apps into the warehouse.",
      dailyLife: "Think of making packed mango juice: Extract = collect mangoes from 10 different farms (sales app, website, billing counter). Transform = wash, peel, remove bad ones, and mix to uniform quality (fix date formats, remove duplicates). Load = pour into clean bottles on the warehouse shelf ready for reporting!",
      example: "4 Warehouse Components: 1. Operational Data Sources → 2. ETL Staging Area → 3. Data Warehouse & Data Marts (department-specific slices) → 4. BI / Reporting Tools. A Virtual Warehouse is just a set of live views over source DBs (no extra storage copy!).",
      mistake: "Always draw the 4-stage left-to-right pipeline (Sources → ETL → Warehouse/Marts → BI Users) for full marks."
    },
    "adb_u5_t2": {
      plain: "A Data Lakehouse combines the low-cost raw storage of a Data Lake with the neat speed and reliability of a Data Warehouse. Classification in Data Mining teaches a computer to sort new items into known labels.",
      dailyLife: "Data Warehouse = neat college library (only clean cataloged books). Data Lake = huge storeroom dumping PDFs, videos, photos, and notes raw. Data Lakehouse = a smart modern warehouse that stores ALL raw files cheaply AND still lets you search them like a neat library! Classification = sorting incoming emails into 'Spam' or 'Inbox' based on past examples.",
      example: "5 Lakehouse Layers (bottom to top): 1. Ingestion → 2. Storage (raw + structured) → 3. Metadata & Governance (ACID transactions) → 4. API / Query Engine → 5. Consumption (BI Dashboards + ML models).",
      mistake: "List all 5 Lakehouse layers in clean bottom-to-top order for 6-mark questions, and remember Classification uses labeled training data (Supervised)."
    },

    /* ======================================================================
       315325 — CLOUD COMPUTING (CLC) — 9 Topics
       ====================================================================== */
    "clc_u1_t1": {
      plain: "Cloud Computing simply means renting computing power, storage, and apps over the internet instead of buying expensive servers yourself — and paying only for what you actually use.",
      dailyLife: "Think of electricity at home: you don't buy a ₹5 lakh diesel generator just to turn on one fan! You plug into the city power grid, use as much power as you need, and pay only the monthly meter bill. Cloud computing is the exact same 'pay-as-you-go' power grid for computers!",
      example: "5 Official NIST Characteristics: 1. On-Demand Self-Service (click and get a server in 1 min), 2. Broad Network Access (phone/laptop), 3. Resource Pooling (shared hardware), 4. Rapid Elasticity (auto-grow during sale traffic!), 5. Measured Service (pay per GB/hour).",
      mistake: "Memorize all 5 NIST characteristics word-for-word — they appear in almost every Unit 1 exam question."
    },
    "clc_u1_t2": {
      plain: "IaaS, PaaS, and SaaS simply tell you how much work YOU do versus how much the cloud provider (AWS/Google/Microsoft) handles for you.",
      dailyLife: "The Pizza Analogy makes it unforgettable: On-Premise = buy flour, cheese, oven & cook at home. IaaS (AWS EC2) = rent a ready kitchen, you still cook the pizza (manage OS + apps). PaaS (Google App Engine) = order hot pizza delivery, just set the dining table (you only bring your code!). SaaS (Gmail/Netflix) = walk into a restaurant and eat — everything is managed for you!",
      example: "Who manages what: IaaS gives raw Virtual Machines & Storage (AWS EC2, Azure VM) • PaaS gives coding platform & runtime (Google App Engine, Heroku) • SaaS gives ready software in browser (Gmail, Google Docs, Zoom).",
      mistake: "Draw a clean 3-column table showing Control, Provider Manages, and 2 real-world examples for each model."
    },
    "clc_u2_t1": {
      plain: "A Hypervisor is clever software that slices ONE big physical server into multiple independent Virtual Machines (VMs), each running its own OS (Windows, Linux) as if it owned the whole machine.",
      dailyLife: "Imagine a large bungalow split into 4 locked rental flats — each tenant feels they have their own private home, sharing the same building structure! Type-1 (Bare-Metal, like ESXi/Xen) sits directly on the raw hardware like a building's concrete foundation (super fast for companies). Type-2 (Hosted, like VirtualBox) runs like an app on top of Windows/Mac (great for college lab practice).",
      example: "Xen Architecture: Hypervisor sits on hardware. Dom0 (Domain 0) is the special admin VM that holds real hardware drivers (backend), while DomU (Unprivileged guest VMs) talk through frontend drivers to Dom0.",
      mistake: "In Type-1 vs Type-2, emphasize 'No Host OS' for Type-1 (faster, production servers), and clearly label Dom0 & DomU in Xen."
    },
    "clc_u2_t2": {
      plain: "Live VM Migration moves a running virtual computer from Server A to Server B without turning it off — so users browsing the website never even notice a blink!",
      dailyLife: "Imagine shifting a family to a brand-new house while they are STILL watching TV: first you book the new house (Reserve), quietly truck over 95% of their furniture while they keep watching (Pre-Copy RAM), pause TV for 1 second to move the last remote & sofa (Stop-and-Copy), switch their address (Commitment), and they keep watching without missing a scene!",
      example: "6 Official Phases in order: 1. Push/Pre-Migration (pick target Host B) → 2. Reservation (book RAM on B) → 3. Iterative Pre-Copy (copy RAM pages while VM runs) → 4. Stop-and-Copy (pause milliseconds, sync dirty pages) → 5. Commitment (Host B takes over) → 6. Activation (update network ARP).",
      mistake: "List all 6 phases in exact sequence — mentioning 'dirty pages' during Iterative Pre-Copy impresses examiners."
    },
    "clc_u3_t1": {
      plain: "GFS (Google File System) and HDFS (Hadoop) store massive files by chopping them into big blocks and saving 3 copies across cheap everyday computers so even if one computer burns out, zero data is lost.",
      dailyLife: "Think of a college library with a smart Librarian (Master / NameNode) holding the index register, while 50 bookshelves (Chunkservers / DataNodes) hold the actual books. Every popular book has 3 photocopies on 3 different shelves — if one shelf breaks, the Librarian simply points you to another shelf!",
      example: "Key exam numbers: GFS uses 64 MB chunks with Master + Chunkservers; HDFS uses 128 MB (or 256 MB) blocks with NameNode + DataNodes and default Replication Factor = 3. A Virtual Data Centre (VDC) puts servers, storage, and networking all virtualized in one pool.",
      mistake: "Quote the exact block sizes (GFS = 64 MB, HDFS = 128 MB) and NameNode (metadata only) vs DataNode (actual blocks)."
    },
    "clc_u4_t1": {
      plain: "An SLA (Service Level Agreement) is the written promise between you and a cloud provider (like '99.9% uptime or we refund money'). Federated Cloud links multiple cloud providers together through a Cloud Broker.",
      dailyLife: "SLA is exactly like Domino's '30 Minutes or Free' pizza guarantee — it states clear rules, how time is measured, and the penalty if they're late! Federated Cloud is like MakeMyTrip (Cloud Broker) connecting IndiGo, Air India, and Vistara so if one airline is full, your booking smoothly moves to another!",
      example: "3 SLA Types: Customer-based, Service-based, and Multi-level. SLA Life Cycle: Discover → Define → Establish → Monitor → Terminate → Enforce Penalties. Federated Cloud central piece = Cloud Broker + Cloud Exchange.",
      mistake: "Draw the Cloud Broker right in the center connecting User to Cloud A, Cloud B, and Cloud C in Federated Cloud answers."
    },
    "clc_u4_t2": {
      plain: "Cloud Security protects data using the CIA Triad (Confidentiality, Integrity, Availability), controls who logs in throughout their job (Identity Life Cycle), and ensures deleted files can NEVER be recovered.",
      dailyLife: "Shared Responsibility is like renting an apartment: the building owner locks the main gate and installs CCTV (Cloud Provider secures physical servers), while YOU must lock your own flat door and not share your keys (Customer secures passwords & data)! Cryptographic Erasure is like shredding the ONLY key to a locked steel safe — even if someone finds the safe later, the data inside is unreadable garbage.",
      example: "CIA Triad: Confidentiality (Encryption keeps secrets private), Integrity (Hashing stops tampering), Availability (Backups keep apps online). Identity Life Cycle: Provisioning → Usage/Auth → Update Roles → De-provisioning (revoke access when employee leaves!).",
      mistake: "Always mention 'Cryptographic Erasure' when asked how data is securely deleted in a multi-tenant cloud."
    },
    "clc_u5_t1": {
      plain: "AWS EC2/S3, Google App Engine, and OpenStack are the real-world cloud platforms companies actually run on — offering virtual servers, unlimited file storage, and app hosting.",
      dailyLife: "AWS EC2 = renting a ready laptop in Amazon's building by the hour (IaaS). AWS S3 = an unlimited Google Drive 'bucket' for storing photos, backups, and videos. Google App Engine = handing Google your Python/Java code and saying 'Run it & scale it automatically' (PaaS). OpenStack = free open-source LEGO kit to build your OWN private cloud inside your company!",
      example: "Memorize OpenStack's 4 core modules: Nova (Compute/VMs — brain), Neutron (Networking — roads), Cinder/Swift (Block & Object Storage — hard drives), Keystone (Identity/Login — security guard).",
      mistake: "Don't mix up OpenStack module names: Nova = Compute, Neutron = Network, Keystone = Auth, Swift/Cinder = Storage."
    },
    "clc_u5_t2": {
      plain: "IoT connects everyday physical gadgets (watches, sensors, smart meters) to the internet so they send live data straight to the Cloud for smart alerts — like monitoring a heart patient's ECG remotely.",
      dailyLife: "Think of a smartwatch checking your pulse: the sensor on your wrist is the IoT eye, Bluetooth/Wi-Fi/ZigBee sends that reading to the Cloud brain, and if something looks risky, the Cloud instantly alerts your doctor's phone! Same way, cloud CRM (Salesforce) tracks customers and cloud ERP (SAP) manages factory inventory.",
      example: "IoT protocols: RFID (tap-and-scan tags like FASTag), ZigBee (IEEE 802.15.4, low-power smart home bulbs), GPS (location). Cloud ECG Pipeline: Wearable Sensor → Mobile Gateway → Cloud Storage (HIPAA-secure) → Cardiologist Alert.",
      mistake: "Mention IEEE 802.15.4 for ZigBee and HIPAA privacy compliance for Medical/ECG Cloud systems — instant bonus marks!"
    },

    /* ======================================================================
       315330 — ARTIFICIAL INTELLIGENCE & MACHINE LEARNING (AMA) — 10 Topics
       ====================================================================== */
    "ama-u1-t1": {
      plain: "An Intelligent Agent is any smart system that senses what's happening around it (Sensors), decides what to do (Agent Program), and acts on the world (Actuators/Effectors).",
      dailyLife: "Think of YOU crossing a busy road: your Eyes & Ears are Sensors (seeing an incoming bus), your Brain is the Agent Program ('Wait until the bus passes!'), and your Legs are Actuators (stepping forward when clear). A robotic vacuum cleaner works the exact same way: camera/bump sensor → chip → wheels & brush!",
      example: "Formula: Agent = Architecture (physical hardware/device) + Program (decision logic). PEAS for a Self-Driving Cab: Performance (safe, fast), Environment (roads, traffic), Actuators (steering, brakes), Sensors (cameras, LiDAR, GPS).",
      mistake: "Always draw the 4-box continuous loop: Environment → Sensors → Agent Brain → Actuators → Environment."
    },
    "ama-u1-t2": {
      plain: "AI agents range from super simple 'if-then' reactors up to smart learners that improve from mistakes. The Turing Test checks if an AI can chat so naturally that a human judge can't tell it apart from a real person.",
      dailyLife: "5 Agent types in daily life: 1. Simple Reflex = Room AC thermostat (if >26°C, cool!). 2. Model-Based = Self-driving car remembering a car just entered its blind spot. 3. Goal-Based = Google Maps aiming for 'College Gate'. 4. Utility-Based = Maps picking the happiest route (shortest + no toll + less traffic!). 5. Learning Agent = Netflix learning your movie taste over time.",
      example: "Turing Test setup: Human judge chats via text with Hidden Room A (Human) and Hidden Room B (AI) for 5 minutes. If the judge gets fooled and can't reliably tell which is the computer, the AI passes!",
      mistake: "Name 1 everyday example beside each of the 5 agent types — examiners award direct marks for real examples."
    },
    "ama-u2-t1": {
      plain: "A Heuristic h(n) is a smart shortcut guess of how close you are to the finish line. A* Search combines the distance you've ALREADY walked g(n) plus the guessed remaining distance h(n) to always find the best shortest path.",
      dailyLife: "Suppose you're walking to a railway station: g(n) is the 10 minutes you already walked from home, and h(n) is looking at the tall station tower ahead and guessing 'Looks like 5 more minutes straight ahead!'. A* adds both: f(n) = g(n) + h(n) = 15 mins, and always expands the path with the lowest total f(n)!",
      example: "8-Puzzle Heuristics: h1 = Number of misplaced tiles; h2 = Manhattan Distance (sum of horizontal + vertical steps each tile must slide home). A* is GUARANTEED optimal if h(n) never overestimates (Admissible).",
      mistake: "Always write f(n) = g(n) + h(n) and clearly define g(n) = actual cost so far, h(n) = estimated cost to goal."
    },
    "ama-u2-t2": {
      plain: "Hill Climbing is a quick, greedy search method that always takes the next uphill step — super fast, but because it never looks far ahead, it can get trapped on a small hill instead of the tallest mountain.",
      dailyLife: "Imagine trying to climb to the highest peak in Lonavala during thick morning fog where you can only see 1 step ahead! You keep stepping uphill until every step around you goes down — so you stop thinking you won (Local Maximum), never realizing a MUCH taller mountain (Global Maximum) is just behind the fog!",
      example: "3 Traps to know: Local Maximum (small peak), Plateau (flat land — no uphill step visible!), Ridge (narrow zig-zag slope). Fix: Random-Restart Hill Climbing (try climbing from several random starting spots) or Simulated Annealing.",
      mistake: "Draw the smooth wavy hill curve and label ALL 4 spots: Local Max, Global Max, Plateau, and Shoulder."
    },
    "ama-u3-t1": {
      plain: "A Knowledge-Based Agent stores facts and IF-THEN rules like a rulebook and figures out new conclusions using Forward Chaining (facts → answer) or Backward Chaining (goal → check facts).",
      dailyLife: "Forward Chaining is like a detective finding clues at a scene: 'It rained → Road is wet → Tyre slipped → Accident!' (starts from clues, reaches conclusion). Backward Chaining is like a doctor checking a guess: 'Does the patient have Dengue? Let's check: Do they have fever? Low platelets?' (starts from goal, works back to check facts!).",
      example: "Rules: (1) IF Rain THEN Wet Road. (2) IF Wet Road THEN Slippery. Forward starts with 'Rain = True' and derives 'Slippery = True'. Backward starts with 'Is it Slippery?' and checks 'Wet Road?' → 'Rain?'.",
      mistake: "State clearly: Forward Chaining = Data-Driven (bottom-up), Backward Chaining = Goal-Driven (top-down)."
    },
    "ama-u3-t2": {
      plain: "Bayes' Theorem updates how likely something is AFTER you see new evidence — preventing our brains from getting fooled by rare events or false alarms.",
      dailyLife: "Suppose a rare illness affects only 1 in 100 people, and a test catches sick people 90% of the time, but also gives false alarms on 5% of healthy people. If 100 people take the test: ~1 sick person tests positive, while ~5 healthy people ALSO test positive! So testing positive actually means only ~1 out of 6 (~15.4%) chance you're truly sick — NOT 90%!",
      example: "Super 25 Medical Numerical: P(D)=0.01, P(Pos|D)=0.90, P(Pos|¬D)=0.05. True Pos = 0.90×0.01 = 0.009. False Pos = 0.05×0.99 = 0.0495. Total Pos = 0.0585. Answer = 0.009 / 0.0585 = 15.38%!",
      mistake: "NEVER put 0.90 directly in the denominator — always calculate Total Evidence P(B) = (True Pos + False Pos) first!"
    },
    "ama-u4-t1": {
      plain: "The Machine Learning Lifecycle is the full journey from collecting raw data to putting a working AI in users' hands. Train-Test Split holds back part of your data as a surprise exam to check if the AI truly learned.",
      dailyLife: "Studying for your MSBTE exam: Practice chapters and solved notes are your Training Set (70–80%) that you learn from. The actual final exam paper with unseen questions is your Testing Set (20–30%). If your teacher gave you the exact same practice questions in the exam, you wouldn't know if you actually understood or just mugged it up!",
      example: "7 ML Lifecycle steps: 1. Define Problem → 2. Collect Data → 3. Clean & Preprocess → 4. Split (70–80% Train / 20–30% Test) → 5. Train Model → 6. Evaluate Accuracy → 7. Deploy & Monitor.",
      mistake: "Always mention the standard 70–80% Training vs 20–30% Testing split and why Testing data must NEVER be seen during training."
    },
    "ama-u4-t2": {
      plain: "Supervised Learning learns from labeled examples with answers already provided (like Regression & Classification). Unsupervised Learning has NO answer key — it groups similar things together on its own (Clustering).",
      dailyLife: "Supervised Learning is a teacher showing flashcards saying 'This is a Mango, this is an Apple' until you can name new fruits yourself. Unsupervised Learning is dumping a basket of unknown foreign fruits on a table and saying 'Sort them into piles by shape and color' — nobody told you their names, you just spotted natural clusters (K-Means)!",
      example: "Supervised: Linear Regression (predict house price ₹), Logistic Regression (Sigmoid S-curve → Spam Yes/No), Decision Trees, SVM. Unsupervised: K-Means Clustering (group shoppers), Hierarchical Clustering (draws a family tree called Dendrogram).",
      mistake: "Mention Sigmoid curve (0 to 1) for Logistic Regression and Dendrogram tree for Hierarchical Clustering."
    },
    "ama-u5-t1": {
      plain: "Overfitting happens when a model memorizes every tiny detail (even mistakes) in the training data and flops on new data. Underfitting happens when the model is way too simple and misses the real pattern altogether.",
      dailyLife: "Think of 3 students before an exam: Underfitting = didn't study properly, fails BOTH practice tests and the real exam! Overfitting = mugged up exact answers word-for-word from 1 guide, scores 100% on practice but freezes when the exam changes one number! Good Fit = actually understood the concept and scores great on both!",
      example: "Quick diagnosis: Underfit = Low Train + Low Test (High Bias → use richer features/better model). Overfit = Very High Train + Low Test (High Variance → get more data, add Regularization L1/L2, or Dropout).",
      mistake: "Always draw the 3 tiny scatter plots side-by-side (Straight line = Underfit, Smooth curve = Good Fit, Wild zigzag = Overfit)."
    },
    "ama-u5-t2": {
      plain: "A Confusion Matrix is a simple 2×2 scorecard showing what an AI got right and what mistakes it made (False Alarms vs Missed Cases). Precision, Recall, F1-Score, and ROC-AUC turn that 2×2 box into clear grades.",
      dailyLife: "Think of a college gate security guard checking ID cards: True Positive = caught a real trespasser. True Negative = let a real student in. False Positive (Type I Error) = stopped a genuine student by mistake (false alarm!). False Negative (Type II Error) = let a trespasser walk right in (missed catch!). Recall asks: 'Out of all real trespassers, how many did we catch?'",
      example: "Key formulas: Accuracy = (TP+TN)/Total • Precision = TP/(TP+FP) • Recall = TP/(TP+FN) • F1 = 2×(P×R)/(P+R). ROC curve plots True Positive Rate vs False Positive Rate — AUC = 1.0 is perfect, 0.5 is random coin flip!",
      mistake: "Label False Positive as Type I Error and False Negative as Type II Error inside your 2×2 Confusion Matrix box."
    }
  };
})();
