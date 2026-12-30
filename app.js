/* ==========================================================================
   Sem 5 Calm Study — Core Application Engine
   Zero dependencies • 100% offline localStorage • Low cognitive load UX
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "msbte_an5k_calm_v1";
  const GROUP_ATTEMPT_LIMITS = {
    "Q.1": 5,
    "Q.2": 3,
    "Q.3": 3,
    "Q.4": 3,
    "Q.5": 2,
    "Q.6": 2
  };

  // Safe HTML escaper for user input & text fields (inline SVG is trusted static data)
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function defaultState() {
    return {
      theme: "light",
      studentName: "",
      activeSubject: "315329",
      activeTab: "home",
      activeUnit: null,
      activeTopicIdx: 0,
      showTopicJump: false,
      impFilterUnit: "ALL",
      impFilterMarks: "ALL",
      impFilterTag: "ALL",
      paperFilterType: "pyq",
      activePaperId: null,
      activeQIdx: 0,
      paperSummaryMode: false,
      activeQuizId: null,
      activeQuizIdx: 0,
      activeAnimIdx: 0,
      homeReelSubj: "315329",
      syllabusVisualMode: "anim", // "anim" | "svg"
      cardsDone: {},     // { [subjCode]: { [topicId]: true } }
      impDone: {},       // { [subjCode]: { [impId]: true } }
      paperChecks: {},   // { [paperId]: { [qId]: { revealed, hintShown, feeling, solved, confidence, blocker, inlineExplain, retry, ts } } }
      quizResults: {},   // { [quizId]: { answers: { [qId]: optIdx }, score, total, ts } }
      quizConfidence: {}, // { [quizId]: { [qId]: "sure" | "guess" | "unsure" } }
      revealedImps: {}   // session-only visual toggles (not heavily needed persisted)
    };
  }

  let state = loadState();
  let sessionRevealedImps = {};
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (_) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      const toSave = Object.assign({}, state);
      delete toSave.revealedImps;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (_) {
      // Ignore storage quota errors gracefully
    }
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function getSubjectsList() {
    const data = window.MSBTE_DATA || { order: [], subjects: {} };
    const ordered = (data.order || [])
      .map((code) => data.subjects[code])
      .filter(Boolean);
    const extras = Object.keys(data.subjects || {})
      .filter((code) => !(data.order || []).includes(code))
      .map((code) => data.subjects[code]);
    return ordered.concat(extras);
  }

  function getSubject(code) {
    const subjects = (window.MSBTE_DATA && window.MSBTE_DATA.subjects) || {};
    return subjects[code] || getSubjectsList()[0] || null;
  }

  function getAllTopics(subj) {
    if (!subj || !subj.units) return [];
    const list = [];
    subj.units.forEach((u) => {
      (u.topics || []).forEach((t, idx) => {
        list.push(Object.assign({}, t, { unitId: u.id, unitNum: u.num, unitTitle: u.title, unitIdx: idx }));
      });
    });
    return list;
  }

  function findTopic(subj, topicId) {
    return getAllTopics(subj).find((t) => t.id === topicId) || null;
  }

  // --------------------------------------------------------------------------
  // Mastery & Weak-Topic Calculator
  // --------------------------------------------------------------------------
  function getTopicStats(subj) {
    const topics = getAllTopics(subj);
    const map = {};
    topics.forEach((t) => {
      map[t.id] = {
        topic: t,
        done: !!(state.cardsDone[subj.code] && state.cardsDone[subj.code][t.id]),
        quizRight: 0,
        quizTotal: 0,
        paperScoreSum: 0,
        paperCount: 0,
        hasHardOrNone: false
      };
    });

    // Aggregate quiz results
    (subj.quizzes || []).forEach((quiz) => {
      const res = state.quizResults[quiz.id];
      const confMap = (state.quizConfidence && state.quizConfidence[quiz.id]) || {};
      if (!res || !res.answers) return;
      (quiz.questions || []).forEach((q) => {
        if (res.answers[q.id] === undefined) return;
        const entry = map[q.topicId];
        if (!entry) return;
        entry.quizTotal += 1;
        const conf = confMap[q.id];
        if (res.answers[q.id] === q.ans) {
          entry.quizRight += conf === "unsure" ? 0.55 : 1;
        }
        if (conf === "unsure") entry.hasHardOrNone = true;
      });
    });

    // Aggregate paper self-checks
    (subj.papers || []).forEach((paper) => {
      const checks = state.paperChecks[paper.id] || {};
      (paper.questions || []).forEach((q) => {
        const ch = checks[q.id];
        if (!ch || (!ch.solved && !ch.feeling && !ch.confidence)) return;
        const entry = map[q.topicId];
        if (!entry) return;
        let val = 0.5;
        if (ch.solved === "full") val = 1.0;
        else if (ch.solved === "partial") val = 0.55;
        else if (ch.solved === "none") val = 0.05;
        if (ch.feeling === "easy") val = Math.min(1, val + 0.05);
        if (ch.feeling === "hard") {
          val = Math.max(0, val - 0.12);
          entry.hasHardOrNone = true;
        }
        if (ch.feeling === "blank") {
          val = Math.max(0, val - 0.18);
          entry.hasHardOrNone = true;
        }
        if (ch.confidence === "sure" && ch.solved === "full") {
          val = Math.min(1, val + 0.05);
        } else if (ch.confidence === "unsure") {
          val = Math.max(0, val - 0.08);
        } else if (ch.confidence === "confused") {
          val = Math.max(0, val - 0.16);
          entry.hasHardOrNone = true;
        }
        if (ch.solved === "none") entry.hasHardOrNone = true;
        entry.paperScoreSum += val;
        entry.paperCount += 1;
      });
    });

    // Compute per-topic status: strong | revise | weak | unseen
    Object.values(map).forEach((entry) => {
      const hasQuiz = entry.quizTotal > 0;
      const hasPaper = entry.paperCount > 0;
      if (!hasQuiz && !hasPaper) {
        entry.pct = entry.done ? 80 : null;
        entry.status = entry.done ? "strong" : "unseen";
        return;
      }
      let num = 0;
      let den = 0;
      if (hasQuiz) { num += (entry.quizRight / entry.quizTotal) * 0.5; den += 0.5; }
      if (hasPaper) { num += (entry.paperScoreSum / entry.paperCount) * 0.5; den += 0.5; }
      if (entry.done) { num += 0.15; den += 0.15; }
      const pct = Math.round((num / den) * 100);
      entry.pct = pct;
      if (entry.hasHardOrNone || pct < 50) entry.status = "weak";
      else if (pct < 80) entry.status = "revise";
      else entry.status = "strong";
    });

    return map;
  }

  function getSubjectRating(subj) {
    const topics = getAllTopics(subj);
    const doneMap = state.cardsDone[subj.code] || {};
    const cardsDone = topics.filter((t) => doneMap[t.id]).length;
    const cardRatio = topics.length ? cardsDone / topics.length : 0;

    // Quiz accuracy
    let qRight = 0, qTotal = 0;
    (subj.quizzes || []).forEach((quiz) => {
      const res = state.quizResults[quiz.id];
      if (!res || !res.answers) return;
      (quiz.questions || []).forEach((q) => {
        if (res.answers[q.id] === undefined) return;
        qTotal += 1;
        if (res.answers[q.id] === q.ans) qRight += 1;
      });
    });
    const quizRatio = qTotal ? qRight / qTotal : 0;

    // Paper self-checks
    let pScore = 0, pCount = 0, hardCount = 0, papersTouched = 0;
    (subj.papers || []).forEach((paper) => {
      const checks = state.paperChecks[paper.id] || {};
      let touched = false;
      (paper.questions || []).forEach((q) => {
        const ch = checks[q.id];
        if (!ch || (!ch.solved && !ch.feeling && !ch.confidence)) return;
        touched = true;
        let val = 0.5;
        if (ch.solved === "full") val = 1.0;
        else if (ch.solved === "partial") val = 0.55;
        else if (ch.solved === "none") val = 0.05;
        if (ch.feeling === "easy") val = Math.min(1, val + 0.05);
        if (ch.feeling === "hard" || ch.feeling === "blank") {
          val = Math.max(0, val - (ch.feeling === "blank" ? 0.15 : 0.1));
          hardCount += 1;
        }
        if (ch.confidence === "confused") {
          val = Math.max(0, val - 0.14);
          if (ch.feeling !== "hard" && ch.feeling !== "blank") hardCount += 1;
        } else if (ch.confidence === "unsure") {
          val = Math.max(0, val - 0.08);
        }
        pScore += val;
        pCount += 1;
      });
      if (touched) papersTouched += 1;
    });
    const paperRatio = pCount ? pScore / pCount : 0;

    // Weighted mix: 30% syllabus cards + 30% quiz + 40% papers
    const mastery = Math.round((cardRatio * 0.3 + quizRatio * 0.3 + paperRatio * 0.4) * 100);

    let stars = "⭐ Needs Basics";
    let tone = "low";
    if (mastery >= 85) { stars = "⭐⭐⭐⭐ Topper Level"; tone = "good"; }
    else if (mastery >= 60) { stars = "⭐⭐⭐ Exam Ready"; tone = "good"; }
    else if (mastery >= 30) { stars = "⭐⭐ Getting There"; tone = "mid"; }

    const topicStats = getTopicStats(subj);
    const weakTopics = Object.values(topicStats).filter((x) => x.status === "weak");

    return {
      mastery,
      stars,
      tone,
      cardsDone,
      cardsTotal: topics.length,
      qRight,
      qTotal,
      papersTouched,
      papersTotal: (subj.papers || []).length,
      paperChecksCount: pCount,
      hardCount,
      weakTopics
    };
  }

  function estimatePaperScore(paper) {
    const checks = state.paperChecks[paper.id] || {};
    const groupScores = {};
    let checked = 0;
    let easy = 0, medium = 0, hard = 0, blank = 0;
    let full = 0, partial = 0, none = 0;
    let sure = 0, mostly = 0, unsure = 0, confused = 0, retryCount = 0;
    const reviseList = [];

    const blockerLabels = {
      concept: "🧠 Concept unclear",
      formula: "📐 Formula / diagram",
      writing: "✍️ Writing points",
      revision: "🔁 Needs revision"
    };

    (paper.questions || []).forEach((q, qIdx) => {
      const ch = checks[q.id];
      if (!ch || (!ch.solved && !ch.feeling && !ch.confidence && !ch.retry)) return;
      checked += 1;
      if (ch.feeling === "easy") easy += 1;
      else if (ch.feeling === "medium") medium += 1;
      else if (ch.feeling === "hard") hard += 1;
      else if (ch.feeling === "blank") blank += 1;

      if (ch.confidence === "sure") sure += 1;
      else if (ch.confidence === "mostly") mostly += 1;
      else if (ch.confidence === "unsure") unsure += 1;
      else if (ch.confidence === "confused") confused += 1;
      if (ch.retry) retryCount += 1;

      let frac = 0;
      if (ch.solved === "full") { full += 1; frac = 1; }
      else if (ch.solved === "partial") { partial += 1; frac = 0.5; }
      else if (ch.solved === "none") { none += 1; frac = 0; }

      const earned = q.marks * frac;
      const g = q.qGroup || "Q.1";
      if (!groupScores[g]) groupScores[g] = [];
      groupScores[g].push(earned);

      const reasons = [];
      if (ch.feeling === "hard") reasons.push("😰 Hard");
      if (ch.feeling === "blank") reasons.push("😵 Totally Blank");
      if (ch.solved === "none") reasons.push("❌ Couldn't Solve");
      else if (ch.solved === "partial") reasons.push("🟡 Partial");
      if (ch.confidence === "confused") reasons.push("❓ Still Confused");
      else if (ch.confidence === "unsure") reasons.push("😬 Might Forget");
      if (ch.blocker && blockerLabels[ch.blocker]) reasons.push(blockerLabels[ch.blocker]);
      if (ch.retry) reasons.push("🔁 Retry Later");

      const needsRev = ch.feeling === "hard" || ch.feeling === "blank" || ch.solved === "none"
        || ch.confidence === "confused" || ch.confidence === "unsure" || ch.retry;
      if (needsRev) {
        reviseList.push({ q, qIdx, ch, reasons });
      }
    });

    // Honor real MSBTE best-of rules per question group
    let est = 0;
    Object.keys(groupScores).forEach((g) => {
      const lim = GROUP_ATTEMPT_LIMITS[g] || groupScores[g].length;
      const sorted = groupScores[g].slice().sort((a, b) => b - a);
      sorted.slice(0, lim).forEach((m) => { est += m; });
    });

    return {
      estimated: Math.round(est * 10) / 10,
      checked,
      total: (paper.questions || []).length,
      easy, medium, hard, blank,
      full, partial, none,
      sure, mostly, unsure, confused, retryCount,
      reviseList
    };
  }

  // --------------------------------------------------------------------------
  // Theme, Header & Navigation Sync
  // --------------------------------------------------------------------------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const ico = document.getElementById("themeIcon");
    if (ico) ico.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function syncHeader() {
    const sel = document.getElementById("subjectQuickSelect");
    const pillBar = document.getElementById("subjectPillBar");
    const list = getSubjectsList();
    if (sel) {
      sel.innerHTML = list.map((s) =>
        `<option value="${esc(s.code)}" ${s.code === state.activeSubject ? "selected" : ""}>${esc(s.icon)} ${esc(s.short)} (${esc(s.code)})</option>`
      ).join("");
    }
    if (pillBar) {
      pillBar.innerHTML = list.map((s) => {
        const isAct = s.code === state.activeSubject;
        return `
          <button type="button" class="subj-pill ${isAct ? "active" : ""}" data-top-subj="${esc(s.code)}" style="${isAct && s.accent ? `--pill-accent:${esc(s.accent)};` : ""}">
            <span aria-hidden="true">${esc(s.icon)}</span>
            <span>${esc(s.short)}</span>
            <small>${esc(s.code)}</small>
          </button>
        `;
      }).join("");
      pillBar.querySelectorAll("[data-top-subj]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.topSubj === state.activeSubject) return;
          state.activeSubject = btn.dataset.topSubj;
          state.activeUnit = null;
          state.activeTopicIdx = 0;
          state.activePaperId = null;
          state.paperSummaryMode = false;
          state.activeQuizId = null;
          state.activeAnimIdx = 0;
          saveState();
          render();
          toast(`Switched to ${getSubject(state.activeSubject).short}`);
        });
      });
    }
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
    });

    // Top thin progress bar reflects current view context
    const fill = document.getElementById("topProgressFill");
    if (!fill) return;
    const subj = getSubject(state.activeSubject);
    let pct = 0;
    if (state.activeTab === "syllabus" && subj) {
      const r = getSubjectRating(subj);
      pct = r.cardsTotal ? Math.round((r.cardsDone / r.cardsTotal) * 100) : 0;
    } else if (state.activeTab === "papers" && state.activePaperId && subj) {
      const p = (subj.papers || []).find((x) => x.id === state.activePaperId);
      if (p) {
        const s = estimatePaperScore(p);
        pct = s.total ? Math.round((s.checked / s.total) * 100) : 0;
      }
    } else if (state.activeTab === "tests" && state.activeQuizId && subj) {
      const qz = (subj.quizzes || []).find((x) => x.id === state.activeQuizId);
      if (qz && qz.questions.length) {
        pct = Math.round(((state.activeQuizIdx + 1) / qz.questions.length) * 100);
      }
    } else {
      const all = list.map((s) => getSubjectRating(s).mastery);
      pct = all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length) : 0;
    }
    fill.style.width = `${Math.max(4, pct)}%`;
  }

  function switchTab(tab, opts) {
    state.activeTab = tab;
    if (opts && opts.subject) {
      state.activeSubject = opts.subject;
      state.activeUnit = null;
      state.activeTopicIdx = 0;
      state.activePaperId = null;
      state.paperSummaryMode = false;
      state.activeQuizId = null;
    }
    if (opts && opts.topicId) {
      const subj = getSubject(state.activeSubject);
      const found = findTopic(subj, opts.topicId);
      if (found) {
        state.activeUnit = found.unitId;
        state.activeTopicIdx = found.unitIdx;
      }
    }
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderVideoStrip(video, headline) {
    if (!video || !video.url) {
      return `
        <div class="video-rescue">
          <div class="video-rescue-text">
            <strong>Confused? Visit the V2V Channel</strong>
            <small>No single clip matched yet — channel archive available</small>
          </div>
          <a class="btn btn-video btn-sm" href="https://www.youtube.com/@v2vedtechllp" target="_blank" rel="noopener">Open Channel ▶</a>
        </div>
      `;
    }
    const scopeText = video.match === "exact"
      ? "✅ Exact topic clip"
      : "📺 Unit / Exam-Special Lecture (closest match)";
    return `
      <div class="video-rescue">
        <div class="video-rescue-text">
          <strong>${esc(headline || "Confused? Watch the exact lecture")}</strong>
          <small>${scopeText} • ${esc(video.label || "V2V EdTech Lecture")}</small>
        </div>
        <a class="btn btn-video btn-sm" href="${esc(video.url)}" target="_blank" rel="noopener">Watch Lecture ▶</a>
      </div>
    `;
  }

  function renderMiniTable(tbl) {
    if (!tbl || !tbl.headers || !tbl.rows) return "";
    return `
      <div class="mini-table-wrap">
        <table class="mini-table">
          <thead><tr>${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${tbl.rows.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Views
  // --------------------------------------------------------------------------
  function parseStepBullet(text) {
    const idx = text.indexOf(":");
    if (idx > 2 && idx < 42) {
      return { head: text.slice(0, idx).trim(), body: text.slice(idx + 1).trim() };
    }
    return { head: "", body: text };
  }

  function renderHome(app) {
    const list = getSubjectsList();
    const active = getSubject(state.activeSubject) || list[0];
    const reelSubj = getSubject(state.homeReelSubj) || active || list[0];
    const reelAnim = reelSubj && reelSubj.animations && reelSubj.animations[0];
    const greetName = state.studentName ? `, ${esc(state.studentName)}` : "";
    const totalAnims = list.reduce((sum, s) => sum + ((s.animations || []).length), 0);

    app.innerHTML = `
      <div class="view-enter">
        <section class="home-hero-grid">
          <div class="home-hero-copy">
            <span class="hero-kicker">MSBTE Sem 5 AIML (AN-5-K) • ${totalAnims} Visual Animations &amp; 6 Interactive Labs</span>
            <h1>Understand every Sem 5 topic simply${greetName}</h1>
            <p>Simple explanations with normal daily-life examples, clear visual animations, hands-on practice labs, and easy exam paper checks.</p>
            <div class="home-hero-actions">
              <button type="button" class="btn btn-primary" data-go="syllabus">📖 Start Learning ${esc(active.short)} →</button>
              <button type="button" class="btn" data-go="studio">🎬 Watch Animations &amp; Labs</button>
              <button type="button" class="btn btn-ghost" data-go="papers">📝 Solve Exam Papers</button>
            </div>
            ${active && active.officialScheme ? `
              <div class="scheme-banner" style="margin-top:18px;margin-bottom:0;">
                <strong>📋 ${esc(active.short)} (${esc(active.code)}):</strong>
                <span>${esc(active.officialScheme.faTh)} FA + ${esc(active.officialScheme.saTh)} SA = ${esc(active.officialScheme.totalTh)}M</span>
                <span>• ${esc(active.officialScheme.specTable)}</span>
              </div>
            ` : ""}
          </div>

          <div class="home-hero-cinema">
            ${reelAnim ? `
              <div class="cinema-frame">
                <video class="manim-video" autoplay muted loop playsinline controls src="${esc(reelAnim.mp4)}"></video>
                <div class="cinema-meta-strip">
                  <div>
                    <strong>🎬 ${esc(reelSubj.short)}: ${esc(reelAnim.title)}</strong>
                    <div style="font-size:0.78rem;color:#94a3b8;">${esc(reelAnim.subtitle)}</div>
                  </div>
                  <button type="button" class="btn btn-sm btn-primary" id="heroOpenStudioBtn">Watch All &amp; Practice →</button>
                </div>
              </div>
            ` : ""}
            <div class="home-reel-pills" aria-label="Preview subject animation">
              ${list.map((s) => `
                <button type="button" class="chip ${reelSubj && s.code === reelSubj.code ? "active" : ""}" data-reel-subj="${esc(s.code)}">
                  ${esc(s.icon)} ${esc(s.short)} Animation
                </button>
              `).join("")}
            </div>
          </div>
        </section>

        <section class="subject-directory">
          <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
            <p class="section-label" style="margin:0;">All ${list.length} Sem 5 AIML Subjects</p>
            <span class="subtle-hint">Pick any subject to start learning with simple examples &amp; animations</span>
          </div>

          <div class="subject-list">
            ${list.map((s) => {
              const r = getSubjectRating(s);
              const isSelected = active && s.code === active.code;
              const unitCount = (s.units || []).length;
              const animCount = (s.animations || []).length;
              const pyqCount = (s.papers || []).filter((p) => p.type === "pyq").length;
              const pracCount = (s.papers || []).filter((p) => p.type === "practice").length;
              return `
                <div class="subject-row ${isSelected ? "active" : ""}" style="--row-accent:${esc(s.accent || "var(--primary)")};">
                  <div class="subject-row-main">
                    <span class="subject-row-ico">${esc(s.icon)}</span>
                    <div>
                      <h3>${esc(s.name)} <span class="badge badge-unit" style="margin-left:6px;">${esc(s.code)}</span></h3>
                      <div class="subject-row-meta">
                        <span>🎬 ${animCount} Visual Animations</span>
                        <span>• 🧪 1 Interactive Lab</span>
                        <span>• ${unitCount} Units (${r.cardsTotal} Lessons)</span>
                        <span>• ${pyqCount} PYQ + ${pracCount} Practice</span>
                      </div>
                    </div>
                  </div>
                  <div class="meter-wrap">
                    <div class="meter-label">
                      <span>${esc(r.stars)}</span>
                      <span>${r.mastery}%</span>
                    </div>
                    <div class="meter-track">
                      <div class="meter-fill ${r.tone}" style="width:${r.mastery}%"></div>
                    </div>
                  </div>
                  <div class="subject-row-actions">
                    <button type="button" class="btn btn-sm btn-primary" data-pick-subject="${esc(s.code)}" data-pick-tab="syllabus">📖 Learn</button>
                    <button type="button" class="btn btn-sm" data-pick-subject="${esc(s.code)}" data-pick-tab="studio">🎬 Animations</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-pick-subject="${esc(s.code)}" data-pick-tab="papers">📝 Papers</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </section>
      </div>
    `;

    app.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.go));
    });
    app.querySelectorAll("[data-reel-subj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.homeReelSubj = btn.dataset.reelSubj;
        saveState();
        render();
      });
    });
    const heroStudioBtn = document.getElementById("heroOpenStudioBtn");
    if (heroStudioBtn && reelSubj) {
      heroStudioBtn.addEventListener("click", () => switchTab("studio", { subject: reelSubj.code }));
    }
    app.querySelectorAll("[data-pick-subject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.dataset.pickTab || "syllabus", { subject: btn.dataset.pickSubject });
      });
    });
  }

  function renderSyllabus(app) {
    const subj = getSubject(state.activeSubject);
    if (!subj || !(subj.units || []).length) {
      app.innerHTML = `<div class="empty-state"><h3>Content coming soon</h3><p>No syllabus lessons loaded for this subject yet.</p></div>`;
      return;
    }

    if (!state.activeUnit || !subj.units.find((u) => u.id === state.activeUnit)) {
      state.activeUnit = subj.units[0].id;
      state.activeTopicIdx = 0;
    }
    const unit = subj.units.find((u) => u.id === state.activeUnit);
    const topics = unit.topics || [];
    if (state.activeTopicIdx >= topics.length) state.activeTopicIdx = 0;
    const topic = topics[state.activeTopicIdx];
    const doneMap = state.cardsDone[subj.code] || {};
    const allTopics = getAllTopics(subj);
    const totalDone = allTopics.filter((t) => doneMap[t.id]).length;
    const isDone = !!doneMap[topic.id];
    const deep = topic.deep || {};

    const badgesHtml = [
      topic.marks ? `<span class="badge badge-marks">${esc(topic.marks)} Marks Weightage</span>` : "",
      (topic.badges || []).includes("imp") ? `<span class="badge badge-imp">🔥 Super 25 IMP</span>` : "",
      (topic.badges || []).includes("fav") ? `<span class="badge badge-fav">⭐ Past Exam Favorite</span>` : "",
      (topic.badges || []).includes("repeat") ? `<span class="badge badge-repeat">🔁 High Repeat</span>` : "",
      topic.anim ? `<span class="badge badge-ok">🎬 Visual Animation Included</span>` : ""
    ].join("");

    app.innerHTML = `
      <div class="view-enter">
        <button type="button" class="btn btn-sm mobile-outline-toggle" id="mobileOutlineBtn">
          <span>☰ Course Outline — ${esc(subj.short)} (${totalDone}/${allTopics.length} done)</span>
          <span>${state.showTopicJump ? "Hide ▲" : "Browse Units ▼"}</span>
        </button>

        <div class="workspace-shell">
          <aside class="course-sidebar ${state.showTopicJump ? "" : "mobile-collapsed"}" aria-label="Course units and lessons">
            <div class="sidebar-head">
              <strong>${esc(subj.icon)} ${esc(subj.name)}</strong>
              <small>${totalDone} of ${allTopics.length} lessons understood • ${esc(subj.code)}</small>
            </div>

            ${subj.units.map((u) => `
              <div class="sidebar-unit">
                <div class="sidebar-unit-title">
                  <span>Unit ${u.num}: ${esc(u.title)}</span>
                  ${u.marks ? `<span>${u.marks}M</span>` : ""}
                </div>
                ${(u.topics || []).map((t, idx) => {
                  const isAct = u.id === unit.id && idx === state.activeTopicIdx;
                  const tDone = !!doneMap[t.id];
                  return `
                    <button type="button" class="sidebar-topic-btn ${isAct ? "active" : ""}" data-side-unit="${esc(u.id)}" data-side-idx="${idx}">
                      <span class="st-dot">${tDone ? "✅" : (t.anim ? "🎬" : "○")}</span>
                      <span>${esc(t.title)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            `).join("")}
          </aside>

          <article class="lesson-canvas">
            <header class="lesson-topbar">
              <div>
                <div class="lesson-crumb">${esc(subj.short)} › Unit ${unit.num}: ${esc(unit.title)} (${unit.marks || ""}M) • Lesson ${state.activeTopicIdx + 1} of ${topics.length}</div>
                <h1 class="lesson-title">${esc(topic.title)}</h1>
                <div class="badges-row" style="margin-bottom:0;">${badgesHtml}</div>
              </div>
              <button type="button" class="btn ${isDone ? "btn-success-soft" : "btn-primary"}" id="toggleDoneBtn">
                ${isDone ? "✅ Understood!" : "Mark Understood ✓"}
              </button>
            </header>

            <section class="lesson-split-stage">
              <div class="visual-theater-col">
                <div class="visual-mode-bar" style="margin-top:0;">
                  <div class="visual-mode-pills">
                    ${topic.anim ? `<button type="button" class="chip ${state.syllabusVisualMode !== "svg" ? "active" : ""}" data-vis-mode="anim">🎬 Animation</button>` : ""}
                    ${topic.svg ? `<button type="button" class="chip ${state.syllabusVisualMode === "svg" || !topic.anim ? "active" : ""}" data-vis-mode="svg">📐 Quick Diagram</button>` : ""}
                  </div>
                  <button type="button" class="btn btn-sm btn-ghost" id="openLabFromCardBtn">🧪 Try Interactive Lab →</button>
                </div>

                ${topic.anim && state.syllabusVisualMode !== "svg" ? `
                  <div class="cinema-frame">
                    <video id="lessonVideoEl" class="manim-video" autoplay muted loop playsinline controls src="${esc(topic.anim.mp4)}"></video>
                    <div class="cinema-meta-strip">
                      <div>
                        <strong>${esc(topic.anim.title)}</strong>
                        <div style="font-size:0.78rem;color:#94a3b8;">${esc(topic.anim.subtitle)}</div>
                      </div>
                      <div class="speed-group">
                        <button type="button" class="chip" data-lspeed="0.75">0.75×</button>
                        <button type="button" class="chip active" data-lspeed="1">1×</button>
                        <button type="button" class="chip" data-lspeed="1.25">1.25×</button>
                        <button type="button" class="chip" id="lessonReplayBtn">↺</button>
                      </div>
                    </div>
                  </div>
                ` : (topic.svg ? `<div class="visual-stage" style="margin:0;">${topic.svg}</div>` : "")}
              </div>

              <div class="story-col">
                ${deep.plain ? `
                  <div class="editorial-why">
                    <strong>💬 In Simple Words</strong>
                    <p>${esc(deep.plain)}</p>
                  </div>
                ` : ""}
                ${(deep.dailyLife || topic.analogy) ? `
                  <div class="editorial-callout">
                    <div class="editorial-callout-label">🏡 Normal Daily-Life Example</div>
                    <p>${esc(deep.dailyLife || topic.analogy)}</p>
                  </div>
                ` : ""}
                ${topic.formula ? `<div class="formula-chip" style="margin:0;">${esc(topic.formula)}</div>` : ""}
              </div>
            </section>

            <section class="lesson-section">
              <h2 class="lesson-section-head">🧩 Step-by-Step: How It Actually Works</h2>
              <div class="steps-grid">
                ${(topic.bullets || []).map((b, i) => {
                  const parsed = parseStepBullet(b);
                  return `
                    <div class="step-item">
                      <span class="step-num">0${i + 1}</span>
                      <div class="step-body">
                        ${parsed.head ? `<strong>${esc(parsed.head)}</strong>` : ""}
                        <span>${esc(parsed.body)}</span>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </section>

            <section class="lesson-section">
              <h2 class="lesson-section-head">✍️ Real Example &amp; How to Write in Exam</h2>
              <div class="blueprint-grid">
                <div class="blueprint-pane">
                  <h4>🔎 Simple Step-by-Step Example</h4>
                  <p style="margin:0;font-size:0.92rem;color:var(--text-muted);line-height:1.65;white-space:pre-line;">${esc(deep.example || "")}</p>
                  ${topic.code ? `<div class="code-block" style="margin-top:12px;">${esc(topic.code)}</div>` : ""}
                </div>
                <div class="blueprint-pane">
                  <h4>🎯 How to Score Full Marks (${esc(topic.marks || "4")}M)</h4>
                  <ol class="blueprint-list">
                    ${(deep.blueprint || []).map((pt) => `<li>${esc(pt)}</li>`).join("")}
                  </ol>
                  ${deep.mistake ? `<div class="mistake-strip">⚠️ <strong>Don't Miss:</strong> ${esc(deep.mistake)}</div>` : ""}
                </div>
              </div>
            </section>

            <section class="lesson-section">
              ${renderVideoStrip(topic.video, "Still confused? Watch the full V2V EdTech lecture ▶")}
              <div class="card-nav-footer" style="margin-top:20px;">
                <button type="button" class="btn" id="prevCardBtn" ${state.activeTopicIdx === 0 ? "disabled" : ""}>← Previous Lesson</button>
                <button type="button" class="btn btn-ghost" id="practiceLabFootBtn">🧪 Open ${esc(subj.short)} Interactive Lab</button>
                <button type="button" class="btn btn-primary" id="nextCardBtn">
                  ${state.activeTopicIdx < topics.length - 1 ? "Next Lesson →" : "Next Unit →"}
                </button>
              </div>
            </section>
          </article>
        </div>
      </div>
    `;

    const mobBtn = document.getElementById("mobileOutlineBtn");
    if (mobBtn) mobBtn.addEventListener("click", () => {
      state.showTopicJump = !state.showTopicJump;
      saveState();
      render();
    });

    app.querySelectorAll("[data-side-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeUnit = btn.dataset.sideUnit;
        state.activeTopicIdx = parseInt(btn.dataset.sideIdx, 10);
        state.showTopicJump = false;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    app.querySelectorAll("[data-vis-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.syllabusVisualMode = btn.dataset.visMode;
        saveState();
        render();
      });
    });

    const lvid = document.getElementById("lessonVideoEl");
    app.querySelectorAll("[data-lspeed]").forEach((b) => {
      b.addEventListener("click", () => {
        if (lvid) lvid.playbackRate = parseFloat(b.dataset.lspeed);
        app.querySelectorAll("[data-lspeed]").forEach((x) => x.classList.toggle("active", x === b));
      });
    });
    const lrep = document.getElementById("lessonReplayBtn");
    if (lrep && lvid) lrep.addEventListener("click", () => { lvid.currentTime = 0; lvid.play(); });

    const openLabCardBtn = document.getElementById("openLabFromCardBtn");
    if (openLabCardBtn) openLabCardBtn.addEventListener("click", () => switchTab("studio"));
    const labFootBtn = document.getElementById("practiceLabFootBtn");
    if (labFootBtn) labFootBtn.addEventListener("click", () => switchTab("studio"));

    document.getElementById("prevCardBtn").addEventListener("click", () => {
      if (state.activeTopicIdx > 0) {
        state.activeTopicIdx -= 1;
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.getElementById("toggleDoneBtn").addEventListener("click", () => {
      if (!state.cardsDone[subj.code]) state.cardsDone[subj.code] = {};
      if (state.cardsDone[subj.code][topic.id]) {
        delete state.cardsDone[subj.code][topic.id];
      } else {
        state.cardsDone[subj.code][topic.id] = true;
        toast("Nice! Lesson marked understood ✅");
      }
      saveState();
      render();
    });

    document.getElementById("nextCardBtn").addEventListener("click", () => {
      if (!state.cardsDone[subj.code]) state.cardsDone[subj.code] = {};
      state.cardsDone[subj.code][topic.id] = true;
      if (state.activeTopicIdx < topics.length - 1) {
        state.activeTopicIdx += 1;
      } else {
        const curUIdx = subj.units.findIndex((u) => u.id === unit.id);
        if (curUIdx < subj.units.length - 1) {
          state.activeUnit = subj.units[curUIdx + 1].id;
          state.activeTopicIdx = 0;
          toast(`Moving to Unit ${subj.units[curUIdx + 1].num} 🎉`);
        } else {
          toast(`You completed all units in ${subj.short}! 🎉`);
        }
      }
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function renderImps(app) {
    const subj = getSubject(state.activeSubject);
    const allImps = (subj && subj.imps) || [];
    const doneMap = (subj && state.impDone[subj.code]) || {};

    const isImpRepeat = (im) => {
      if (im.isRepeat === true) return true;
      return (im.tags || []).some((tg) => String(tg).toLowerCase().includes("repeat"));
    };

    const repeatCount = allImps.filter(isImpRepeat).length;
    const revisedCount = allImps.filter((im) => !!doneMap[im.id]).length;

    const units = ["ALL"].concat((subj.units || []).map((u) => u.id));
    const marksList = ["ALL", "2", "4", "6"];
    if (!["ALL", "REPEAT", "TODO"].includes(state.impFilterTag)) state.impFilterTag = "ALL";

    const filtered = allImps.filter((im) => {
      if (state.impFilterUnit !== "ALL" && im.unit !== state.impFilterUnit) return false;
      if (state.impFilterMarks !== "ALL" && String(im.marks) !== state.impFilterMarks) return false;
      if (state.impFilterTag === "REPEAT" && !isImpRepeat(im)) return false;
      if (state.impFilterTag === "TODO" && !!doneMap[im.id]) return false;
      return true;
    });

    app.innerHTML = `
      <div class="view-enter imp-shell">
        <div class="page-head" style="display:flex;justify-content:space-between;align-items:flex-end;gap:14px;flex-wrap:wrap;">
          <div>
            <h1>🔥 ${esc(subj.short)} — Super 25 &amp; Repeated Exam Questions</h1>
            <p>Full verified question bank with confirmed exam repeats at the top. Showing <strong>${filtered.length}</strong> of ${allImps.length} questions.</p>
          </div>
          <div class="imp-stat-strip">
            <span class="imp-stat"><strong>${allImps.length}</strong> Total IMPs</span>
            <span class="imp-stat imp-stat-hot"><strong>🔁 ${repeatCount}</strong> Confirmed Repeats</span>
            <span class="imp-stat"><strong>${revisedCount}/${allImps.length}</strong> Revised</span>
          </div>
        </div>

        <div class="imp-filter-bar">
          <div class="pill-strip" style="margin:0;">
            <button type="button" class="pill ${state.impFilterTag === "ALL" ? "active" : ""}" data-imp-tag="ALL">All Questions (${allImps.length})</button>
            <button type="button" class="pill ${state.impFilterTag === "REPEAT" ? "active" : ""}" data-imp-tag="REPEAT">🔁 Repeated Only (${repeatCount})</button>
            <button type="button" class="pill ${state.impFilterTag === "TODO" ? "active" : ""}" data-imp-tag="TODO">📌 Not Revised (${allImps.length - revisedCount})</button>
          </div>
          <div class="pill-strip" style="margin:0;">
            ${units.map((u) => `<button type="button" class="pill ${state.impFilterUnit === u ? "active" : ""}" data-imp-unit="${esc(u)}">${u === "ALL" ? "All Units" : esc(u)}</button>`).join("")}
          </div>
          <div class="pill-strip" style="margin:0;">
            ${marksList.map((m) => `<button type="button" class="pill ${state.impFilterMarks === m ? "active" : ""}" data-imp-marks="${esc(m)}">${m === "ALL" ? "All Marks" : `${m} Marks`}</button>`).join("")}
          </div>
        </div>

        ${filtered.length === 0 ? `
          <div class="empty-state" style="padding:36px 0;"><h3>No matching questions</h3><p>Try clearing one of the filters above.</p></div>
        ` : `
          <div class="imp-list">
            ${filtered.map((im, idx) => {
              const open = !!sessionRevealedImps[im.id];
              const revised = !!doneMap[im.id];
              const rep = isImpRepeat(im);
              const linkedTopic = im.topicId ? findTopic(subj, im.topicId) : null;
              return `
                <article class="imp-row ${rep ? "is-repeat" : ""} ${revised ? "is-revised" : ""}">
                  <div class="imp-row-top">
                    <span class="imp-num">#${String(idx + 1).padStart(2, "0")}</span>
                    <div class="badges-row" style="margin:0;">
                      <span class="badge badge-unit">${esc(im.unit)}</span>
                      <span class="badge badge-marks">${esc(im.marks)} Marks</span>
                      ${(im.tags || []).map((tg) => `<span class="badge ${String(tg).toLowerCase().includes("repeat") ? "badge-repeat" : "badge-imp"}">${esc(tg)}</span>`).join("")}
                      ${revised ? `<span class="badge badge-ok">✓ Revised</span>` : ""}
                    </div>
                  </div>
                  ${im.repeatInfo ? `<div class="imp-repeat-note">${rep ? "🔁" : "📌"} ${esc(im.repeatInfo)}</div>` : ""}
                  <p class="imp-question">${esc(im.question)}</p>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;">
                    <button type="button" class="btn btn-sm ${open ? "btn-ghost" : "btn-primary"}" data-toggle-imp="${esc(im.id)}">
                      ${open ? "Hide Answer" : "Show Simple Answer"}
                    </button>
                    <button type="button" class="btn btn-sm ${revised ? "btn-success-soft" : ""}" data-mark-imp="${esc(im.id)}">
                      ${revised ? "✓ Revised" : "Mark Revised"}
                    </button>
                    ${im.topicId ? `<button type="button" class="btn btn-sm btn-ghost" data-jump-topic="${esc(im.topicId)}">📖 Open Lesson</button>` : ""}
                  </div>

                  ${open ? `
                    <div class="answer-reveal-box">
                      <h4>Simple Exam-Ready Points</h4>
                      <ul class="simple-bullets" style="margin-bottom:10px;">
                        ${(im.answer || []).map((a) => `<li><span>${esc(a)}</span></li>`).join("")}
                      </ul>
                      ${im.formula ? `<div class="formula-chip">${esc(im.formula)}</div>` : ""}
                      ${im.code ? `<div class="code-block">${esc(im.code)}</div>` : ""}
                      ${im.diagramTip ? `<div class="tip-line" style="margin-bottom:10px;">🖊️ <strong>Diagram Tip:</strong> ${esc(im.diagramTip)}</div>` : ""}
                      ${linkedTopic && linkedTopic.deep && linkedTopic.deep.dailyLife ? `
                        <div class="editorial-callout" style="margin:10px 0 12px;">
                          <div class="editorial-callout-label">🏡 Easy Daily-Life Example</div>
                          <p>${esc(linkedTopic.deep.dailyLife)}</p>
                        </div>
                      ` : ""}
                      ${renderVideoStrip(im.video, "Need a quick video explanation?")}
                    </div>
                  ` : ""}
                </article>
              `;
            }).join("")}
          </div>
        `}
      </div>
    `;

    app.querySelectorAll("[data-imp-unit]").forEach((b) => b.addEventListener("click", () => {
      state.impFilterUnit = b.dataset.impUnit; saveState(); render();
    }));
    app.querySelectorAll("[data-imp-marks]").forEach((b) => b.addEventListener("click", () => {
      state.impFilterMarks = b.dataset.impMarks; saveState(); render();
    }));
    app.querySelectorAll("[data-imp-tag]").forEach((b) => b.addEventListener("click", () => {
      state.impFilterTag = b.dataset.impTag; saveState(); render();
    }));
    app.querySelectorAll("[data-toggle-imp]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.toggleImp;
      sessionRevealedImps[id] = !sessionRevealedImps[id];
      render();
    }));
    app.querySelectorAll("[data-mark-imp]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.markImp;
      if (!state.impDone[subj.code]) state.impDone[subj.code] = {};
      if (state.impDone[subj.code][id]) delete state.impDone[subj.code][id];
      else { state.impDone[subj.code][id] = true; toast("Marked revised ✓"); }
      saveState(); render();
    }));
    app.querySelectorAll("[data-jump-topic]").forEach((b) => b.addEventListener("click", () => {
      switchTab("syllabus", { topicId: b.dataset.jumpTopic });
    }));
  }

  function renderPapers(app) {
    const subj = getSubject(state.activeSubject);
    const papers = (subj && subj.papers) || [];

    if (state.activePaperId) {
      const paper = papers.find((p) => p.id === state.activePaperId);
      if (paper) {
        if (state.paperSummaryMode) return renderPaperSummary(app, subj, paper);
        return renderPaperSolver(app, subj, paper);
      }
      state.activePaperId = null;
    }

    const pyqs = papers.filter((p) => p.type === "pyq");
    const practices = papers.filter((p) => p.type === "practice");
    const shown = state.paperFilterType === "pyq" ? pyqs : practices;

    app.innerHTML = `
      <div class="view-enter">
        <div class="page-head">
          <h1>📝 ${esc(subj.short)} — Solve Papers (No Typing!)</h1>
          <p>Solve in your notebook or mentally, grab a small hint if stuck, then self-check your confidence &amp; weak spots.</p>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="${state.paperFilterType === "pyq" ? "active" : ""}" data-ptype="pyq">
            Actual PYQs (${pyqs.length})
          </button>
          <button type="button" class="${state.paperFilterType === "practice" ? "active" : ""}" data-ptype="practice">
            Practice Papers (${practices.length})
          </button>
        </div>

        ${shown.length === 0 ? `
          <div class="card empty-state">
            <h3>No ${state.paperFilterType === "pyq" ? "past exam papers available yet" : "practice papers available yet"} for ${esc(subj.short)}</h3>
            <p>${state.paperFilterType === "pyq" ? "Use the Practice Papers tab to solve full 70-mark exam papers built from Super 25 important questions!" : "Coming soon."}</p>
            ${state.paperFilterType === "pyq" && practices.length ? `<button type="button" class="btn btn-primary" data-ptype="practice">Open Practice Papers →</button>` : ""}
          </div>
        ` : `
          <div class="paper-grid">
            ${shown.map((p) => {
              const s = estimatePaperScore(p);
              const pct = s.total ? Math.round((s.checked / s.total) * 100) : 0;
              return `
                <div class="card card-compact" style="display:flex;flex-direction:column;gap:12px;">
                  <div class="badges-row" style="margin-bottom:0;">
                    <span class="badge ${p.type === "pyq" ? "badge-fav" : "badge-marks"}">${p.type === "pyq" ? "Actual MSBTE PYQ" : "Model Practice Paper"}</span>
                    <span class="badge badge-unit">70 Marks</span>
                  </div>
                  <div>
                    <h3 style="margin:0 0 4px;">${esc(p.title)}</h3>
                    <small style="color:var(--text-muted);">${esc(p.subtitle || "")}</small>
                  </div>
                  <div class="meter-wrap">
                    <div class="meter-label">
                      <span>${s.checked}/${s.total} self-checked</span>
                      <span>Est. ${s.estimated}/70M</span>
                    </div>
                    <div class="meter-track"><div class="meter-fill ${pct === 100 ? "good" : ""}" style="width:${pct}%"></div></div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;">
                    <button type="button" class="btn btn-primary btn-sm" data-open-paper="${esc(p.id)}">
                      ${s.checked > 0 ? "Continue Paper →" : "Start Solving →"}
                    </button>
                    ${s.checked > 0 ? `<button type="button" class="btn btn-sm" data-summary-paper="${esc(p.id)}">Summary</button>` : ""}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `}
      </div>
    `;

    app.querySelectorAll("[data-ptype]").forEach((b) => b.addEventListener("click", () => {
      state.paperFilterType = b.dataset.ptype; saveState(); render();
    }));
    app.querySelectorAll("[data-open-paper]").forEach((b) => b.addEventListener("click", () => {
      state.activePaperId = b.dataset.openPaper;
      state.activeQIdx = 0;
      state.paperSummaryMode = false;
      saveState(); render();
    }));
    app.querySelectorAll("[data-summary-paper]").forEach((b) => b.addEventListener("click", () => {
      state.activePaperId = b.dataset.summaryPaper;
      state.paperSummaryMode = true;
      saveState(); render();
    }));
  }

  function renderPaperSolver(app, subj, paper) {
    const qs = paper.questions || [];
    if (state.activeQIdx >= qs.length) state.activeQIdx = 0;
    const q = qs[state.activeQIdx];
    const pChecks = state.paperChecks[paper.id] || {};
    const ch = Object.assign({
      revealed: false,
      hintShown: false,
      feeling: null,
      solved: null,
      confidence: null,
      blocker: null,
      inlineExplain: false,
      retry: false
    }, pChecks[q.id]);
    const rules = (window.MSBTE_DATA.meta.paperFormat && window.MSBTE_DATA.meta.paperFormat.rules) || {};
    const linkedTopic = q.topicId ? findTopic(subj, q.topicId) : null;

    const showBlockerPrompt =
      ch.feeling === "medium" || ch.feeling === "hard" || ch.feeling === "blank" ||
      ch.solved === "partial" || ch.solved === "none" ||
      ch.confidence === "unsure" || ch.confidence === "confused";

    const needsRescue =
      ch.feeling === "hard" || ch.feeling === "blank" ||
      ch.solved === "none" || ch.solved === "partial" ||
      ch.confidence === "unsure" || ch.confidence === "confused" ||
      !!ch.blocker || !!ch.retry;

    const isMastered =
      ch.solved === "full" && ch.confidence === "sure" &&
      (ch.feeling === "easy" || ch.feeling === "medium") && !ch.retry;

    const coachMessages = {
      concept: {
        title: "Let's clear the concept in 60 seconds",
        body: "Don't memorize blindly — open the simple daily-life example below or watch the matched lecture clip to make it click."
      },
      formula: {
        title: "Formula / Diagram Lock-In Tip",
        body: "Write the formula or rough diagram twice in your notebook right now — MSBTE gives up to half the marks for a neat labeled diagram or formula."
      },
      writing: {
        title: "MSBTE Marks-to-Points Formula",
        body: `This is a ${q.marks}-mark question: write ${q.marks} crisp, underlined bullet points${q.marks >= 4 ? " + 1 neat diagram or example" : ""}. No long essays needed!`
      },
      revision: {
        title: "Smart catch — save it for a quick retry!",
        body: "Mark this question for Retry Later so it appears at the top of your Paper Summary before exam day."
      }
    };

    const coachMsg = coachMessages[ch.blocker] || (
      ch.confidence === "confused" || ch.feeling === "blank"
        ? {
            title: "Still confused? Zero stress — let's break it down simply",
            body: "This topic is flagged in your Weak Areas. Read the simple everyday example right here or watch the matched video before moving on."
          }
        : ch.confidence === "unsure"
          ? {
              title: "Might forget in the exam? Lock it in now",
              body: "Save this to your Retry Queue or glance at the visual diagram once more so it sticks."
            }
          : {
              title: "Flagged for gentle revision — totally okay!",
              body: "Spotting tricky questions now is how you turn weak areas into guaranteed exam marks. Pick a quick fix below:"
            }
    );

    const hintCue = linkedTopic && ((linkedTopic.deep && linkedTopic.deep.dailyLife) || linkedTopic.analogy)
      ? ((linkedTopic.deep && linkedTopic.deep.dailyLife) || linkedTopic.analogy)
      : q.diagramTip
        ? `Think visually: ${q.diagramTip}`
        : (q.answer && q.answer[0] ? `Starter clue: ${q.answer[0].slice(0, 72)}…` : "Try breaking your answer into 1 clear point per mark.");

    const paperStats = estimatePaperScore(paper);

    app.innerHTML = `
      <div class="view-enter">
        <div class="exam-workspace">
          <aside class="exam-sidebar">
            <button type="button" class="btn btn-sm btn-ghost" id="backPapersBtn" style="justify-content:flex-start;">← All Papers</button>
            <div>
              <strong style="display:block;font-size:0.96rem;">${esc(paper.title)}</strong>
              <small style="color:var(--text-muted);">${paperStats.checked}/${paperStats.total} checked • Est. ${paperStats.estimated}/70M</small>
            </div>
            <div class="q-strip" style="margin:0;" aria-label="Jump to question">
              ${qs.map((item, i) => {
                const ic = pChecks[item.id] || {};
                let cls = "";
                if (i === state.activeQIdx) cls = "active";
                else if (ic.solved === "none" || ic.feeling === "blank" || ic.confidence === "confused") cls = "checked-none";
                else if (ic.solved === "partial" || ic.confidence === "unsure" || ic.retry) cls = "checked-partial";
                else if (ic.solved === "full") cls = "checked-full";
                return `<button type="button" class="q-dot ${cls}" data-q-idx="${i}" title="${esc(item.label)}${ic.retry ? " (Marked for Retry)" : ""}">${esc(item.label.replace(/^Q\./, ""))}${ic.retry ? " 🔁" : ""}</button>`;
              }).join("")}
            </div>
            <button type="button" class="btn btn-sm btn-primary" id="finishPaperBtn">Finish &amp; Paper Summary →</button>
          </aside>

          <article class="exam-sheet">
            <div class="badges-row">
              <span class="badge badge-marks">${esc(q.label)}</span>
              <span class="badge badge-imp">${esc(q.marks)} Marks</span>
              <span class="badge badge-unit">${esc(q.unit || "")}</span>
              ${ch.retry ? `<span class="badge badge-retry">🔁 Retry Later</span>` : ""}
            </div>

          ${rules[q.qGroup] ? `<div class="rule-note">📌 ${esc(q.qGroup)}: ${esc(rules[q.qGroup])}</div>` : ""}

          <div class="question-prompt">${esc(q.prompt)}</div>
          ${q.table ? renderMiniTable(q.table) : ""}

          ${!ch.revealed ? `
            <div class="pre-reveal-actions">
              <button type="button" class="btn btn-primary" id="revealAnsBtn">
                ✅ I'm Done — Show Key Points
              </button>
              <button type="button" class="btn" id="toggleHintBtn">
                💡 ${ch.hintShown ? "Hide Hint" : "Need a Small Hint"}
              </button>
              <button type="button" class="btn btn-soft-danger" id="stuckRevealBtn">
                😵 Finding It Difficult — Show Answer &amp; Help Me
              </button>
            </div>

            ${ch.hintShown ? `
              <div class="hint-drawer">
                <div class="hint-drawer-title">💡 Gentle Hint (No full answer spoiler)</div>
                <p>${esc(hintCue)}</p>
                ${q.diagramTip && linkedTopic && linkedTopic.analogy ? `<small>🖊️ <strong>Visual Clue:</strong> ${esc(q.diagramTip)}</small>` : ""}
                ${linkedTopic && linkedTopic.tip ? `<small>⚡ <strong>Exam Tip:</strong> ${esc(linkedTopic.tip)}</small>` : ""}
              </div>
            ` : ""}
          ` : `
            <div class="answer-reveal-box">
              <h4>Simple MSBTE Exam-Ready Key Points</h4>
              <ul class="simple-bullets">
                ${(q.answer || []).map((a) => `<li><span>${esc(a)}</span></li>`).join("")}
              </ul>
              ${q.formula ? `<div class="formula-chip">${esc(q.formula)}</div>` : ""}
              ${q.code ? `<div class="code-block">${esc(q.code)}</div>` : ""}
              ${q.diagramTip ? `<div class="tip-line" style="margin-bottom:0;">🖊️ <strong>Diagram Tip for Full Marks:</strong> ${esc(q.diagramTip)}</div>` : ""}
            </div>

            <div class="self-check-panel">
              <div class="self-check-group">
                <p>1. How did this question feel?</p>
                <div class="tap-row">
                  <button type="button" class="tap-btn ${ch.feeling === "easy" ? "sel-easy" : ""}" data-feel="easy">😌 Easy</button>
                  <button type="button" class="tap-btn ${ch.feeling === "medium" ? "sel-medium" : ""}" data-feel="medium">🤔 Medium</button>
                  <button type="button" class="tap-btn ${ch.feeling === "hard" ? "sel-hard" : ""}" data-feel="hard">😰 Hard</button>
                  <button type="button" class="tap-btn ${ch.feeling === "blank" ? "sel-hard" : ""}" data-feel="blank">😵 Totally Blank</button>
                </div>
              </div>

              <div class="self-check-group">
                <p>2. Did you solve it &amp; how well?</p>
                <div class="tap-row">
                  <button type="button" class="tap-btn ${ch.solved === "full" ? "sel-full" : ""}" data-solve="full">✅ Solved Fully</button>
                  <button type="button" class="tap-btn ${ch.solved === "partial" ? "sel-partial" : ""}" data-solve="partial">🟡 Partially Solved</button>
                  <button type="button" class="tap-btn ${ch.solved === "none" ? "sel-none" : ""}" data-solve="none">❌ Couldn't Solve</button>
                </div>
              </div>

              <div class="self-check-group">
                <p>3. Are you sure about this question if it comes in the exam?</p>
                <div class="tap-row">
                  <button type="button" class="tap-btn ${ch.confidence === "sure" ? "sel-easy" : ""}" data-conf="sure">💯 100% Sure</button>
                  <button type="button" class="tap-btn ${ch.confidence === "mostly" ? "sel-info" : ""}" data-conf="mostly">🤞 Mostly Sure</button>
                  <button type="button" class="tap-btn ${ch.confidence === "unsure" ? "sel-medium" : ""}" data-conf="unsure">😬 Might Forget</button>
                  <button type="button" class="tap-btn ${ch.confidence === "confused" ? "sel-hard" : ""}" data-conf="confused">❓ Still Confused</button>
                </div>
              </div>

              ${showBlockerPrompt ? `
                <div class="self-check-group self-check-followup">
                  <p>4. What made it difficult? <span class="subtle-hint">(Pick one for tailored help)</span></p>
                  <div class="tap-row">
                    <button type="button" class="tap-btn ${ch.blocker === "concept" ? "sel-info" : ""}" data-blocker="concept">🧠 Concept isn't clear</button>
                    <button type="button" class="tap-btn ${ch.blocker === "formula" ? "sel-info" : ""}" data-blocker="formula">📐 Forgot formula / diagram</button>
                    <button type="button" class="tap-btn ${ch.blocker === "writing" ? "sel-info" : ""}" data-blocker="writing">✍️ Unsure how to write points</button>
                    <button type="button" class="tap-btn ${ch.blocker === "revision" ? "sel-info" : ""}" data-blocker="revision">🔁 Just need quick revision</button>
                  </div>
                </div>
              ` : ""}
            </div>

            ${isMastered ? `
              <div class="mastered-card">
                <strong>🌟 Locked in! You're exam-ready on this question.</strong>
                <span>Great confidence — move on to the next question to keep your momentum going.</span>
              </div>
            ` : ""}

            ${needsRescue ? `
              <div class="rescue-card ${ch.confidence === "unsure" && ch.feeling !== "hard" && ch.feeling !== "blank" && ch.solved !== "none" ? "rescue-gentle" : ""}">
                <strong>${esc(coachMsg.title)}</strong>
                <p>${esc(coachMsg.body)}</p>
                <div class="rescue-actions">
                  ${linkedTopic ? `<button type="button" class="btn btn-sm btn-analogy" id="inlineExplainBtn">🏡 ${ch.inlineExplain ? "Hide" : "Show"} Simple Daily-Life Explanation</button>` : ""}
                  ${q.topicId ? `<button type="button" class="btn btn-primary btn-sm" id="relearnBtn">📖 Open Full Lesson (2 min)</button>` : ""}
                  ${q.video && q.video.url ? `<a class="btn btn-video btn-sm" href="${esc(q.video.url)}" target="_blank" rel="noopener">▶ Watch Exact Fix Video</a>` : ""}
                  <button type="button" class="btn btn-sm ${ch.retry ? "btn-retry-active" : ""}" id="toggleRetryBtn">
                    ${ch.retry ? "✅ Marked for Retry" : "🔁 Mark for Retry Later"}
                  </button>
                </div>

                ${ch.inlineExplain && linkedTopic ? `
                  <div class="inline-learn-box">
                    ${linkedTopic.anim ? `
                      <div class="cinema-frame" style="margin-bottom:14px;">
                        <video class="manim-video" autoplay muted loop playsinline controls src="${esc(linkedTopic.anim.mp4)}"></video>
                        <div class="cinema-meta-strip">
                          <strong>🎬 Visual Explanation: ${esc(linkedTopic.anim.title)}</strong>
                          <span style="color:#94a3b8;">${esc(linkedTopic.anim.examTip || linkedTopic.anim.subtitle)}</span>
                        </div>
                      </div>
                    ` : ""}
                    ${linkedTopic.deep && linkedTopic.deep.plain ? `
                      <div class="editorial-why" style="margin-bottom:12px;">
                        <strong>💬 In Simple Words — ${esc(linkedTopic.title)}</strong>
                        <p>${esc(linkedTopic.deep.plain)}</p>
                      </div>
                    ` : ""}
                    <div class="analogy-box" style="margin:0 0 12px;">
                      <div class="analogy-label">🏡 Normal Daily-Life Example</div>
                      <p>${esc((linkedTopic.deep && linkedTopic.deep.dailyLife) || linkedTopic.analogy || "")}</p>
                    </div>
                    ${linkedTopic.deep && linkedTopic.deep.example ? `<p style="margin:0 0 10px;font-size:0.9rem;color:var(--text-muted);line-height:1.55;"><strong>🔎 Quick Example:</strong> ${esc(linkedTopic.deep.example)}</p>` : ""}
                    ${!linkedTopic.anim && linkedTopic.svg ? `<div class="svg-stage" style="margin:10px 0;">${linkedTopic.svg}</div>` : ""}
                    ${linkedTopic.tip ? `<div class="tip-line" style="margin:8px 0 0;">⚡ <strong>Remember for Exam:</strong> ${esc(linkedTopic.tip)}</div>` : ""}
                  </div>
                ` : ""}
              </div>
            ` : ""}
          `}

          <div class="card-nav-footer">
            <button type="button" class="btn" id="prevQBtn" ${state.activeQIdx === 0 ? "disabled" : ""}>← Prev Q</button>
            <span style="font-size:0.84rem;color:var(--text-muted);">${state.activeQIdx + 1} / ${qs.length}</span>
            <button type="button" class="btn btn-primary" id="nextQBtn">
              ${state.activeQIdx < qs.length - 1 ? "Next Q →" : "See Paper Summary →"}
            </button>
          </div>
        </article>
        </div>
      </div>
    `;

    function updateCheck(patch) {
      if (!state.paperChecks[paper.id]) state.paperChecks[paper.id] = {};
      state.paperChecks[paper.id][q.id] = Object.assign(
        { revealed: false, hintShown: false, feeling: null, solved: null, confidence: null, blocker: null, inlineExplain: false, retry: false },
        state.paperChecks[paper.id][q.id],
        patch,
        { ts: Date.now() }
      );
      saveState();
      render();
    }

    document.getElementById("backPapersBtn").addEventListener("click", () => {
      state.activePaperId = null; state.paperSummaryMode = false; saveState(); render();
    });
    document.getElementById("finishPaperBtn").addEventListener("click", () => {
      state.paperSummaryMode = true; saveState(); render();
    });
    app.querySelectorAll("[data-q-idx]").forEach((b) => b.addEventListener("click", () => {
      state.activeQIdx = parseInt(b.dataset.qIdx, 10); saveState(); render();
    }));

    const revBtn = document.getElementById("revealAnsBtn");
    if (revBtn) revBtn.addEventListener("click", () => updateCheck({ revealed: true }));

    const hintBtn = document.getElementById("toggleHintBtn");
    if (hintBtn) hintBtn.addEventListener("click", () => updateCheck({ hintShown: !ch.hintShown }));

    const stuckBtn = document.getElementById("stuckRevealBtn");
    if (stuckBtn) stuckBtn.addEventListener("click", () => {
      updateCheck({ revealed: true, feeling: "hard", solved: "none", confidence: "confused", inlineExplain: !!linkedTopic });
      toast("No worries — here are the key points + simple explanation!");
    });

    app.querySelectorAll("[data-feel]").forEach((b) => b.addEventListener("click", () => updateCheck({ feeling: b.dataset.feel })));
    app.querySelectorAll("[data-solve]").forEach((b) => b.addEventListener("click", () => updateCheck({ solved: b.dataset.solve })));
    app.querySelectorAll("[data-conf]").forEach((b) => b.addEventListener("click", () => updateCheck({ confidence: b.dataset.conf })));
    app.querySelectorAll("[data-blocker]").forEach((b) => b.addEventListener("click", () => {
      const nextBlocker = ch.blocker === b.dataset.blocker ? null : b.dataset.blocker;
      const autoRetry = nextBlocker === "revision" ? true : ch.retry;
      updateCheck({ blocker: nextBlocker, retry: autoRetry });
    }));

    const inlineExpBtn = document.getElementById("inlineExplainBtn");
    if (inlineExpBtn) inlineExpBtn.addEventListener("click", () => updateCheck({ inlineExplain: !ch.inlineExplain }));

    const retryBtn = document.getElementById("toggleRetryBtn");
    if (retryBtn) retryBtn.addEventListener("click", () => {
      const nextRetry = !ch.retry;
      updateCheck({ retry: nextRetry });
      toast(nextRetry ? "Saved to your Retry Queue!" : "Removed from Retry Queue.");
    });

    const relearn = document.getElementById("relearnBtn");
    if (relearn) relearn.addEventListener("click", () => switchTab("syllabus", { topicId: q.topicId }));

    document.getElementById("prevQBtn").addEventListener("click", () => {
      if (state.activeQIdx > 0) { state.activeQIdx -= 1; saveState(); render(); }
    });
    document.getElementById("nextQBtn").addEventListener("click", () => {
      if (state.activeQIdx < qs.length - 1) state.activeQIdx += 1;
      else state.paperSummaryMode = true;
      saveState(); render(); window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function renderPaperSummary(app, subj, paper) {
    const s = estimatePaperScore(paper);
    const shakyCount = s.unsure + s.confused;
    const hardOrBlank = s.hard + s.blank;

    app.innerHTML = `
      <div class="view-enter focus-col">
        <div class="card">
          <div class="badges-row">
            <span class="badge badge-marks">Paper Summary</span>
            <span class="badge badge-unit">${esc(paper.title)}</span>
          </div>
          <h1 style="margin:0 0 6px;">Estimated Score: ${s.estimated} / 70 Marks</h1>
          <p style="margin:0;color:var(--text-muted);">
            Calculated using real MSBTE best-of rules across the ${s.checked}/${s.total} questions you checked.
            ${s.estimated >= 28 ? "Passing target (28M) reached! 🎉" : "Keep going — revise the topics below to comfortably clear 28M+."}
          </p>

          <div class="stat-row">
            <div class="stat-box"><strong style="color:var(--success);">${s.full}</strong><span>Solved Fully</span></div>
            <div class="stat-box"><strong style="color:var(--primary);">${s.sure}</strong><span>100% Sure</span></div>
            <div class="stat-box"><strong style="color:var(--warn);">${shakyCount}</strong><span>Unsure / Confused</span></div>
            <div class="stat-box"><strong style="color:var(--danger);">${hardOrBlank}</strong><span>Hard / Blank</span></div>
            <div class="stat-box"><strong style="color:var(--analogy);">${s.retryCount}</strong><span>Marked for Retry</span></div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:20px;">
            <p class="section-label" style="margin:0;">Questions &amp; Topics to Revise Next (${s.reviseList.length})</p>
            ${s.reviseList.length > 0 ? `<button type="button" class="btn btn-sm btn-primary" id="practiceFirstWeakBtn">🔁 Practice First Tricky Q →</button>` : ""}
          </div>

          ${s.reviseList.length === 0 ? `
            <p style="color:var(--success);font-weight:600;margin-top:12px;">Amazing! No hard, unsure, or unsolved questions flagged in this paper. 🌟</p>
          ` : `
            <div class="status-list" style="margin-top:12px;">
              ${s.reviseList.map(({ q, qIdx, reasons }) => `
                <div class="status-row">
                  <div style="flex:1;min-width:200px;">
                    <strong>${esc(q.label)} (${esc(q.marks)}M)</strong>
                    <div style="font-size:0.86rem;color:var(--text-muted);">${esc(q.prompt.slice(0, 90))}${q.prompt.length > 90 ? "…" : ""}</div>
                    ${reasons && reasons.length ? `
                      <div class="reason-pills">
                        ${reasons.map((r) => `<span class="reason-pill">${esc(r)}</span>`).join("")}
                      </div>
                    ` : ""}
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm" data-jump-q="${qIdx}">Retry Q</button>
                    ${q.topicId ? `<button type="button" class="btn btn-sm btn-primary" data-rev-topic="${esc(q.topicId)}">Re-learn</button>` : ""}
                    ${q.video && q.video.url ? `<a class="btn btn-sm btn-video" href="${esc(q.video.url)}" target="_blank" rel="noopener">Watch ▶</a>` : ""}
                  </div>
                </div>
              `).join("")}
            </div>
          `}

          <div class="card-nav-footer">
            <button type="button" class="btn" id="backToPaperQsBtn">← Review Questions</button>
            <button type="button" class="btn btn-primary" id="allPapersBtn">All Papers</button>
          </div>
        </div>
      </div>
    `;

    const firstWeakBtn = document.getElementById("practiceFirstWeakBtn");
    if (firstWeakBtn && s.reviseList.length > 0) {
      firstWeakBtn.addEventListener("click", () => {
        state.activeQIdx = s.reviseList[0].qIdx;
        state.paperSummaryMode = false;
        saveState(); render();
      });
    }
    app.querySelectorAll("[data-jump-q]").forEach((b) => b.addEventListener("click", () => {
      state.activeQIdx = parseInt(b.dataset.jumpQ, 10);
      state.paperSummaryMode = false;
      saveState(); render();
    }));
    app.querySelectorAll("[data-rev-topic]").forEach((b) => b.addEventListener("click", () => {
      switchTab("syllabus", { topicId: b.dataset.revTopic });
    }));
    document.getElementById("backToPaperQsBtn").addEventListener("click", () => {
      state.paperSummaryMode = false; saveState(); render();
    });
    document.getElementById("allPapersBtn").addEventListener("click", () => {
      state.activePaperId = null; state.paperSummaryMode = false; saveState(); render();
    });
  }

  function renderTests(app) {
    const subj = getSubject(state.activeSubject);
    const quizzes = (subj && subj.quizzes) || [];

    if (state.activeQuizId) {
      const quiz = quizzes.find((q) => q.id === state.activeQuizId);
      if (quiz) return renderActiveQuiz(app, subj, quiz);
      state.activeQuizId = null;
    }

    const topicStats = getTopicStats(subj);
    const weak = Object.values(topicStats).filter((x) => x.status === "weak");
    const revise = Object.values(topicStats).filter((x) => x.status === "revise");
    const strong = Object.values(topicStats).filter((x) => x.status === "strong");

    app.innerHTML = `
      <div class="view-enter focus-col">
        <div class="page-head">
          <h1>🎯 ${esc(subj.short)} — Quick Self-Tests</h1>
          <p>Short 1-minute diagnostic checks with instant 1–2 line simple explanations.</p>
        </div>

        <div class="paper-grid" style="margin-bottom:28px;">
          ${quizzes.map((qz) => {
            const res = state.quizResults[qz.id];
            return `
              <div class="card card-compact" style="display:flex;flex-direction:column;gap:10px;">
                <div class="badges-row" style="margin-bottom:0;">
                  <span class="badge badge-unit">${esc(qz.unit)}</span>
                  <span class="badge badge-marks">${qz.questions.length} MCQs</span>
                  ${res ? `<span class="badge ${res.score / res.total >= 0.8 ? "badge-ok" : "badge-warn"}">Best: ${res.score}/${res.total}</span>` : ""}
                </div>
                <h3 style="margin:0;">${esc(qz.title)}</h3>
                <button type="button" class="btn btn-primary btn-sm" style="align-self:flex-start;" data-start-quiz="${esc(qz.id)}">
                  ${res ? "Retake Check →" : "Start Check →"}
                </button>
              </div>
            `;
          }).join("")}
        </div>

        <div class="card">
          <p class="section-label">Weak-Topic Detector (${esc(subj.short)})</p>
          <p style="margin:0 0 16px;font-size:0.9rem;color:var(--text-muted);">
            Combines your Self-Test scores and Paper Self-Checks automatically.
          </p>
          ${renderBucket("🔴 Weak / Trouble Area (<50% or Hard/Unsolved)", weak, "badge-bad")}
          ${renderBucket("🟡 Needs Quick Revision (50–79%)", revise, "badge-warn")}
          ${renderBucket("🟢 Strong (80%+ or Mastered)", strong, "badge-ok")}
          ${weak.length + revise.length + strong.length === 0 ? `
            <p style="color:var(--text-muted);margin:0;">Complete a quick self-test or self-check a paper question to unlock your weak-topic map!</p>
          ` : ""}
        </div>
      </div>
    `;

    app.querySelectorAll("[data-start-quiz]").forEach((b) => b.addEventListener("click", () => {
      state.activeQuizId = b.dataset.startQuiz;
      state.activeQuizIdx = 0;
      saveState(); render();
    }));
    app.querySelectorAll("[data-jump-topic]").forEach((b) => b.addEventListener("click", () => {
      switchTab("syllabus", { topicId: b.dataset.jumpTopic });
    }));
  }

  function renderBucket(heading, items, badgeClass) {
    if (!items.length) return "";
    return `
      <div style="margin-bottom:16px;">
        <div class="badges-row" style="margin-bottom:8px;">
          <span class="badge ${badgeClass}">${esc(heading)} • ${items.length}</span>
        </div>
        <div class="status-list">
          ${items.map((x) => `
            <div class="status-row">
              <span><strong>${esc(x.topic.title)}</strong> <small style="color:var(--text-muted);">(${esc(x.topic.unitId)}${x.pct !== null ? ` • ${x.pct}%` : ""})</small></span>
              <button type="button" class="btn btn-sm" data-jump-topic="${esc(x.topic.id)}">Re-learn →</button>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderActiveQuiz(app, subj, quiz) {
    const qs = quiz.questions || [];
    const res = state.quizResults[quiz.id] || { answers: {}, score: 0, total: qs.length };
    if (!state.quizConfidence) state.quizConfidence = {};
    const confMap = state.quizConfidence[quiz.id] || {};
    if (state.activeQuizIdx >= qs.length) state.activeQuizIdx = 0;
    const q = qs[state.activeQuizIdx];
    const picked = res.answers[q.id];
    const answered = picked !== undefined;
    const isRight = answered && picked === q.ans;
    const qConf = confMap[q.id] || null;
    const linkedTopic = q.topicId ? findTopic(subj, q.topicId) : null;
    const showQuizFix = answered && (!isRight || qConf === "unsure");
    const quizHintKey = `${quiz.id}::${q.id}`;
    const showInlineAnalogy = !!sessionRevealedImps[quizHintKey];
    const allDone = Object.keys(res.answers).length === qs.length;

    app.innerHTML = `
      <div class="view-enter focus-col">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <button type="button" class="btn btn-sm btn-ghost" id="exitQuizBtn">← All Self-Tests</button>
          <span style="font-size:0.88rem;color:var(--text-muted);">${esc(quiz.title)} • ${state.activeQuizIdx + 1}/${qs.length}</span>
        </div>

        <div class="card micro-card">
          <div class="badges-row">
            <span class="badge badge-unit">${esc(q.unit || quiz.unit)}</span>
            <span class="badge badge-marks">Question ${state.activeQuizIdx + 1}</span>
          </div>
          <div class="question-prompt">${esc(q.q)}</div>

          <div class="quiz-options">
            ${(q.options || []).map((opt, idx) => {
              let cls = "";
              if (answered) {
                if (idx === q.ans) cls = "correct";
                else if (idx === picked) cls = "wrong";
              }
              return `<button type="button" class="quiz-opt ${cls}" data-opt="${idx}" ${answered ? "disabled" : ""}>${esc(opt)}</button>`;
            }).join("")}
          </div>

          ${answered ? `
            <div class="quiz-explain">
              <strong>${isRight ? "✅ Spot on!" : "❌ Not quite:"}</strong>
              ${esc(q.explain || "")}
            </div>

            <div class="self-check-panel" style="margin-top:14px;padding:14px 16px;">
              <div class="self-check-group">
                <p>Were you sure about this question?</p>
                <div class="tap-row">
                  <button type="button" class="tap-btn ${qConf === "sure" ? "sel-easy" : ""}" data-qconf="sure">💯 100% Sure</button>
                  <button type="button" class="tap-btn ${qConf === "guess" ? "sel-info" : ""}" data-qconf="guess">🤞 Educated Guess</button>
                  <button type="button" class="tap-btn ${qConf === "unsure" ? "sel-hard" : ""}" data-qconf="unsure">🎲 Wild Guess / Still Unsure</button>
                </div>
              </div>
            </div>

            ${showQuizFix ? `
              <div class="rescue-card ${isRight ? "rescue-gentle" : ""}">
                <strong>${isRight ? "Good honesty — let's make sure you really know it!" : "No stress — let's clear this concept in 1 minute"}</strong>
                <p>${isRight ? "Even if a guess worked today, tapping an explanation below makes sure you nail it in the real MSBTE exam." : "This topic is flagged for quick revision so you can master it easily."}</p>
                <div class="rescue-actions">
                  ${linkedTopic ? `<button type="button" class="btn btn-sm btn-analogy" id="quizAnalogyBtn">🏡 ${showInlineAnalogy ? "Hide" : "Show"} Daily-Life Example</button>` : ""}
                  ${q.topicId ? `<button type="button" class="btn btn-primary btn-sm" id="quizRelearnBtn">📖 Re-learn Simply (2 min)</button>` : ""}
                  ${linkedTopic && linkedTopic.video && linkedTopic.video.url ? `<a class="btn btn-video btn-sm" href="${esc(linkedTopic.video.url)}" target="_blank" rel="noopener">▶ Watch Fix Video</a>` : ""}
                </div>
                ${showInlineAnalogy && linkedTopic ? `
                  <div class="inline-learn-box">
                    ${linkedTopic.deep && linkedTopic.deep.plain ? `
                      <div class="editorial-why" style="margin-bottom:10px;">
                        <strong>💬 In Simple Words — ${esc(linkedTopic.title)}</strong>
                        <p>${esc(linkedTopic.deep.plain)}</p>
                      </div>
                    ` : ""}
                    <div class="analogy-box" style="margin:0;">
                      <div class="analogy-label">🏡 Normal Daily-Life Example</div>
                      <p>${esc((linkedTopic.deep && linkedTopic.deep.dailyLife) || linkedTopic.analogy || "")}</p>
                    </div>
                  </div>
                ` : ""}
              </div>
            ` : ""}
          ` : ""}

          ${allDone ? `
            <div class="tip-line" style="margin-top:16px;margin-bottom:0;">
              🎉 <strong>Quiz Score: ${res.score} / ${qs.length}</strong> (${Math.round((res.score / qs.length) * 100)}%) — saved to your Profile & Weak-Topic Detector!
            </div>
          ` : ""}

          <div class="card-nav-footer">
            <button type="button" class="btn" id="prevQzBtn" ${state.activeQuizIdx === 0 ? "disabled" : ""}>← Prev</button>
            <button type="button" class="btn btn-ghost btn-sm" id="resetQzBtn">Reset</button>
            <button type="button" class="btn btn-primary" id="nextQzBtn">
              ${state.activeQuizIdx < qs.length - 1 ? "Next Q →" : "Finish →"}
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("exitQuizBtn").addEventListener("click", () => {
      state.activeQuizId = null; saveState(); render();
    });
    app.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => {
      const idx = parseInt(b.dataset.opt, 10);
      const answers = Object.assign({}, res.answers, { [q.id]: idx });
      const score = qs.filter((item) => answers[item.id] === item.ans).length;
      state.quizResults[quiz.id] = { answers, score, total: qs.length, ts: Date.now() };
      saveState(); render();
    }));
    app.querySelectorAll("[data-qconf]").forEach((b) => b.addEventListener("click", () => {
      if (!state.quizConfidence[quiz.id]) state.quizConfidence[quiz.id] = {};
      state.quizConfidence[quiz.id][q.id] = b.dataset.qconf;
      saveState(); render();
    }));
    const qAnaBtn = document.getElementById("quizAnalogyBtn");
    if (qAnaBtn) qAnaBtn.addEventListener("click", () => {
      sessionRevealedImps[quizHintKey] = !sessionRevealedImps[quizHintKey];
      render();
    });
    const qRelearnBtn = document.getElementById("quizRelearnBtn");
    if (qRelearnBtn) qRelearnBtn.addEventListener("click", () => switchTab("syllabus", { topicId: q.topicId }));
    document.getElementById("resetQzBtn").addEventListener("click", () => {
      delete state.quizResults[quiz.id];
      if (state.quizConfidence) delete state.quizConfidence[quiz.id];
      state.activeQuizIdx = 0;
      saveState(); render();
    });
    document.getElementById("prevQzBtn").addEventListener("click", () => {
      if (state.activeQuizIdx > 0) { state.activeQuizIdx -= 1; saveState(); render(); }
    });
    document.getElementById("nextQzBtn").addEventListener("click", () => {
      if (state.activeQuizIdx < qs.length - 1) state.activeQuizIdx += 1;
      else state.activeQuizId = null;
      saveState(); render();
    });
  }

  function renderProfile(app) {
    const list = getSubjectsList();
    const ratings = list.map((s) => ({ subj: s, r: getSubjectRating(s) }));
    const strongest = ratings.slice().sort((a, b) => b.r.mastery - a.r.mastery)[0];
    const focusNext = ratings.slice().sort((a, b) => a.r.mastery - b.r.mastery)[0];

    app.innerHTML = `
      <div class="view-enter">
        <div class="page-head">
          <h1>👤 My Profile &amp; Subject Ratings</h1>
          <p>Your progress saves automatically on this device. No login needed.</p>
        </div>

        <div class="card card-compact" style="margin-bottom:20px;">
          <div class="name-row">
            <input type="text" id="studentNameInput" class="text-input" placeholder="Enter your name (optional)" value="${esc(state.studentName)}">
            <button type="button" class="btn btn-primary btn-sm" id="saveNameBtn">Save Name</button>
            <button type="button" class="btn btn-sm" id="exportBtn">Export JSON</button>
            <button type="button" class="btn btn-sm" id="importBtn">Import JSON</button>
            <button type="button" class="btn btn-sm btn-ghost" id="resetAllBtn" style="color:var(--danger);">Reset All</button>
          </div>
        </div>

        ${strongest && focusNext ? `
          <div class="insights-grid">
            <div class="insight-card strong">
              <small>Your Strongest Subject</small>
              <strong>${esc(strongest.subj.icon)} ${esc(strongest.subj.name)}</strong>
              <span style="color:var(--text-muted);font-size:0.9rem;">${strongest.r.mastery}% • ${esc(strongest.r.stars)}</span>
            </div>
            <div class="insight-card focus">
              <small>Focus Here Next</small>
              <strong>${esc(focusNext.subj.icon)} ${esc(focusNext.subj.name)}</strong>
              <span style="color:var(--text-muted);font-size:0.9rem;">${focusNext.r.mastery}% • ${focusNext.r.weakTopics.length} weak topics flagged</span>
            </div>
          </div>
        ` : ""}

        <p class="section-label">Subject-Wise Skill Ratings (30% Lessons + 30% Self-Tests + 40% Paper Checks)</p>
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${ratings.map(({ subj, r }) => `
            <div class="card card-compact">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
                <div>
                  <strong style="font-size:1.05rem;">${esc(subj.icon)} ${esc(subj.name)}</strong>
                  <span class="subject-code" style="margin-left:6px;">${esc(subj.code)}</span>
                </div>
                <span class="badge ${r.tone === "good" ? "badge-ok" : r.tone === "mid" ? "badge-warn" : "badge-bad"}">${esc(r.stars)} • ${r.mastery}%</span>
              </div>
              <div class="meter-track" style="margin-bottom:12px;">
                <div class="meter-fill ${r.tone}" style="width:${r.mastery}%"></div>
              </div>
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;font-size:0.85rem;color:var(--text-muted);">
                <div style="display:flex;flex-wrap:wrap;gap:14px;">
                  <span>Lessons: <strong>${r.cardsDone}/${r.cardsTotal}</strong></span>
                  <span>Papers Tried: <strong>${r.papersTouched}/${r.papersTotal}</strong></span>
                  <span>Hard Marked: <strong>${r.hardCount}</strong></span>
                  <span>Quiz: <strong>${r.qTotal ? `${r.qRight}/${r.qTotal}` : "—"}</strong></span>
                </div>
                <button type="button" class="btn btn-sm btn-primary" data-fix-subj="${esc(subj.code)}">
                  ${r.weakTopics.length ? `Fix ${r.weakTopics.length} Weak Topics →` : `Practice ${esc(subj.short)} →`}
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    document.getElementById("saveNameBtn").addEventListener("click", () => {
      state.studentName = document.getElementById("studentNameInput").value.trim();
      saveState(); toast("Name saved! 👋");
    });
    document.getElementById("exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "msbte-an5k-progress.json";
      a.click();
      URL.revokeObjectURL(a.href);
      toast("Progress backup downloaded");
    });
    document.getElementById("importBtn").addEventListener("click", () => {
      document.getElementById("importFileInput").click();
    });
    document.getElementById("resetAllBtn").addEventListener("click", () => {
      if (!confirm("Reset all saved progress on this device? This cannot be undone.")) return;
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      applyTheme();
      render();
      toast("All progress cleared");
    });
    app.querySelectorAll("[data-fix-subj]").forEach((b) => b.addEventListener("click", () => {
      const code = b.dataset.fixSubj;
      const subj = getSubject(code);
      const weak = getSubjectRating(subj).weakTopics;
      if (weak.length) switchTab("syllabus", { subject: code, topicId: weak[0].topic.id });
      else switchTab("tests", { subject: code });
    }));
  }

  function renderVisualStudio(app) {
    const subj = getSubject(state.activeSubject);
    if (!subj) return;
    const anims = subj.animations || [];
    if (state.activeAnimIdx >= anims.length) state.activeAnimIdx = 0;
    const current = anims[state.activeAnimIdx];

    app.innerHTML = `
      <div class="view-enter">
        <div class="page-head" style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;">
          <div>
            <h1>🎬 ${esc(subj.icon)} ${esc(subj.short)} — Visual Animations &amp; Interactive Lab</h1>
            <p>Watch each concept come alive visually, then try it yourself in the interactive practice lab below.</p>
          </div>
          ${subj.officialScheme ? `<span class="badge badge-unit">${esc(subj.officialScheme.specTable)}</span>` : ""}
        </div>

        ${anims.length ? `
          <section class="studio-split">
            <div class="studio-playlist" role="tablist" aria-label="Choose animation">
              <p class="section-label" style="margin:0 0 6px;">${esc(subj.short)} Animated Lessons (${anims.length} Videos)</p>
              ${anims.map((a, idx) => `
                <button type="button" class="studio-tab ${idx === state.activeAnimIdx ? "active" : ""}" data-anim-idx="${idx}">
                  <span class="studio-tab-unit">🎬 ${esc(a.unit)}</span>
                  <strong>${esc(a.title)}</strong>
                </button>
              `).join("")}
            </div>

            <div class="cinema-stage">
              <div class="cinema-frame">
                <video id="studioVideoEl" class="manim-video cinema-video" style="border:0;border-radius:0;" controls playsinline autoplay muted loop src="${esc(current.mp4)}"></video>
              </div>
              <div class="cinema-controls-bar">
                <div class="speed-group">
                  <span class="subtle-hint">Speed:</span>
                  <button type="button" class="chip" data-vid-speed="0.75">0.75×</button>
                  <button type="button" class="chip active" data-vid-speed="1">1×</button>
                  <button type="button" class="chip" data-vid-speed="1.25">1.25×</button>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm" id="studioReplayBtn">↺ Replay</button>
                  ${current.topicIds && current.topicIds[0] ? `<button type="button" class="btn btn-sm btn-primary" id="studioOpenTopicBtn">📖 Open Full Lesson →</button>` : ""}
                </div>
              </div>
              <div class="cinema-info">
                <h3>${esc(current.title)}</h3>
                <p>${esc(current.subtitle)}</p>
                ${current.examTip ? `<div class="tip-line" style="margin:10px 0 0;">⚡ <strong>MSBTE Exam Key:</strong> ${esc(current.examTip)}</div>` : ""}
              </div>
            </div>
          </section>
        ` : ""}

        <section style="padding-top:28px;">
          <div id="interactiveLabMount"></div>
        </section>
      </div>
    `;

    app.querySelectorAll("[data-anim-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeAnimIdx = parseInt(b.dataset.animIdx, 10);
        saveState();
        render();
      });
    });

    const vid = document.getElementById("studioVideoEl");
    app.querySelectorAll("[data-vid-speed]").forEach((b) => {
      b.addEventListener("click", () => {
        if (vid) vid.playbackRate = parseFloat(b.dataset.vidSpeed);
        app.querySelectorAll("[data-vid-speed]").forEach((x) => x.classList.toggle("active", x === b));
      });
    });

    const repBtn = document.getElementById("studioReplayBtn");
    if (repBtn && vid) repBtn.addEventListener("click", () => { vid.currentTime = 0; vid.play(); });

    const topicBtn = document.getElementById("studioOpenTopicBtn");
    if (topicBtn && current && current.topicIds && current.topicIds[0]) {
      topicBtn.addEventListener("click", () => switchTab("syllabus", { topicId: current.topicIds[0] }));
    }

    const labMount = document.getElementById("interactiveLabMount");
    if (labMount && window.MSBTE_LABS) {
      window.MSBTE_LABS.mount(subj.code, labMount);
    }
  }

  // --------------------------------------------------------------------------
  // Main Render Dispatch & Global Events
  // --------------------------------------------------------------------------
  function render() {
    applyTheme();
    syncHeader();
    const app = document.getElementById("app");
    if (!app) return;
    switch (state.activeTab) {
      case "syllabus": renderSyllabus(app); break;
      case "studio": renderVisualStudio(app); break;
      case "imps": renderImps(app); break;
      case "papers": renderPapers(app); break;
      case "tests": renderTests(app); break;
      case "profile": renderProfile(app); break;
      default: renderHome(app); break;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Ensure activeSubject exists in loaded data
    const list = getSubjectsList();
    if (list.length && !getSubject(state.activeSubject)) {
      state.activeSubject = list[0].code;
    }

    document.getElementById("brandHomeBtn").addEventListener("click", () => switchTab("home"));
    document.getElementById("subjectQuickSelect").addEventListener("change", (e) => {
      state.activeSubject = e.target.value;
      state.activeUnit = null;
      state.activeTopicIdx = 0;
      state.activePaperId = null;
      state.paperSummaryMode = false;
      state.activeQuizId = null;
      saveState(); render();
    });
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState(); applyTheme();
    });
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.getElementById("importFileInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state = Object.assign(defaultState(), parsed);
          saveState(); render(); toast("Progress restored! ✅");
        } catch (_) {
          toast("Invalid backup JSON file");
        }
      };
      reader.readAsText(file);
    });

    // Gentle keyboard nav for single-card views
    document.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) return;
      if (state.activeTab === "syllabus") {
        if (e.key === "ArrowRight") { const b = document.getElementById("nextCardBtn"); if (b) b.click(); }
        if (e.key === "ArrowLeft") { const b = document.getElementById("prevCardBtn"); if (b) b.click(); }
      } else if (state.activeTab === "papers" && state.activePaperId && !state.paperSummaryMode) {
        if (e.key === "ArrowRight") { const b = document.getElementById("nextQBtn"); if (b) b.click(); }
        if (e.key === "ArrowLeft") { const b = document.getElementById("prevQBtn"); if (b) b.click(); }
      }
    });

    render();
  });
})();
