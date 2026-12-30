/* ==========================================================================
   315326 — Data Analytics (DAN)
   MSBTE Sem 5 AIML ('K' Scheme) — 100% Grounded in NotebookLM + V2V Catalog
   ========================================================================== */

window.MSBTE_DATA.subjects["315326"] = {
  code: "315326",
  short: "DAN",
  name: "Data Analytics",
  icon: "📊",
  accent: "#7c3aed",
  examPattern: "70 Marks Theory (3 Hrs) • 2 Actual PYQs (S26 & W25) + 3 Practice Papers",

  videos: [
    { id: "dan_mean", title: "Mean of Grouped Data (Exact Unit II Clip)", url: "https://www.youtube.com/watch?v=CexTPIwMHUw", duration: "Clip", kind: "Exact Topic", scope: "Unit II" },
    { id: "dan_median", title: "Median of Grouped Data (Exact Unit II Clip)", url: "https://www.youtube.com/watch?v=1zbD2qdVuUY", duration: "Clip", kind: "Exact Topic", scope: "Unit II" },
    { id: "dan_mode", title: "Mode of Grouped Data (Exact Unit II Clip)", url: "https://www.youtube.com/watch?v=i0Dj5us7XOk", duration: "Clip", kind: "Exact Topic", scope: "Unit II" },
    { id: "dan_emp", title: "Empirical Relationship: Mean, Median, Mode", url: "https://www.youtube.com/watch?v=3OUCx6E7MPA", duration: "Clip", kind: "Exact Topic", scope: "Unit II" },
    { id: "dan_iqr", title: "Quartiles & IQR Numericals (Exact Unit II Clip)", url: "https://www.youtube.com/watch?v=4T8k1ZLhYbA", duration: "Clip", kind: "Exact Topic", scope: "Unit II" },
    { id: "dan_maha", title: "DAN Full Maha Revision (All 5 Units)", url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", duration: "Full", kind: "Maha Revision", scope: "All 5 Units" }
  ],

  units: [
    {
      id: "U1",
      num: 1,
      title: "Introduction to Data Analytics",
      marks: 16,
      topics: [
        {
          id: "dan_u1_t1",
          title: "5 Types of Analytics & 6-Phase Data Life Cycle",
          badges: ["imp", "repeat"],
          marks: 4,
          analogy: "Descriptive = what happened on your exam; Diagnostic = why you lost marks; Predictive = next exam score; Prescriptive = what to study tonight.",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="25" width="62" height="44" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>
            <text x="39" y="51" text-anchor="middle" font-size="8.5" font-weight="700" fill="#4c1d95">1.Discover</text>
            <rect x="78" y="25" width="62" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
            <text x="109" y="51" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0c4a6e">2.Prep</text>
            <rect x="148" y="25" width="62" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
            <text x="179" y="51" text-anchor="middle" font-size="8.5" font-weight="700" fill="#78350f">3.Plan</text>
            <rect x="218" y="25" width="62" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
            <text x="249" y="51" text-anchor="middle" font-size="8.5" font-weight="700" fill="#14532d">4.Build</text>
            <rect x="288" y="25" width="64" height="44" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
            <text x="320" y="51" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7f1d1d">5-6.Deploy</text>
          </svg>`,
          bullets: [
            "5 Types: Descriptive (What), Diagnostic (Why), Predictive (Future), Prescriptive (Action), Cognitive (AI).",
            "6-Phase Life Cycle: 1. Discovery -> 2. Data Prep -> 3. Model Planning -> 4. Model Building -> 5. Communicate -> 6. Operationalize."
          ],
          tip: "Always draw the 6-step circular/linear flow for Life Cycle.",
          video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" }
        },
        {
          id: "dan_u1_t2",
          title: "4 Measurement Scales & Central Limit Theorem (CLT)",
          badges: ["imp", "fav"],
          marks: 4,
          analogy: "Nominal = jersey numbers; Ordinal = 1st/2nd/3rd medals; Interval = °C temperature (no true zero); Ratio = height/weight (true zero).",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="22" width="76" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="48" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Nominal</text>
            <text x="48" y="61" text-anchor="middle" font-size="8" fill="#0369a1">Labels</text>
            <rect x="98" y="22" width="76" height="50" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="136" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Ordinal</text>
            <text x="136" y="61" text-anchor="middle" font-size="8" fill="#5b21b6">Ranked</text>
            <rect x="186" y="22" width="76" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="224" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Interval</text>
            <text x="224" y="61" text-anchor="middle" font-size="8" fill="#92400e">No True 0</text>
            <rect x="274" y="22" width="76" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="312" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Ratio</text>
            <text x="312" y="61" text-anchor="middle" font-size="8" fill="#166534">True Zero</text>
          </svg>`,
          bullets: [
            "4 Scales: Nominal, Ordinal, Interval, Ratio.",
            "CLT: For sample size n >= 30, sample means follow a Normal Distribution with mean mu and SE = sigma / sqrt(n)."
          ],
          formula: "SE = sigma / sqrt(n)  (for n >= 30)",
          tip: "Mention n >= 30 in every CLT answer.",
          video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U2",
      num: 2,
      title: "Statistical Analysis",
      marks: 16,
      topics: [
        {
          id: "dan_u2_t1",
          title: "Mean, Median, Mode & Empirical Formula",
          badges: ["imp", "repeat"],
          marks: 4,
          analogy: "Mean is the fair share; Median is the exact middle student in a height line; Mode is the most popular shoe size.",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="18" y="20" width="100" height="55" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="68" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">Mean</text>
            <text x="68" y="60" text-anchor="middle" font-size="8.5" fill="#5b21b6">Sum(f*x) / N</text>
            <rect x="130" y="20" width="100" height="55" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="180" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Median (Q2)</text>
            <text x="180" y="60" text-anchor="middle" font-size="8.5" fill="#0369a1">Middle Value</text>
            <rect x="242" y="20" width="100" height="55" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="292" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Mode</text>
            <text x="292" y="60" text-anchor="middle" font-size="8.5" fill="#166534">3Med - 2Mean</text>
          </svg>`,
          bullets: [
            "Grouped Median = L + [((N/2) - CF) / f] * h.",
            "Grouped Mode = L + [(f1 - f0) / (2f1 - f0 - f2)] * h.",
            "Empirical Formula: Mode = 3(Median) - 2(Mean)."
          ],
          formula: "Mode = 3(Median) - 2(Mean)",
          tip: "Watch the exact V2V clips for grouped Mean, Median, and Mode.",
          video: { url: "https://www.youtube.com/watch?v=CexTPIwMHUw", label: "Exact Topic Lecture", match: "exact" }
        },
        {
          id: "dan_u2_t2",
          title: "IQR Outlier Fences & Boxplot (5-Number Summary)",
          badges: ["imp", "fav"],
          marks: 4,
          analogy: "IQR is the middle 50% of students. Anyone standing 1.5x IQR outside that middle box is an outlier!",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <line x1="40" y1="48" x2="320" y2="48" stroke="#475569" stroke-width="2"/>
            <rect x="115" y="28" width="130" height="40" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <line x1="175" y1="28" x2="175" y2="68" stroke="#dc2626" stroke-width="2.5"/>
            <text x="40" y="78" text-anchor="middle" font-size="8.5" fill="#475569">Min</text>
            <text x="115" y="82" text-anchor="middle" font-size="8.5" font-weight="700" fill="#4c1d95">Q1</text>
            <text x="175" y="82" text-anchor="middle" font-size="8.5" font-weight="700" fill="#dc2626">Q2</text>
            <text x="245" y="82" text-anchor="middle" font-size="8.5" font-weight="700" fill="#4c1d95">Q3</text>
            <text x="320" y="78" text-anchor="middle" font-size="8.5" fill="#475569">Max</text>
          </svg>`,
          bullets: [
            "5-Number Summary: Min, Q1, Median (Q2), Q3, Max.",
            "IQR = Q3 - Q1.",
            "Lower Fence = Q1 - 1.5 * IQR; Upper Fence = Q3 + 1.5 * IQR."
          ],
          formula: "IQR = Q3 - Q1 | Fences = Q1 - 1.5*IQR, Q3 + 1.5*IQR",
          tip: "Always sort the data in ascending order first!",
          video: { url: "https://www.youtube.com/watch?v=4T8k1ZLhYbA", label: "Exact Topic Lecture", match: "exact" }
        },
        {
          id: "dan_u2_t3",
          title: "Correlation (r, Rs), Regression & Chi-Square",
          badges: ["imp"],
          marks: 6,
          analogy: "Correlation tells how strongly two things move together (-1 to +1). Regression draws the best-fit line to predict Y from X.",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <line x1="30" y1="80" x2="330" y2="80" stroke="#475569" stroke-width="1.5"/>
            <line x1="30" y1="15" x2="30" y2="80" stroke="#475569" stroke-width="1.5"/>
            <line x1="45" y1="70" x2="310" y2="22" stroke="#7c3aed" stroke-width="2.5"/>
            <circle cx="80" cy="60" r="3.5" fill="#0284c7"/>
            <circle cx="140" cy="52" r="3.5" fill="#0284c7"/>
            <circle cx="200" cy="38" r="3.5" fill="#0284c7"/>
            <circle cx="270" cy="28" r="3.5" fill="#0284c7"/>
            <text x="180" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Linear Regression: y - y_bar = byx(x - x_bar)</text>
          </svg>`,
          bullets: [
            "Karl Pearson r lies between -1 and +1; Spearman Rank Rs = 1 - [6*Sum(d^2) / (n*(n^2 - 1))].",
            "Regression: r = +/- sqrt(byx * bxy).",
            "Chi-Square: chi^2 = Sum((O - E)^2 / E), df = (r - 1)(c - 1)."
          ],
          formula: "chi^2 = Sum((O - E)^2 / E) | df = (r-1)(c-1)",
          tip: "Write E = (Row Total * Col Total) / Grand Total.",
          video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U3",
      num: 3,
      title: "Data Analytics with Excel",
      marks: 12,
      topics: [
        {
          id: "dan_u3_t1",
          title: "Pivot Tables, 4 Drop Zones, Slicers & Dashboards",
          badges: ["imp", "repeat"],
          marks: 4,
          analogy: "A Pivot Table is a magic summary machine; Slicers are its big clickable remote-control buttons.",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="20" width="76" height="55" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="48" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">Filters</text>
            <rect x="98" y="20" width="76" height="55" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="136" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Columns</text>
            <rect x="186" y="20" width="76" height="55" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="224" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Rows</text>
            <rect x="274" y="20" width="76" height="55" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="312" y="51" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Values</text>
          </svg>`,
          bullets: [
            "4 Pivot Table Drop Zones: Filters, Columns, Rows, Sum Values.",
            "Slicers: Visual filter buttons; Report Connections link 1 Slicer to multiple Pivot Tables.",
            "Date/Number Grouping: Right-click cell -> Group -> choose Months/Quarters/Step."
          ],
          tip: "Always name all 4 Pivot Table drop zones.",
          video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U4",
      num: 4,
      title: "Data Visualization (Excel Charts)",
      marks: 12,
      topics: [
        {
          id: "dan_u4_t1",
          title: "Chart Area vs Plot Area, Slice Explosion & Non-Adjacent Cells",
          badges: ["imp"],
          marks: 4,
          analogy: "Chart Area is the whole photo frame (including title & legend); Plot Area is just the photo inside.",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="10" width="320" height="75" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
            <text x="180" y="26" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">Chart Area (Outer Container + Title/Legend)</text>
            <rect x="65" y="34" width="230" height="42" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
            <text x="180" y="59" text-anchor="middle" font-size="9" font-weight="700" fill="#0c4a6e">Plot Area (Bars / Lines / Gridlines)</text>
          </svg>`,
          bullets: [
            "4 Common Excel Charts: Column, Bar, Line, Pie.",
            "Pie Slice Explosion: Pulls a slice outward by 10-20% to highlight it.",
            "Non-Adjacent Cells: Hold the Ctrl key while selecting separate columns."
          ],
          tip: "Remember: Hold Ctrl key for non-adjacent cell selection.",
          video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    },
    {
      id: "U5",
      num: 5,
      title: "Data Visualization using Python (Matplotlib)",
      marks: 14,
      topics: [
        {
          id: "dan_u5_t1",
          title: "Pyplot Plots, Axis Limits, Ticks & High-Res Savefig",
          badges: ["imp", "fav"],
          marks: 4,
          analogy: "plt.savefig() is taking a photo of your drawing — you MUST take the photo BEFORE plt.show() clears the whiteboard!",
          svg: `<svg viewBox="0 0 360 95" width="100%" height="95" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="22" width="102" height="50" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
            <text x="63" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">plt.plot/bar</text>
            <text x="63" y="61" text-anchor="middle" font-size="8" fill="#5b21b6">Draw Data</text>
            <rect x="129" y="22" width="102" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="180" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">plt.savefig</text>
            <text x="180" y="61" text-anchor="middle" font-size="8" fill="#92400e">dpi=300 (BEFORE)</text>
            <rect x="246" y="22" width="102" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="297" y="45" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">plt.show()</text>
            <text x="297" y="61" text-anchor="middle" font-size="8" fill="#166534">Display</text>
          </svg>`,
          bullets: [
            "Core Plots: plt.plot() (Line), plt.bar() (Bar), plt.hist() (Histogram), plt.scatter() (Scatter).",
            "Axis Customization: plt.xlim(min, max), plt.ylim(min, max), plt.xticks(ticks, labels).",
            "High-Res Export: plt.savefig('out.png', dpi=300, bbox_inches='tight') BEFORE plt.show()."
          ],
          tip: "Always call plt.savefig() before plt.show() to avoid a blank image.",
          video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" }
        }
      ]
    }
  ],

  imps: [
    { id: "dan_imp1", unit: "U1", marks: 4, tags: ["Super 30"], question: "Explain 5 Types of Analytics.", answer: ["Descriptive (What happened?), Diagnostic (Why?), Predictive (What will happen?), Prescriptive (What action?), Cognitive (AI/ML)."], topicId: "dan_u1_t1", video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "dan_imp2", unit: "U1", marks: 4, tags: ["Super 30", "PYQ"], question: "Describe the 6-Phase Data Analytics Life Cycle.", answer: ["1. Discovery -> 2. Data Preparation -> 3. Model Planning -> 4. Model Building -> 5. Communicate Results -> 6. Operationalize."], topicId: "dan_u1_t1", video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "dan_imp3", unit: "U1", marks: 4, tags: ["Super 30"], question: "Explain Central Limit Theorem (CLT) and 4 Measurement Scales.", answer: ["CLT: For n >= 30, sampling distribution of sample means approaches Normal Distribution (mean=mu, SE=sigma/sqrt(n)).", "Scales: Nominal, Ordinal, Interval, Ratio."], topicId: "dan_u1_t2", video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "dan_imp4", unit: "U2", marks: 4, tags: ["Super 30", "PYQ"], question: "Explain IQR Outlier Fences & Boxplot.", answer: ["IQR = Q3 - Q1.", "Lower Fence = Q1 - 1.5 * IQR; Upper Fence = Q3 + 1.5 * IQR.", "Values outside fences are outliers."], topicId: "dan_u2_t2", video: { url: "https://www.youtube.com/watch?v=4T8k1ZLhYbA", label: "Exact Topic Lecture", match: "exact" } },
    { id: "dan_imp5", unit: "U2", marks: 6, tags: ["Super 30"], question: "Explain Chi-Square Test of Independence.", answer: ["chi^2 = Sum((O - E)^2 / E).", "E = (Row Total * Col Total) / Grand Total.", "df = (r - 1)(c - 1)."], topicId: "dan_u2_t3", video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "dan_imp6", unit: "U3", marks: 4, tags: ["Super 30"], question: "Name the 4 drop zones of a Pivot Table & explain Slicers.", answer: ["4 Drop Zones: Filters, Columns, Rows, Sum Values.", "Slicers: Visual filter buttons; Report Connections link one Slicer to multiple Pivot Tables."], topicId: "dan_u3_t1", video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "dan_imp7", unit: "U4", marks: 4, tags: ["Super 30"], question: "Differentiate Plot Area vs Chart Area & explain Pie Slice Explosion.", answer: ["Chart Area: Outer container including title & legend.", "Plot Area: Inner coordinate plane with bars/lines.", "Slice Explosion: Pulls slice outward to highlight it."], topicId: "dan_u4_t1", video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
    { id: "dan_imp8", unit: "U5", marks: 4, tags: ["Super 30"], question: "Explain how to save a Matplotlib plot in PNG with high resolution.", answer: ["Use plt.savefig('filename.png', dpi=300, bbox_inches='tight').", "Must be called BEFORE plt.show()."], code: "plt.savefig('chart.png', dpi=300, bbox_inches='tight')\nplt.show()", topicId: "dan_u5_t1", video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } }
  ],

  papers: [
    {
      id: "dan_s26",
      type: "pyq",
      title: "MSBTE Summer 2026 (Actual PYQ)",
      subtitle: "Official Model Solution Paper • 315326",
      questions: [
        { id: "dan_s26_q1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U1", topicId: "dan_u1_t1", prompt: "Define Data Analytics. State any two importance.", answer: ["Examining, cleaning, transforming, and modeling raw data to discover patterns.", "Importance: Informed decision-making, operational efficiency."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_s26_q1b", qGroup: "Q.1", label: "Q.1 (b)", marks: 2, unit: "U4", topicId: "dan_u4_t1", prompt: "Give the steps to create a chart using Chart Wizards / Insert Chart.", answer: ["1. Select data range -> 2. Insert tab -> 3. Charts group -> 4. Pick sub-type -> 5. Customize titles/labels."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_s26_q1c", qGroup: "Q.1", label: "Q.1 (c)", marks: 2, unit: "U5", topicId: "dan_u5_t1", prompt: "List any four types of plots in Matplotlib.", answer: ["Line Plot (plt.plot), Bar Chart (plt.bar), Histogram (plt.hist), Scatter Plot (plt.scatter)."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_s26_q1d", qGroup: "Q.1", label: "Q.1 (d)", marks: 2, unit: "U2", topicId: "dan_u2_t1", prompt: "Define Skewness and Kurtosis.", answer: ["Skewness: Asymmetry of distribution around peak.", "Kurtosis: Peakedness or flatness relative to normal curve."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_s26_q1e", qGroup: "Q.1", label: "Q.1 (e)", marks: 2, unit: "U1", topicId: "dan_u1_t2", prompt: "Give data types in Data Analytics.", answer: ["Structural: Structured, Semi-Structured, Unstructured.", "Measurement: Nominal, Ordinal, Interval, Ratio."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_s26_q1f", qGroup: "Q.1", label: "Q.1 (f)", marks: 2, unit: "U5", topicId: "dan_u5_t1", prompt: "State the role of plt.title() and plt.legend() in Matplotlib.", answer: ["plt.title(): Adds heading at top of plot.", "plt.legend(): Maps colors/markers to dataset labels."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_s26_q2a", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U1", topicId: "dan_u1_t1", prompt: "Describe the life cycle of Data Analytics in detail with a neat diagram.", answer: ["6 Phases: Discovery -> Data Prep -> Model Planning -> Model Building -> Communicate Results -> Operationalize."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "dan_w25",
      type: "pyq",
      title: "MSBTE Winter 2025 (Actual PYQ)",
      subtitle: "Official Model Answer Paper • 315326",
      questions: [
        { id: "dan_w25_q1a", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U1", topicId: "dan_u1_t1", prompt: "Define Data Analytics.", answer: ["Process of examining, cleaning, transforming, and modeling raw data to discover patterns and support decisions."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_w25_q1b", qGroup: "Q.1", label: "Q.1 (b)", marks: 2, unit: "U2", topicId: "dan_u1_t2", prompt: "State the Central Limit Theorem.", answer: ["For n >= 30, sampling distribution of sample mean approaches Normal Distribution with mean mu and SE = sigma/sqrt(n)."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_w25_q1d", qGroup: "Q.1", label: "Q.1 (d)", marks: 2, unit: "U3", topicId: "dan_u3_t1", prompt: "Define a slicer in Excel.", answer: ["Visual, interactive filtering buttons for Pivot Tables/Charts; can link multiple tables via Report Connections."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_w25_q2b", qGroup: "Q.2", label: "Q.2 (b)", marks: 4, unit: "U2", topicId: "dan_u2_t2", prompt: "Construct a box plot for the dataset: {12, 15, 14, 10, 18, 20, 22}.", answer: ["Sorted: 10, 12, 14, 15, 18, 20, 22.", "Min=10, Q1=12, Q2=15, Q3=20, Max=22.", "IQR = 8; Lower Fence = 0, Upper Fence = 32 -> No outliers."], video: { url: "https://www.youtube.com/watch?v=4T8k1ZLhYbA", label: "Exact Topic Lecture", match: "exact" } },
        { id: "dan_w25_q2c", qGroup: "Q.2", label: "Q.2 (c)", marks: 4, unit: "U3", topicId: "dan_u3_t1", prompt: "Differentiate between Pivot Table and Pivot Chart (Any four points).", answer: ["Format: Tabular vs Graphical.", "Purpose: Detailed numbers vs Visual trends.", "Zones: Rows/Cols vs Axis/Legend."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "dan_p1",
      type: "practice",
      title: "Practice Paper 1 (Super 30 High-Yield)",
      subtitle: "70 Marks Model Paper • Focus on Unit II & V",
      questions: [
        { id: "dan_p1_q1", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U3", topicId: "dan_u3_t1", prompt: "Name the four drop zones of a Pivot Table.", answer: ["Filters, Columns, Rows, Sum Values."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_p1_q2", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U2", topicId: "dan_u2_t1", prompt: "Explain Mean, Median, Mode & Empirical Formula.", answer: ["Mean = Sum(x)/n; Median = middle value; Mode = most frequent; Empirical Mode = 3(Median) - 2(Mean)."], video: { url: "https://www.youtube.com/watch?v=3OUCx6E7MPA", label: "Exact Topic Lecture", match: "exact" } },
        { id: "dan_p1_q3", qGroup: "Q.3", label: "Q.3 (a)", marks: 4, unit: "U5", topicId: "dan_u5_t1", prompt: "Explain how to customize axis limits, ticks, and save PNG at 300 DPI in Matplotlib.", answer: ["plt.xlim(), plt.ylim(), plt.xticks(), plt.savefig('out.png', dpi=300) before plt.show()."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "dan_p2",
      type: "practice",
      title: "Practice Paper 2 (Numericals & Excel Focus)",
      subtitle: "70 Marks Model Paper • Boxplot, Chi-Square & Excel Dashboards",
      questions: [
        { id: "dan_p2_q1", qGroup: "Q.1", label: "Q.1 (a)", marks: 2, unit: "U4", topicId: "dan_u4_t1", prompt: "How do you select non-adjacent cells for an Excel chart?", answer: ["Hold down the Ctrl key while selecting separate columns/ranges."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_p2_q2", qGroup: "Q.2", label: "Q.2 (a)", marks: 6, unit: "U2", topicId: "dan_u2_t3", prompt: "Explain Chi-Square Test of Independence.", answer: ["chi^2 = Sum((O - E)^2 / E), E = (Row*Col)/Grand, df = (r-1)(c-1)."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    },
    {
      id: "dan_p3",
      type: "practice",
      title: "Practice Paper 3 (Full Revision)",
      subtitle: "70 Marks Model Paper • Measurement Scales, Regression & Matplotlib",
      questions: [
        { id: "dan_p3_q1", qGroup: "Q.1", label: "Q.1 (a)", marks: 4, unit: "U1", topicId: "dan_u1_t2", prompt: "List and explain the 4 levels of data measurement.", answer: ["Nominal (labels), Ordinal (ranked), Interval (arbitrary zero), Ratio (true zero)."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } },
        { id: "dan_p3_q2", qGroup: "Q.2", label: "Q.2 (a)", marks: 4, unit: "U2", topicId: "dan_u2_t3", prompt: "Explain Linear Regression Equations & Coefficients (byx, bxy).", answer: ["Y on X: (y - y_bar) = byx(x - x_bar); r = +/- sqrt(byx * bxy)."], video: { url: "https://www.youtube.com/watch?v=FyWgk8NDr5s", label: "Unit / Exam-Special Lecture", match: "unit" } }
      ]
    }
  ],

  quizzes: [
    {
      id: "dan_q1",
      unit: "ALL",
      title: "DAN Quick Diagnostic (All 5 Units)",
      questions: [
        { id: "dan_qz1", unit: "U1", topicId: "dan_u1_t2", q: "Which measurement scale has a true absolute zero?", options: ["Nominal", "Ordinal", "Interval", "Ratio"], ans: 3, explain: "Ratio scale has a true absolute zero (e.g., weight, height)." },
        { id: "dan_qz2", unit: "U2", topicId: "dan_u2_t1", q: "What is the Empirical Formula for Mode?", options: ["3(Mean) - 2(Median)", "3(Median) - 2(Mean)", "2(Median) - Mean", "Mean + Median"], ans: 1, explain: "Empirical Mode = 3(Median) - 2(Mean)." },
        { id: "dan_qz3", unit: "U2", topicId: "dan_u2_t2", q: "In a Boxplot, Upper Fence is:", options: ["Q3 + 1.5 * IQR", "Q3 - 1.5 * IQR", "Q1 + 1.5 * IQR", "Q3 + IQR"], ans: 0, explain: "Upper Fence = Q3 + 1.5 * IQR." },
        { id: "dan_qz4", unit: "U3", topicId: "dan_u3_t1", q: "Which feature links one Excel Slicer to multiple Pivot Tables?", options: ["Data Validation", "Report Connections", "Goal Seek", "VLOOKUP"], ans: 1, explain: "Report Connections links a Slicer to multiple Pivot Tables." },
        { id: "dan_qz5", unit: "U5", topicId: "dan_u5_t1", q: "In Matplotlib, plt.savefig() must be called:", options: ["After plt.show()", "Before plt.show()", "Inside plt.title()", "After plt.close()"], ans: 1, explain: "Call plt.savefig() BEFORE plt.show() so the canvas isn't cleared." }
      ]
    }
  ]
};
