/* ==========================================================================
   Sem 5 Calm Study — Interactive Visual Labs (1 Hands-On Sandbox Per Subject)
   Zero dependencies • Works 100% offline & on GitHub Pages
   ========================================================================== */
(function () {
  "use strict";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // --------------------------------------------------------------------------
  // 1. NLP Lab (315329): Live Text Preprocessing, Stemming & Bigram Visualizer
  // --------------------------------------------------------------------------
  function mountNLPLab(container) {
    const STOPWORDS = new Set(["the", "is", "in", "at", "of", "on", "a", "an", "and", "to", "for", "are", "was", "with", "it", "this", "that", "from"]);
    const LEMMA_DICT = {
      running: "run", runs: "run", ran: "run",
      studies: "study", studying: "study", studied: "study",
      better: "good", best: "good", worse: "bad",
      rains: "rain", raining: "rain", rained: "rain",
      chased: "chase", chasing: "chase", mice: "mouse",
      computers: "computer", processing: "process", languages: "language",
      models: "model", learning: "learn", tokens: "token", words: "word"
    };
    const PRESETS = [
      "The students are studying better NLP models in the rains!",
      "Running computers process human languages quickly and accurately",
      "The cat chased the mice on the mat"
    ];
    let text = PRESETS[0];

    function naiveStem(w) {
      if (w.endsWith("ing") && w.length > 5) return w.slice(0, -3);
      if (w.endsWith("ies") && w.length > 4) return w.slice(0, -2); // shows "studi" like Porter!
      if (w.endsWith("ed") && w.length > 4) return w.slice(0, -2);
      if (w.endsWith("ly") && w.length > 4) return w.slice(0, -2);
      if (w.endsWith("s") && w.length > 3 && !w.endsWith("ss")) return w.slice(0, -1);
      return w;
    }

    function renderLab() {
      const rawTokens = (text.toLowerCase().match(/[a-z]+/g) || []);
      const filtered = rawTokens.filter((w) => !STOPWORDS.has(w));
      const stems = filtered.map((w) => ({ orig: w, stem: naiveStem(w), lemma: LEMMA_DICT[w] || naiveStem(w) }));
      const bigrams = [];
      for (let i = 0; i < filtered.length - 1; i++) bigrams.push(`(${filtered[i]}, ${filtered[i + 1]})`);
      const bow = {};
      filtered.forEach((w) => { const k = LEMMA_DICT[w] || w; bow[k] = (bow[k] || 0) + 1; });

      container.innerHTML = `
        <div class="lab-shell">
          <div class="lab-head">
            <div>
              <span class="badge badge-imp">Interactive Lab • NLP (315329)</span>
              <h3>Live NLP Preprocessing &amp; N-Gram Workbench</h3>
              <p>Type any English sentence below and watch every exam pipeline stage animate live.</p>
            </div>
          </div>

          <div class="lab-presets">
            ${PRESETS.map((p, i) => `<button type="button" class="chip ${text === p ? "active" : ""}" data-nlp-pre="${i}">Preset ${i + 1}</button>`).join("")}
          </div>

          <input type="text" id="nlpLabInput" class="lab-input" value="${esc(text)}" placeholder="Type a sentence to tokenize..." aria-label="Sentence for NLP lab">

          <div class="lab-stage-grid">
            <div class="lab-stage-box">
              <div class="lab-stage-title">Step 1: Tokenization + Stopword Highlight (${rawTokens.length} tokens)</div>
              <div class="token-cloud">
                ${rawTokens.map((w) => `<span class="tok-chip ${STOPWORDS.has(w) ? "tok-stop" : "tok-keep"}">${esc(w)}${STOPWORDS.has(w) ? " ✕" : ""}</span>`).join("") || `<span class="subtle-hint">Type words above...</span>`}
              </div>
              <small class="subtle-hint">Red crossed words are stopwords (the, in, are, on) removed to save memory.</small>
            </div>

            <div class="lab-stage-box">
              <div class="lab-stage-title">Step 2: Stemming vs Lemmatization (MSBTE 100% Repeat!)</div>
              <div class="mini-table-wrap">
                <table class="mini-table">
                  <thead><tr><th>Word</th><th>Stem (Fast Chop)</th><th>Lemma (Dictionary Root)</th></tr></thead>
                  <tbody>
                    ${stems.slice(0, 7).map((s) => `
                      <tr>
                        <td><strong>${esc(s.orig)}</strong></td>
                        <td><span class="code-pill amber">${esc(s.stem)}</span></td>
                        <td><span class="code-pill green">${esc(s.lemma)}</span></td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="lab-stage-box">
              <div class="lab-stage-title">Step 3: Bigrams (N=2) &amp; Bag-of-Words Counts</div>
              <div class="token-cloud" style="margin-bottom:10px;">
                ${bigrams.slice(0, 8).map((b) => `<span class="tok-chip tok-ngram">${esc(b)}</span>`).join("") || `<span class="subtle-hint">Need 2+ kept words</span>`}
              </div>
              <div class="token-cloud">
                ${Object.entries(bow).map(([k, v]) => `<span class="tok-chip tok-bow">${esc(k)}: <strong>${v}</strong></span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      `;

      const inp = container.querySelector("#nlpLabInput");
      inp.addEventListener("input", (e) => {
        text = e.target.value;
        const pos = e.target.selectionStart;
        renderLab();
        const nextInp = container.querySelector("#nlpLabInput");
        if (nextInp) { nextInp.focus(); try { nextInp.setSelectionRange(pos, pos); } catch (_) {} }
      });
      container.querySelectorAll("[data-nlp-pre]").forEach((b) => b.addEventListener("click", () => {
        text = PRESETS[parseInt(b.dataset.nlpPre, 10)];
        renderLab();
      }));
    }
    renderLab();
  }

  // --------------------------------------------------------------------------
  // 2. DAN Lab (315326): Interactive Outlier / IQR Boxplot & Linear Regression
  // --------------------------------------------------------------------------
  function mountDANLab(container) {
    let vals = [18, 26, 32, 38, 44, 48, 52, 58, 64, 96];

    function quantile(sorted, q) {
      const pos = (sorted.length - 1) * q;
      const base = Math.floor(pos);
      const rest = pos - base;
      return sorted[base + 1] !== undefined ? sorted[base] + rest * (sorted[base + 1] - sorted[base]) : sorted[base];
    }

    function renderLab() {
      const s = vals.slice().sort((a, b) => a - b);
      const mean = s.reduce((a, b) => a + b, 0) / s.length;
      const q1 = quantile(s, 0.25);
      const med = quantile(s, 0.5);
      const q3 = quantile(s, 0.75);
      const iqr = q3 - q1;
      const lf = q1 - 1.5 * iqr;
      const uf = q3 + 1.5 * iqr;
      const outliers = s.filter((v) => v < lf || v > uf);
      const nonOut = s.filter((v) => v >= lf && v <= uf);
      const wMin = nonOut.length ? nonOut[0] : s[0];
      const wMax = nonOut.length ? nonOut[nonOut.length - 1] : s[s.length - 1];

      const mapX = (v) => 30 + (Math.max(0, Math.min(110, v)) / 110) * 540;

      container.innerHTML = `
        <div class="lab-shell">
          <div class="lab-head">
            <div>
              <span class="badge badge-imp">Interactive Lab • DAN (315326)</span>
              <h3>Live 5-Number Summary, IQR &amp; Outlier Detector</h3>
              <p>Drag the Outlier Slider or add/reset numbers to watch Q1, Median, Q3, IQR, and Outlier Fences recalculate live.</p>
            </div>
          </div>

          <div class="lab-controls-row">
            <label class="lab-slider-wrap">
              <span>Test Extreme Value (Last Point): <strong>${vals[vals.length - 1]}</strong></span>
              <input type="range" id="danOutlierSlider" min="5" max="110" value="${vals[vals.length - 1]}">
            </label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" id="danAddRandBtn">+ Add Random Point</button>
              <button type="button" class="btn btn-sm btn-ghost" id="danResetBtn">Reset</button>
            </div>
          </div>

          <div class="lab-svg-canvas">
            <svg viewBox="0 0 600 165" class="diagram-svg" aria-label="Interactive Boxplot">
              <line x1="30" y1="128" x2="570" y2="128" stroke="#94a3b8" stroke-width="2"/>
              ${[0, 20, 40, 60, 80, 100].map((v) => `
                <line x1="${mapX(v)}" y1="123" x2="${mapX(v)}" y2="133" stroke="#94a3b8" stroke-width="1.5"/>
                <text x="${mapX(v)}" y="148" text-anchor="middle" font-size="11" fill="#64748b">${v}</text>
              `).join("")}
              <!-- Whiskers -->
              <line x1="${mapX(wMin)}" y1="68" x2="${mapX(q1)}" y2="68" stroke="#0284c7" stroke-width="3"/>
              <line x1="${mapX(wMin)}" y1="50" x2="${mapX(wMin)}" y2="86" stroke="#0284c7" stroke-width="3"/>
              <line x1="${mapX(q3)}" y1="68" x2="${mapX(wMax)}" y2="68" stroke="#0284c7" stroke-width="3"/>
              <line x1="${mapX(wMax)}" y1="50" x2="${mapX(wMax)}" y2="86" stroke="#0284c7" stroke-width="3"/>
              <!-- IQR Box -->
              <rect x="${mapX(q1)}" y="40" width="${Math.max(4, mapX(q3) - mapX(q1))}" height="56" rx="6" fill="rgba(59,91,219,0.22)" stroke="#3b5bdb" stroke-width="2.5"/>
              <line x1="${mapX(med)}" y1="40" x2="${mapX(med)}" y2="96" stroke="#d97706" stroke-width="4"/>
              <text x="${mapX(med)}" y="29" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">Med=${med.toFixed(1)}</text>
              <!-- Fences -->
              ${uf <= 110 ? `<line x1="${mapX(uf)}" y1="22" x2="${mapX(uf)}" y2="112" stroke="#ef4444" stroke-dasharray="4 4" stroke-width="2"/><text x="${mapX(uf)}" y="15" text-anchor="middle" font-size="10" fill="#ef4444">Upper Fence (${uf.toFixed(1)})</text>` : ""}
              ${lf >= 0 ? `<line x1="${mapX(lf)}" y1="22" x2="${mapX(lf)}" y2="112" stroke="#ef4444" stroke-dasharray="4 4" stroke-width="2"/>` : ""}
              <!-- Points -->
              ${s.map((v) => {
                const isOut = v < lf || v > uf;
                return `<circle cx="${mapX(v)}" cy="${isOut ? 68 : 112}" r="${isOut ? 7 : 4.5}" fill="${isOut ? "#ef4444" : "#0f9d6e"}" stroke="#fff" stroke-width="1.5"/>`;
              }).join("")}
            </svg>
          </div>

          <div class="stat-row" style="margin-top:12px;">
            <div class="stat-box"><strong>${mean.toFixed(1)}</strong><span>Mean</span></div>
            <div class="stat-box"><strong style="color:var(--primary);">${q1.toFixed(1)} / ${q3.toFixed(1)}</strong><span>Q1 / Q3</span></div>
            <div class="stat-box"><strong style="color:var(--success);">${iqr.toFixed(1)}</strong><span>IQR (Q3−Q1)</span></div>
            <div class="stat-box"><strong style="color:${outliers.length ? "var(--danger)" : "var(--success)"};">${outliers.length ? outliers.join(", ") : "None"}</strong><span>Outliers Flagged</span></div>
          </div>
        </div>
      `;

      container.querySelector("#danOutlierSlider").addEventListener("input", (e) => {
        vals[vals.length - 1] = parseInt(e.target.value, 10);
        renderLab();
      });
      container.querySelector("#danAddRandBtn").addEventListener("click", () => {
        if (vals.length < 16) vals.splice(vals.length - 1, 0, Math.floor(20 + Math.random() * 55));
        renderLab();
      });
      container.querySelector("#danResetBtn").addEventListener("click", () => {
        vals = [18, 26, 32, 38, 44, 48, 52, 58, 64, 96];
        renderLab();
      });
    }
    renderLab();
  }

  // --------------------------------------------------------------------------
  // 3. ACN Lab (315321): Live IPv4 Subnetting & CIDR Bit-Mask Visualizer
  // --------------------------------------------------------------------------
  function mountACNLab(container) {
    let cidr = 26;

    function renderLab() {
      const borrowed = cidr - 24;
      const hostBits = 32 - cidr;
      const subnets = Math.pow(2, borrowed);
      const blockSize = Math.pow(2, hostBits);
      const usableHosts = Math.max(0, blockSize - 2);
      const lastOctetMask = 256 - blockSize;
      const maskStr = `255.255.255.${lastOctetMask}`;

      const bits = [];
      for (let i = 0; i < 32; i++) {
        let cls = "bit-net", label = "N";
        if (i >= 24 && i < cidr) { cls = "bit-sub"; label = "S"; }
        else if (i >= cidr) { cls = "bit-host"; label = "H"; }
        bits.push({ i, cls, label });
      }

      const previewSubnets = [];
      for (let s = 0; s < Math.min(4, subnets); s++) {
        const start = s * blockSize;
        const end = start + blockSize - 1;
        previewSubnets.push({
          num: s + 1,
          net: `192.168.1.${start}`,
          first: `192.168.1.${start + 1}`,
          last: `192.168.1.${end - 1}`,
          bcast: `192.168.1.${end}`
        });
      }

      container.innerHTML = `
        <div class="lab-shell">
          <div class="lab-head">
            <div>
              <span class="badge badge-imp">Interactive Lab • ACN (315321)</span>
              <h3>Live IPv4 Subnetting &amp; CIDR Bit-Mask Visualizer</h3>
              <p>Slide CIDR prefix for <code>192.168.1.0/${cidr}</code> and see Network, Subnet, and Host bits update in real time.</p>
            </div>
          </div>

          <div class="lab-controls-row">
            <label class="lab-slider-wrap">
              <span>CIDR Prefix: <strong>/${cidr}</strong> &nbsp;•&nbsp; Subnet Mask: <code>${maskStr}</code></span>
              <input type="range" id="acnCidrSlider" min="24" max="30" value="${cidr}">
            </label>
          </div>

          <div class="bit-strip-wrap">
            <div class="bit-legend">
              <span class="bit-leg"><i class="bit-swatch bit-net"></i> Network (24b)</span>
              <span class="bit-leg"><i class="bit-swatch bit-sub"></i> Borrowed Subnet (${borrowed}b)</span>
              <span class="bit-leg"><i class="bit-swatch bit-host"></i> Host Bits (${hostBits}b)</span>
            </div>
            <div class="bit-strip">
              ${bits.map((b) => `<span class="bit-cell ${b.cls} ${b.i > 0 && b.i % 8 === 0 ? "bit-oct-gap" : ""}">${b.label}</span>`).join("")}
            </div>
          </div>

          <div class="stat-row">
            <div class="stat-box"><strong style="color:var(--primary);">${subnets}</strong><span>Total Subnets (2^${borrowed})</span></div>
            <div class="stat-box"><strong style="color:var(--success);">${usableHosts}</strong><span>Usable Hosts (2^${hostBits} − 2)</span></div>
            <div class="stat-box"><strong style="color:var(--warn);">${blockSize}</strong><span>Block Size (Jump)</span></div>
          </div>

          <div class="mini-table-wrap" style="margin-top:12px;">
            <table class="mini-table">
              <thead><tr><th>Subnet</th><th>Network ID</th><th>Usable Host Range</th><th>Broadcast ID</th></tr></thead>
              <tbody>
                ${previewSubnets.map((r) => `
                  <tr>
                    <td><strong>#${r.num}</strong></td>
                    <td><code>${r.net}</code></td>
                    <td><code>${r.first} — ${r.last}</code></td>
                    <td><code>${r.bcast}</code></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
            ${subnets > 4 ? `<small class="subtle-hint">Showing first 4 of ${subnets} total subnets.</small>` : ""}
          </div>
        </div>
      `;

      container.querySelector("#acnCidrSlider").addEventListener("input", (e) => {
        cidr = parseInt(e.target.value, 10);
        renderLab();
      });
    }
    renderLab();
  }

  // --------------------------------------------------------------------------
  // 4. ADBMS Lab (315324): Interactive Transaction State & ACID Simulator
  // --------------------------------------------------------------------------
  function mountADBMSLab(container) {
    let txState = "Active";
    let balA = 1000, balB = 500;
    let tempA = 1000, tempB = 500;
    let log = ["BEGIN TX: Transfer ₹300 from Account A (₹1000) → Account B (₹500)."];

    function renderLab() {
      const states = [
        { id: "Active", x: 70, y: 78, col: "#3b5bdb" },
        { id: "Partially Committed", x: 245, y: 36, col: "#0284c7" },
        { id: "Committed", x: 475, y: 36, col: "#0f9d6e" },
        { id: "Failed", x: 245, y: 120, col: "#d64545" },
        { id: "Aborted", x: 475, y: 120, col: "#c77700" }
      ];

      container.innerHTML = `
        <div class="lab-shell">
          <div class="lab-head">
            <div>
              <span class="badge badge-imp">Interactive Lab • ADBMS (315324)</span>
              <h3>Live ACID Transaction State Machine</h3>
              <p>Step through a real ₹300 bank transfer — trigger Commit or a Power Crash to watch Atomicity &amp; Durability in action!</p>
            </div>
          </div>

          <div class="lab-svg-canvas">
            <svg viewBox="0 0 560 155" class="diagram-svg" aria-label="Transaction State Machine">
              <line x1="125" y1="68" x2="178" y2="42" stroke="#94a3b8" stroke-width="2"/>
              <line x1="318" y1="36" x2="412" y2="36" stroke="#0f9d6e" stroke-width="2"/>
              <line x1="125" y1="88" x2="188" y2="116" stroke="#d64545" stroke-width="2"/>
              <line x1="245" y1="58" x2="245" y2="98" stroke="#d64545" stroke-width="2"/>
              <line x1="305" y1="120" x2="412" y2="120" stroke="#c77700" stroke-width="2"/>
              ${states.map((st) => {
                const active = txState === st.id;
                const w = st.id.length > 10 ? 142 : 112;
                return `
                  <rect x="${st.x - w / 2}" y="${st.y - 20}" width="${w}" height="40" rx="10"
                    fill="${active ? st.col : "var(--surface-soft)"}" stroke="${st.col}" stroke-width="${active ? 3 : 1.8}"/>
                  <text x="${st.x}" y="${st.y + 4}" text-anchor="middle" font-size="11.5" font-weight="700"
                    fill="${active ? "#ffffff" : "var(--text)"}">${st.id}</text>
                `;
              }).join("")}
            </svg>
          </div>

          <div class="lab-controls-row" style="margin-top:12px;">
            <button type="button" class="btn btn-sm btn-primary" id="txStepExec" ${txState !== "Active" ? "disabled" : ""}>1. Execute Debit &amp; Credit</button>
            <button type="button" class="btn btn-sm" id="txStepCommit" ${txState !== "Partially Committed" ? "disabled" : ""}>2. Flush to Disk (Commit)</button>
            <button type="button" class="btn btn-sm btn-soft-danger" id="txStepFail" ${(txState !== "Active" && txState !== "Partially Committed") ? "disabled" : ""}>⚡ Simulate Power Crash</button>
            <button type="button" class="btn btn-sm" id="txStepAbort" ${txState !== "Failed" ? "disabled" : ""}>↩ Rollback (Abort)</button>
            <button type="button" class="btn btn-sm btn-ghost" id="txReset">↻ New Tx</button>
          </div>

          <div class="stat-row">
            <div class="stat-box"><strong>${txState}</strong><span>Current State</span></div>
            <div class="stat-box"><strong style="color:var(--primary);">A: ₹${tempA} / B: ₹${tempB}</strong><span>In-Memory Buffer</span></div>
            <div class="stat-box"><strong style="color:var(--success);">A: ₹${balA} / B: ₹${balB}</strong><span>Permanent Disk DB</span></div>
          </div>

          <div class="lab-log">
            ${log.slice(-3).map((l) => `<div>› ${esc(l)}</div>`).join("")}
          </div>
        </div>
      `;

      container.querySelector("#txStepExec").addEventListener("click", () => {
        tempA = balA - 300; tempB = balB + 300; txState = "Partially Committed";
        log.push("Executed in RAM buffer (A=₹" + tempA + ", B=₹" + tempB + "). Waiting for disk commit...");
        renderLab();
      });
      container.querySelector("#txStepCommit").addEventListener("click", () => {
        balA = tempA; balB = tempB; txState = "Committed";
        log.push("COMMITTED! Changes written permanently to disk (Durability guaranteed).");
        renderLab();
      });
      container.querySelector("#txStepFail").addEventListener("click", () => {
        txState = "Failed";
        log.push("CRASH! System failed before commit. Entering Failed state — disk still untouched.");
        renderLab();
      });
      container.querySelector("#txStepAbort").addEventListener("click", () => {
        tempA = balA; tempB = balB; txState = "Aborted";
        log.push("ABORTED & ROLLED BACK! Atomicity restored A=₹" + balA + ", B=₹" + balB + " (no lost money!).");
        renderLab();
      });
      container.querySelector("#txReset").addEventListener("click", () => {
        txState = "Active"; balA = 1000; balB = 500; tempA = 1000; tempB = 500;
        log = ["BEGIN TX: Transfer ₹300 from Account A (₹1000) → Account B (₹500)."];
        renderLab();
      });
    }
    renderLab();
  }

  // --------------------------------------------------------------------------
  // 5. CLC Lab (315325): Cloud Service Stack + Live Auto-Scaling Simulator
  // --------------------------------------------------------------------------
  function mountCLCLab(container) {
    let model = "PaaS";
    let users = 240;
    const LAYERS = ["Applications & Data", "Runtime & Middleware", "Operating System", "Virtualization (Hypervisor)", "Servers, Storage & Network"];
    const CLOUD_OWNED = { "On-Prem": 0, IaaS: 2, PaaS: 4, SaaS: 5 };
    const EXAMPLES = {
      "On-Prem": "College Server Room — You buy, cool, patch, and manage all 5 layers.",
      IaaS: "AWS EC2 / Azure VM — Cloud owns hardware & hypervisor; you manage OS & App.",
      PaaS: "Google App Engine / Heroku — You ONLY write code & data; cloud handles OS & scaling!",
      SaaS: "Gmail / Google Docs — Zero setup! Just open browser and use."
    };

    function renderLab() {
      const owned = CLOUD_OWNED[model];
      const vmsNeeded = Math.max(1, Math.min(6, Math.ceil(users / 120)));
      const loadPerVm = Math.round((users / (vmsNeeded * 120)) * 100);

      container.innerHTML = `
        <div class="lab-shell">
          <div class="lab-head">
            <div>
              <span class="badge badge-imp">Interactive Lab • CLC (315325)</span>
              <h3>Cloud Stack Explorer &amp; Elastic Auto-Scaler</h3>
              <p>Click a service model to inspect responsibility layers, then slide traffic to watch Cloud Elasticity spin up VMs!</p>
            </div>
          </div>

          <div class="lab-stage-grid">
            <div class="lab-stage-box">
              <div class="lab-stage-title">1. IaaS vs PaaS vs SaaS Responsibility Stack</div>
              <div class="lab-presets" style="margin-bottom:10px;">
                ${["On-Prem", "IaaS", "PaaS", "SaaS"].map((m) => `<button type="button" class="chip ${model === m ? "active" : ""}" data-clc-m="${m}">${m}</button>`).join("")}
              </div>
              <div class="cloud-stack">
                ${LAYERS.map((lname, idx) => {
                  const fromBottom = LAYERS.length - 1 - idx;
                  const isCloud = fromBottom < owned;
                  return `<div class="stack-layer ${isCloud ? "layer-cloud" : "layer-user"}"><span>${lname}</span><strong>${isCloud ? "☁️ Cloud Provider" : "👤 You Manage"}</strong></div>`;
                }).join("")}
              </div>
              <small class="subtle-hint" style="display:block;margin-top:8px;">${esc(EXAMPLES[model])}</small>
            </div>

            <div class="lab-stage-box">
              <div class="lab-stage-title">2. Rapid Elasticity &amp; Load Balancer Live Demo</div>
              <label class="lab-slider-wrap">
                <span>Live Active Users: <strong>${users} users/sec</strong></span>
                <input type="range" id="clcTrafficSlider" min="40" max="700" step="20" value="${users}">
              </label>
              <div class="vm-rack">
                ${Array.from({ length: 6 }).map((_, i) => {
                  const on = i < vmsNeeded;
                  return `<div class="vm-node ${on ? "vm-on" : "vm-off"}"><strong>VM ${i + 1}</strong><span>${on ? `${loadPerVm}% CPU` : "Standby"}</span></div>`;
                }).join("")}
              </div>
              <small class="subtle-hint">Pay-as-you-go: Only <strong>${vmsNeeded}</strong> VM instance(s) billed right now (Auto-scales up/down with traffic!).</small>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-clc-m]").forEach((b) => b.addEventListener("click", () => {
        model = b.dataset.clcM;
        renderLab();
      }));
      container.querySelector("#clcTrafficSlider").addEventListener("input", (e) => {
        users = parseInt(e.target.value, 10);
        renderLab();
      });
    }
    renderLab();
  }

  // --------------------------------------------------------------------------
  // 6. AMA Lab (315330): Live Bayes' Theorem Visual Calculator (Super 25 Exact!)
  // --------------------------------------------------------------------------
  function mountAMALab(container) {
    let prior = 1;       // % (0.01)
    let sens = 90;       // % P(Pos|D)
    let fpr = 5;         // % P(Pos|¬D)
    let labelA = "Disease", labelB = "Positive Test";

    function renderLab() {
      const pA = prior / 100;
      const pNotA = 1 - pA;
      const pBA = sens / 100;
      const pBNotA = fpr / 100;
      const tp = pBA * pA;
      const fp = pBNotA * pNotA;
      const totalPos = tp + fp;
      const posterior = totalPos > 0 ? (tp / totalPos) * 100 : 0;

      // 100-dot intuitive breakdown out of 1000 people scaled to 100 dots for visual clarity
      const tpDots = Math.max(tp > 0 ? 1 : 0, Math.round(tp * 100));
      const fpDots = Math.round(fp * 100);

      container.innerHTML = `
        <div class="lab-shell">
          <div class="lab-head">
            <div>
              <span class="badge badge-imp">Interactive Lab • AMA (315330)</span>
              <h3>Live Bayes' Theorem Simulator (Exact Super 25 Numericals!)</h3>
              <p>Load the Medical Diagnosis (15.38%) or Spam Email (63%) preset, or drag sliders to see why Prior Probability matters.</p>
            </div>
          </div>

          <div class="lab-presets">
            <button type="button" class="chip ${labelA === "Disease" ? "active" : ""}" id="amaPreMed">🩺 Medical Test (15.38%)</button>
            <button type="button" class="chip ${labelA === "Spam" ? "active" : ""}" id="amaPreSpam">📧 Spam "free" (63.16%)</button>
          </div>

          <div class="lab-stage-grid">
            <div class="lab-stage-box">
              <label class="lab-slider-wrap">
                <span>Prior P(${esc(labelA)}): <strong>${(pA).toFixed(2)} (${prior}%)</strong></span>
                <input type="range" id="amaPrior" min="1" max="60" value="${prior}">
              </label>
              <label class="lab-slider-wrap" style="margin-top:10px;">
                <span>Likelihood P(${esc(labelB)} | ${esc(labelA)}): <strong>${(pBA).toFixed(2)} (${sens}%)</strong></span>
                <input type="range" id="amaSens" min="10" max="99" value="${sens}">
              </label>
              <label class="lab-slider-wrap" style="margin-top:10px;">
                <span>False Positive P(${esc(labelB)} | ¬${esc(labelA)}): <strong>${(pBNotA).toFixed(2)} (${fpr}%)</strong></span>
                <input type="range" id="amaFpr" min="1" max="50" value="${fpr}">
              </label>
            </div>

            <div class="lab-stage-box">
              <div class="lab-stage-title">Step-by-Step Exam Formula Solution</div>
              <div class="bayes-steps">
                <div><strong>Step 1 — True Positive:</strong> ${pBA.toFixed(2)} × ${pA.toFixed(2)} = <code>${tp.toFixed(4)}</code></div>
                <div><strong>Step 2 — False Positive:</strong> ${pBNotA.toFixed(2)} × ${pNotA.toFixed(2)} = <code>${fp.toFixed(4)}</code></div>
                <div><strong>Step 3 — Total Evidence P(${esc(labelB)}):</strong> <code>${totalPos.toFixed(4)}</code></div>
                <div class="bayes-result">
                  P(${esc(labelA)} | ${esc(labelB)}) = ${tp.toFixed(4)} / ${totalPos.toFixed(4)} = <strong>${posterior.toFixed(2)}%</strong>
                </div>
              </div>
              <div class="dot-grid" title="Out of 100 cases: Green=True Positive, Red=False Positive">
                ${Array.from({ length: 100 }).map((_, i) => {
                  let cls = "dot-neg";
                  if (i < tpDots) cls = "dot-tp";
                  else if (i < tpDots + fpDots) cls = "dot-fp";
                  return `<span class="prob-dot ${cls}"></span>`;
                }).join("")}
              </div>
              <small class="subtle-hint">Green dots = Real positives (${tpDots}) • Red dots = False alarms (${fpDots}) • Notice how rare priors create more red alarms!</small>
            </div>
          </div>
        </div>
      `;

      container.querySelector("#amaPreMed").addEventListener("click", () => {
        prior = 1; sens = 90; fpr = 5; labelA = "Disease"; labelB = "Positive";
        renderLab();
      });
      container.querySelector("#amaPreSpam").addEventListener("click", () => {
        prior = 30; sens = 40; fpr = 10; labelA = "Spam"; labelB = '"free"';
        renderLab();
      });
      container.querySelector("#amaPrior").addEventListener("input", (e) => { prior = parseInt(e.target.value, 10); renderLab(); });
      container.querySelector("#amaSens").addEventListener("input", (e) => { sens = parseInt(e.target.value, 10); renderLab(); });
      container.querySelector("#amaFpr").addEventListener("input", (e) => { fpr = parseInt(e.target.value, 10); renderLab(); });
    }
    renderLab();
  }

  window.MSBTE_LABS = {
    mount(subjectCode, container) {
      if (!container) return;
      switch (subjectCode) {
        case "315329": mountNLPLab(container); break;
        case "315326": mountDANLab(container); break;
        case "315321": mountACNLab(container); break;
        case "315324": mountADBMSLab(container); break;
        case "315325": mountCLCLab(container); break;
        case "315330": mountAMALab(container); break;
        default: container.innerHTML = "<p>Interactive lab coming soon.</p>";
      }
    }
  };
})();
