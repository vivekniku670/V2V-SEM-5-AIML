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
      cardsDone: {},     // { [subjCode]: { [topicId]: true } }
      impDone: {},       // { [subjCode]: { [impId]: true } }
      paperChecks: {},   // { [paperId]: { [qId]: { revealed, feeling, solved, ts } } }
      quizResults: {},   // { [quizId]: { answers: { [qId]: optIdx }, score, total, ts } }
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
      if (!res || !res.answers) return;
      (quiz.questions || []).forEach((q) => {
        if (res.answers[q.id] === undefined) return;
        const entry = map[q.topicId];
        if (!entry) return;
        entry.quizTotal += 1;
        if (res.answers[q.id] === q.ans) entry.quizRight += 1;
      });
    });

    // Aggregate paper self-checks
    (subj.papers || []).forEach((paper) => {
      const checks = state.paperChecks[paper.id] || {};
      (paper.questions || []).forEach((q) => {
        const ch = checks[q.id];
        if (!ch || (!ch.solved && !ch.feeling)) return;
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
        if (!ch || (!ch.solved && !ch.feeling)) return;
        touched = true;
        let val = 0.5;
        if (ch.solved === "full") val = 1.0;
        else if (ch.solved === "partial") val = 0.55;
        else if (ch.solved === "none") val = 0.05;
        if (ch.feeling === "easy") val = Math.min(1, val + 0.05);
        if (ch.feeling === "hard") {
          val = Math.max(0, val - 0.1);
          hardCount += 1;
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
    let easy = 0, medium = 0, hard = 0;
    let full = 0, partial = 0, none = 0;
    const reviseList = [];

    (paper.questions || []).forEach((q) => {
      const ch = checks[q.id];
      if (!ch || (!ch.solved && !ch.feeling)) return;
      checked += 1;
      if (ch.feeling === "easy") easy += 1;
      else if (ch.feeling === "medium") medium += 1;
      else if (ch.feeling === "hard") hard += 1;

      let frac = 0;
      if (ch.solved === "full") { full += 1; frac = 1; }
      else if (ch.solved === "partial") { partial += 1; frac = 0.5; }
      else if (ch.solved === "none") { none += 1; frac = 0; }

      const earned = q.marks * frac;
      const g = q.qGroup || "Q.1";
      if (!groupScores[g]) groupScores[g] = [];
      groupScores[g].push(earned);

      if (ch.feeling === "hard" || ch.solved === "none") {
        reviseList.push({ q, ch });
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
      easy, medium, hard,
      full, partial, none,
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
    const list = getSubjectsList();
    if (sel) {
      sel.innerHTML = list.map((s) =>
        `<option value="${esc(s.code)}" ${s.code === state.activeSubject ? "selected" : ""}>${esc(s.icon)} ${esc(s.short)} (${esc(s.code)})</option>`
      ).join("");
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
  function renderHome(app) {
    const list = getSubjectsList();
    const active = getSubject(state.activeSubject);
    const greetName = state.studentName ? `, ${esc(state.studentName)}` : "";

    app.innerHTML = `
      <div class="view-enter">
        <div class="hero-greeting">
          <div>
            <h1>Take it one tiny step at a time${greetName} 👋</h1>
            <p>10th-grade simple notes, inline visuals, and zero-typing MSBTE exam practice.</p>
          </div>
          ${active ? `
            <button type="button" class="btn btn-primary" data-go="syllabus">
              Continue ${esc(active.short)} →
            </button>
          ` : ""}
        </div>

        <div class="quick-actions">
          <button type="button" class="btn btn-sm" data-go="syllabus">📖 Visual Syllabus</button>
          <button type="button" class="btn btn-sm" data-go="imps">🔥 Super 25 IMPs</button>
          <button type="button" class="btn btn-sm" data-go="papers">📝 Solve Papers (PYQ + Practice)</button>
          <button type="button" class="btn btn-sm" data-go="tests">🎯 Self-Tests</button>
          <button type="button" class="btn btn-sm" data-go="profile">👤 My Profile</button>
        </div>

        <p class="section-label">Your Sem 5 Subjects (${list.length} loaded offline)</p>
        <div class="subject-grid">
          ${list.map((s) => {
            const r = getSubjectRating(s);
            const isSelected = active && s.code === active.code;
            const unitCount = (s.units || []).length;
            const pyqCount = (s.papers || []).filter((p) => p.type === "pyq").length;
            const pracCount = (s.papers || []).filter((p) => p.type === "practice").length;
            return `
              <button type="button" class="subject-card ${isSelected ? "selected" : ""}" data-pick-subject="${esc(s.code)}">
                <div class="subject-card-top">
                  <span class="subject-icon">${esc(s.icon)}</span>
                  <span class="subject-code">${esc(s.code)}</span>
                </div>
                <div>
                  <h3>${esc(s.name)}</h3>
                  <div class="subject-meta">
                    <span>${unitCount} Units</span>
                    <span>• ${r.cardsTotal} Cards</span>
                    <span>• ${pyqCount} PYQ / ${pracCount} Practice</span>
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
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;

    app.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.go));
    });
    app.querySelectorAll("[data-pick-subject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab("syllabus", { subject: btn.dataset.pickSubject });
        toast("Switched subject");
      });
    });
  }

  function renderSyllabus(app) {
    const subj = getSubject(state.activeSubject);
    if (!subj || !(subj.units || []).length) {
      app.innerHTML = `<div class="empty-state card"><h3>Content coming soon</h3><p>No syllabus cards loaded for this subject yet.</p></div>`;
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
    const unitDone = topics.filter((t) => doneMap[t.id]).length;
    const isDone = !!doneMap[topic.id];

    const badgesHtml = [
      `<span class="badge badge-unit">Unit ${unit.num} • Card ${state.activeTopicIdx + 1} of ${topics.length}</span>`,
      topic.marks ? `<span class="badge badge-marks">${esc(topic.marks)}</span>` : "",
      (topic.badges || []).includes("imp") ? `<span class="badge badge-imp">🔥 Super 25 IMP</span>` : "",
      (topic.badges || []).includes("fav") ? `<span class="badge badge-fav">⭐ Past Exam Favorite</span>` : "",
      (topic.badges || []).includes("repeat") ? `<span class="badge badge-repeat">🔁 High Repeat</span>` : ""
    ].join("");

    app.innerHTML = `
      <div class="view-enter focus-col">
        <div class="page-head" style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;">
          <div>
            <h1>${esc(subj.icon)} ${esc(subj.short)} — Visual Syllabus</h1>
            <p>One small idea at a time • ${unitDone}/${topics.length} cards completed in Unit ${unit.num}</p>
          </div>
          <button type="button" class="btn btn-sm" id="toggleJumpBtn">
            ${state.showTopicJump ? "Hide topic list" : "Jump to topic"}
          </button>
        </div>

        <div class="pill-strip" role="tablist" aria-label="Units">
          ${subj.units.map((u) => `
            <button type="button" class="pill ${u.id === unit.id ? "active" : ""}" data-unit="${esc(u.id)}">
              U${u.num}: ${esc(u.title.split(" ").slice(0, 2).join(" "))}${u.marks ? ` (${u.marks}M)` : ""}
            </button>
          `).join("")}
        </div>

        ${state.showTopicJump ? `
          <div class="topic-jump-grid">
            ${topics.map((t, i) => `
              <button type="button" class="topic-jump-btn ${i === state.activeTopicIdx ? "active" : ""} ${doneMap[t.id] ? "done" : ""}" data-jump-idx="${i}">
                <span>${i + 1}. ${esc(t.title)}</span>
                <span>${doneMap[t.id] ? "✅" : "○"}</span>
              </button>
            `).join("")}
          </div>
        ` : ""}

        <article class="card micro-card">
          <div class="badges-row">${badgesHtml}</div>
          <h2 class="micro-title">${esc(topic.title)}</h2>

          ${topic.analogy ? `
            <div class="analogy-box">
              <strong>Think of it like this (10th-grade analogy)</strong>
              ${esc(topic.analogy)}
            </div>
          ` : ""}

          ${topic.svg ? `<div class="visual-stage">${topic.svg}</div>` : ""}

          <ul class="simple-bullets">
            ${(topic.bullets || []).slice(0, 4).map((b) => `<li><span>${esc(b)}</span></li>`).join("")}
          </ul>

          ${topic.formula ? `<div class="formula-chip">${esc(topic.formula)}</div>` : ""}
          ${topic.tip ? `<div class="tip-line">💡 <strong>Exam Tip:</strong> ${esc(topic.tip)}</div>` : ""}

          ${renderVideoStrip(topic.video, "Confused? Watch the exact lecture ▶")}

          <div class="card-nav-footer">
            <button type="button" class="btn" id="prevCardBtn" ${state.activeTopicIdx === 0 ? "disabled" : ""}>
              ← Previous
            </button>

            <button type="button" class="btn ${isDone ? "btn-success-soft" : "btn-ghost"}" id="toggleDoneBtn">
              ${isDone ? "✅ Got It!" : "Mark as Got It"}
            </button>

            <button type="button" class="btn btn-primary" id="nextCardBtn">
              ${state.activeTopicIdx < topics.length - 1 ? "Next Step →" : "Next Unit →"}
            </button>
          </div>
        </article>
      </div>
    `;

    app.querySelectorAll("[data-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeUnit = btn.dataset.unit;
        state.activeTopicIdx = 0;
        saveState();
        render();
      });
    });
    const jumpBtn = document.getElementById("toggleJumpBtn");
    if (jumpBtn) jumpBtn.addEventListener("click", () => {
      state.showTopicJump = !state.showTopicJump;
      saveState();
      render();
    });
    app.querySelectorAll("[data-jump-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTopicIdx = parseInt(btn.dataset.jumpIdx, 10);
        state.showTopicJump = false;
        saveState();
        render();
      });
    });

    document.getElementById("prevCardBtn").addEventListener("click", () => {
      if (state.activeTopicIdx > 0) {
        state.activeTopicIdx -= 1;
        saveState();
        render();
      }
    });

    document.getElementById("toggleDoneBtn").addEventListener("click", () => {
      if (!state.cardsDone[subj.code]) state.cardsDone[subj.code] = {};
      if (state.cardsDone[subj.code][topic.id]) {
        delete state.cardsDone[subj.code][topic.id];
      } else {
        state.cardsDone[subj.code][topic.id] = true;
        toast("Nice! Card marked done ✅");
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

    const units = ["ALL"].concat((subj.units || []).map((u) => u.id));
    const marksList = ["ALL", "2", "4", "6"];
    const tagSet = new Set(["ALL"]);
    allImps.forEach((im) => (im.tags || []).forEach((t) => tagSet.add(t)));

    const filtered = allImps.filter((im) => {
      if (state.impFilterUnit !== "ALL" && im.unit !== state.impFilterUnit) return false;
      if (state.impFilterMarks !== "ALL" && String(im.marks) !== state.impFilterMarks) return false;
      if (state.impFilterTag !== "ALL" && !(im.tags || []).includes(state.impFilterTag)) return false;
      return true;
    });

    app.innerHTML = `
      <div class="view-enter focus-col">
        <div class="page-head">
          <h1>🔥 ${esc(subj.short)} — Super 25 IMP Vault</h1>
          <p>Tap any question to reveal simple bulleted answers. Showing ${filtered.length} of ${allImps.length} high-yield questions.</p>
        </div>

        <div class="pill-strip">
          ${units.map((u) => `<button type="button" class="pill ${state.impFilterUnit === u ? "active" : ""}" data-imp-unit="${esc(u)}">${u === "ALL" ? "All Units" : esc(u)}</button>`).join("")}
        </div>
        <div class="pill-strip">
          ${marksList.map((m) => `<button type="button" class="pill ${state.impFilterMarks === m ? "active" : ""}" data-imp-marks="${esc(m)}">${m === "ALL" ? "All Marks" : `${m} Marks`}</button>`).join("")}
        </div>
        <div class="pill-strip">
          ${Array.from(tagSet).map((tg) => `<button type="button" class="pill ${state.impFilterTag === tg ? "active" : ""}" data-imp-tag="${esc(tg)}">${tg === "ALL" ? "All Tags" : esc(tg)}</button>`).join("")}
        </div>

        ${filtered.length === 0 ? `
          <div class="card empty-state"><h3>No matching IMP questions</h3><p>Try clearing one of the filter pills above.</p></div>
        ` : filtered.map((im) => {
          const open = !!sessionRevealedImps[im.id];
          const revised = !!doneMap[im.id];
          return `
            <div class="card card-compact">
              <div class="badges-row">
                <span class="badge badge-unit">${esc(im.unit)}</span>
                <span class="badge badge-marks">${esc(im.marks)} Marks</span>
                ${(im.tags || []).map((tg) => `<span class="badge ${tg.toLowerCase().includes("repeat") ? "badge-repeat" : "badge-imp"}">${esc(tg)}</span>`).join("")}
                ${revised ? `<span class="badge badge-ok">✓ Revised</span>` : ""}
              </div>
              <p class="question-prompt" style="font-size:1.06rem;margin-bottom:14px;">${esc(im.question)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <button type="button" class="btn btn-sm ${open ? "btn-ghost" : "btn-primary"}" data-toggle-imp="${esc(im.id)}">
                  ${open ? "Hide Answer" : "Show Simple Answer"}
                </button>
                <button type="button" class="btn btn-sm ${revised ? "btn-success-soft" : ""}" data-mark-imp="${esc(im.id)}">
                  ${revised ? "✓ Revised" : "Mark Revised"}
                </button>
                ${im.topicId ? `<button type="button" class="btn btn-sm btn-ghost" data-jump-topic="${esc(im.topicId)}">📖 Learn Card</button>` : ""}
              </div>

              ${open ? `
                <div class="answer-reveal-box">
                  <h4>Simple Exam-Ready Points</h4>
                  <ul class="simple-bullets" style="margin-bottom:10px;">
                    ${(im.answer || []).map((a) => `<li><span>${esc(a)}</span></li>`).join("")}
                  </ul>
                  ${im.formula ? `<div class="formula-chip">${esc(im.formula)}</div>` : ""}
                  ${im.code ? `<div class="code-block">${esc(im.code)}</div>` : ""}
                  ${im.diagramTip ? `<div class="tip-line" style="margin-bottom:12px;">🖊️ <strong>Diagram Tip:</strong> ${esc(im.diagramTip)}</div>` : ""}
                  ${renderVideoStrip(im.video, "Need a quick explanation?")}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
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
          <p>Solve in your notebook or mentally, one question at a time, then self-check in 2 taps.</p>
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
            <h3>No ${state.paperFilterType === "pyq" ? "actual PYQ papers" : "practice papers"} in NotebookLM for ${esc(subj.short)}</h3>
            <p>${state.paperFilterType === "pyq" ? "Only Super 25 / Q-Bank PDFs exist for this subject — try the Practice Papers tab!" : "Coming soon."}</p>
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
                    <span class="badge ${p.type === "pyq" ? "badge-fav" : "badge-marks"}">${p.type === "pyq" ? "Actual MSBTE PYQ" : "Pre-Generated Practice"}</span>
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
    const ch = pChecks[q.id] || { revealed: false, feeling: null, solved: null };
    const rules = (window.MSBTE_DATA.meta.paperFormat && window.MSBTE_DATA.meta.paperFormat.rules) || {};
    const needsRescue = ch.feeling === "hard" || ch.solved === "none";

    app.innerHTML = `
      <div class="view-enter focus-col">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          <button type="button" class="btn btn-sm btn-ghost" id="backPapersBtn">← All Papers</button>
          <strong style="font-size:0.9rem;color:var(--text-muted);">${esc(paper.title)}</strong>
          <button type="button" class="btn btn-sm" id="finishPaperBtn">Finish & Summary</button>
        </div>

        <div class="q-strip" aria-label="Jump to question">
          ${qs.map((item, i) => {
            const ic = pChecks[item.id] || {};
            let cls = "";
            if (i === state.activeQIdx) cls = "active";
            else if (ic.solved === "full") cls = "checked-full";
            else if (ic.solved === "partial") cls = "checked-partial";
            else if (ic.solved === "none") cls = "checked-none";
            return `<button type="button" class="q-dot ${cls}" data-q-idx="${i}">${esc(item.label.replace(/^Q\./, ""))}</button>`;
          }).join("")}
        </div>

        <article class="card micro-card">
          <div class="badges-row">
            <span class="badge badge-marks">${esc(q.label)}</span>
            <span class="badge badge-imp">${esc(q.marks)} Marks</span>
            <span class="badge badge-unit">${esc(q.unit || "")}</span>
          </div>

          ${rules[q.qGroup] ? `<div class="rule-note">📌 ${esc(q.qGroup)}: ${esc(rules[q.qGroup])}</div>` : ""}

          <div class="question-prompt">${esc(q.prompt)}</div>
          ${q.table ? renderMiniTable(q.table) : ""}

          ${!ch.revealed ? `
            <div style="margin-top:24px;">
              <button type="button" class="btn btn-primary" id="revealAnsBtn">
                I'm Done — Show Key Points
              </button>
            </div>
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
            </div>

            ${needsRescue ? `
              <div class="rescue-card">
                <strong>Flagged for gentle revision — totally okay!</strong>
                <p>This topic is added to your Weak Areas so you won't miss it before the exam.</p>
                <div class="rescue-actions">
                  ${q.topicId ? `<button type="button" class="btn btn-primary btn-sm" id="relearnBtn">Re-learn Simply (2 min)</button>` : ""}
                  ${q.video && q.video.url ? `<a class="btn btn-video btn-sm" href="${esc(q.video.url)}" target="_blank" rel="noopener">Watch Exact Fix Video ▶</a>` : ""}
                </div>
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
    `;

    function updateCheck(patch) {
      if (!state.paperChecks[paper.id]) state.paperChecks[paper.id] = {};
      state.paperChecks[paper.id][q.id] = Object.assign({ revealed: true, feeling: null, solved: null }, state.paperChecks[paper.id][q.id], patch, { ts: Date.now() });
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

    app.querySelectorAll("[data-feel]").forEach((b) => b.addEventListener("click", () => updateCheck({ feeling: b.dataset.feel })));
    app.querySelectorAll("[data-solve]").forEach((b) => b.addEventListener("click", () => updateCheck({ solved: b.dataset.solve })));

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
            <div class="stat-box"><strong style="color:var(--warn);">${s.partial}</strong><span>Partial</span></div>
            <div class="stat-box"><strong style="color:var(--danger);">${s.none}</strong><span>Couldn't Solve</span></div>
            <div class="stat-box"><strong style="color:var(--danger);">${s.hard}</strong><span>Marked Hard</span></div>
          </div>

          <p class="section-label">Topics to Revise Next (${s.reviseList.length})</p>
          ${s.reviseList.length === 0 ? `
            <p style="color:var(--success);font-weight:600;">Amazing! No hard or unsolved questions flagged in this paper. 🌟</p>
          ` : `
            <div class="status-list">
              ${s.reviseList.map(({ q }) => `
                <div class="status-row">
                  <div>
                    <strong>${esc(q.label)} (${esc(q.marks)}M)</strong>
                    <div style="font-size:0.86rem;color:var(--text-muted);">${esc(q.prompt.slice(0, 90))}${q.prompt.length > 90 ? "…" : ""}</div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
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
    if (state.activeQuizIdx >= qs.length) state.activeQuizIdx = 0;
    const q = qs[state.activeQuizIdx];
    const picked = res.answers[q.id];
    const answered = picked !== undefined;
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
              <strong>${picked === q.ans ? "✅ Spot on!" : "❌ Not quite:"}</strong>
              ${esc(q.explain || "")}
            </div>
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
    document.getElementById("resetQzBtn").addEventListener("click", () => {
      delete state.quizResults[quiz.id];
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
          <p>Everything saves automatically on your device in <code>localStorage</code>. Zero login required.</p>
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

        <p class="section-label">Subject-Wise Skill Ratings (30% Cards + 30% Self-Tests + 40% Paper Checks)</p>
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
                  <span>Cards: <strong>${r.cardsDone}/${r.cardsTotal}</strong></span>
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
