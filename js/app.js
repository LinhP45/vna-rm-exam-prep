(function () {
  "use strict";

  const STORAGE_KEY = "vna_rm_prep_v1";
  const DEFAULT_STATE = {
    startDate: "2027-01-01",
    readTheory: {},     // { [dayNum]: true }
    answers: {},        // { [blockKey]: { [qid]: optionIdx } }
    submitted: {},      // { [blockKey]: true }
    mistakes: [],       // array of qids
    bookmarks: [],      // array of qids
    openHints: {},      // { [blockKey + ":" + qid]: true }
    optionOrders: {},   // { [blockKey]: { [qid]: [0,1,2,3] } }
    studySeconds: 0,
    scratchpad: "",
    calcHistory: []
  };

  let state = loadState();
  let currentView = "dashboard"; // dashboard | day | vault | bookmarks | formulas | glossary
  let currentDay = 1;
  let currentBlock = 1; // 1 | 2 | 3
  let timerInterval = null;
  let timerRemaining = 0;
  let timerRunning = false;
  let timerTotalRef = 0;

  const mainEl = document.getElementById("main-content");
  const sidebarDaysEl = document.getElementById("sidebar-days");

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const merged = Object.assign(structuredClone(DEFAULT_STATE), parsed);
      // Prune any stale question IDs removed after curriculum cleanup (e.g. E1/E4)
      const qBank = (window.VNA_DATA && window.VNA_DATA.questions) || {};
      merged.mistakes = (merged.mistakes || []).filter(id => !!qBank[id]);
      merged.bookmarks = (merged.bookmarks || []).filter(id => !!qBank[id]);
      return merged;
    } catch (e) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore quota errors
    }
    updateSidebarBadges();
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getTodayDayNumber() {
    const start = new Date(state.startDate + "T00:00:00");
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.floor((today - start) / 86400000) + 1;
    return diff; // 1..9 is active study window
  }

  function getDayObj(dayNum) {
    return window.VNA_DATA.days.find(d => d.day === dayNum) || window.VNA_DATA.days[0];
  }

  function getBlockKey(dayNum, blockNum) {
    return `d${dayNum}-b${blockNum}`;
  }

  function getBlockQuestionIds(dayObj, blockNum) {
    if (blockNum === 1) return dayObj.reading.questionIds;
    if (blockNum === 2) return dayObj.block2Ids;
    return dayObj.block3Ids;
  }

  function getDayProgress(dayObj) {
    const b1Ids = dayObj.reading.questionIds;
    const b2Ids = dayObj.block2Ids;
    const b3Ids = dayObj.block3Ids;
    const theoryDone = state.readTheory[dayObj.day] ? 1 : 0;

    const a1 = state.answers[getBlockKey(dayObj.day, 1)] || {};
    const a2 = state.answers[getBlockKey(dayObj.day, 2)] || {};
    const a3 = state.answers[getBlockKey(dayObj.day, 3)] || {};

    const doneQ =
      b1Ids.filter(id => a1[id] !== undefined).length +
      b2Ids.filter(id => a2[id] !== undefined).length +
      b3Ids.filter(id => a3[id] !== undefined).length;
    const totalQ = b1Ids.length + b2Ids.length + b3Ids.length;
    const pct = Math.round(((doneQ + theoryDone * 3) / (totalQ + 3)) * 100);
    return { doneQ, totalQ, pct, theoryDone: !!theoryDone };
  }

  function getOverallStats() {
    let totalAnswered = 0;
    let totalCorrect = 0;
    let daysCompleted = 0;

    window.VNA_DATA.days.forEach(d => {
      const prog = getDayProgress(d);
      if (prog.pct >= 100) daysCompleted++;
      [1, 2, 3].forEach(b => {
        const key = getBlockKey(d.day, b);
        const ids = getBlockQuestionIds(d, b);
        const ans = state.answers[key] || {};
        // For exam mode unsubmitted blocks, don't count accuracy until submitted
        if (d.phase === "exam" && b >= 2 && !state.submitted[key]) return;
        ids.forEach(id => {
          if (ans[id] !== undefined && window.VNA_DATA.questions[id]) {
            totalAnswered++;
            if (ans[id] === window.VNA_DATA.questions[id].answer) totalCorrect++;
          }
        });
      });
    });

    const totalPossible = window.VNA_DATA.days.reduce((s, d) =>
      s + d.reading.questionIds.length + d.block2Ids.length + d.block3Ids.length, 0);
    const totalDoneAny = window.VNA_DATA.days.reduce((s, d) => s + getDayProgress(d).doneQ, 0);
    const accuracy = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
    const pct = totalPossible ? Math.round((totalDoneAny / totalPossible) * 100) : 0;

    return { totalDoneAny, totalPossible, pct, accuracy, totalCorrect, totalAnswered, daysCompleted };
  }

  function updateSidebarBadges() {
    document.getElementById("nav-vault-count").textContent = state.mistakes.length;
    document.getElementById("nav-bookmark-count").textContent = state.bookmarks.length;

    const todayNum = getTodayDayNumber();
    sidebarDaysEl.innerHTML = window.VNA_DATA.days.map(d => {
      const p = getDayProgress(d);
      const cls = [
        "side-day-btn",
        currentView === "day" && currentDay === d.day ? "active" : "",
        d.day === todayNum ? "today" : "",
        p.pct >= 100 ? "done" : ""
      ].join(" ");
      return `<button class="${cls}" data-day="${d.day}">D${d.day}<small>${p.pct}%</small></button>`;
    }).join("");

    sidebarDaysEl.querySelectorAll(".side-day-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        openDay(Number(btn.dataset.day), 1);
        closeMobileSidebar();
      });
    });

    document.querySelectorAll(".nav-item").forEach(el => {
      el.classList.toggle("active", el.dataset.view === currentView);
    });
  }

  function addMistake(qid) {
    if (!state.mistakes.includes(qid)) state.mistakes.push(qid);
  }
  function removeMistake(qid) {
    state.mistakes = state.mistakes.filter(x => x !== qid);
  }
  function toggleBookmark(qid) {
    if (state.bookmarks.includes(qid)) {
      state.bookmarks = state.bookmarks.filter(x => x !== qid);
      toast("Đã bỏ đánh dấu câu hỏi");
    } else {
      state.bookmarks.push(qid);
      toast("Đã đánh dấu câu hỏi ⭐");
    }
    saveState();
  }

  // ===== Timer =====
  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
  }

  function setTimerMinutes(mins) {
    stopTimer();
    timerRemaining = mins * 60;
    timerTotalRef = mins * 60;
    renderTimerDisplay();
  }

  function renderTimerDisplay() {
    const el = document.getElementById("timer-display");
    if (!el) return;
    const m = Math.floor(timerRemaining / 60);
    const s = timerRemaining % 60;
    el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    el.classList.toggle("urgent", timerRemaining > 0 && timerRemaining <= 120);
    const toggleBtn = document.getElementById("timer-toggle");
    if (toggleBtn) toggleBtn.textContent = timerRunning ? "⏸ Tạm dừng" : "▶ Bắt đầu";
  }

  function chime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 660;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 350);
    } catch (e) {}
  }

  function toggleTimer() {
    if (timerRunning) {
      stopTimer();
      renderTimerDisplay();
      return;
    }
    if (timerRemaining <= 0) timerRemaining = timerTotalRef || 1200;
    timerRunning = true;
    timerInterval = setInterval(() => {
      if (timerRemaining > 0) {
        timerRemaining--;
        state.studySeconds++;
        if (state.studySeconds % 15 === 0) saveState();
        renderTimerDisplay();
      } else {
        stopTimer();
        saveState();
        chime();
        toast("⏰ Hết giờ cho Block này! Hãy nghỉ ngắn hoặc nộp bài.");
        renderTimerDisplay();
      }
    }, 1000);
    renderTimerDisplay();
  }

  // ===== Navigation =====
  function openView(view) {
    stopTimer();
    currentView = view;
    updateSidebarBadges();
    if (view === "dashboard") renderDashboard();
    else if (view === "vault") renderVault();
    else if (view === "bookmarks") renderBookmarks();
    else if (view === "formulas") renderFormulas();
    else if (view === "glossary") renderGlossary();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openDay(dayNum, blockNum = 1) {
    stopTimer();
    currentView = "day";
    currentDay = dayNum;
    currentBlock = blockNum;
    const d = getDayObj(dayNum);
    const mins = blockNum === 1 ? d.blocks.b1Time : blockNum === 2 ? d.blocks.b2Time : d.blocks.b3Time;
    setTimerMinutes(mins);
    updateSidebarBadges();
    renderDayWorkspace(d);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===== View: Dashboard =====
  function renderDashboard() {
    const st = getOverallStats();
    const todayNum = getTodayDayNumber();
    const clampedToday = todayNum >= 1 && todayNum <= 9 ? todayNum : (todayNum < 1 ? 1 : 9);
    const daysLeft = Math.max(0, 9 - todayNum + 1);
    const countdownText = todayNum < 1
      ? `Chưa bắt đầu`
      : todayNum <= 9
        ? `Còn ${daysLeft} ngày`
        : `Đã hoàn thành 9 ngày`;
    const minsStudied = Math.round(state.studySeconds / 60);

    const dayCards = window.VNA_DATA.days.map(d => {
      const p = getDayProgress(d);
      const isToday = d.day === todayNum;
      const phaseBadge = `<span class="badge badge-${d.phase}">${d.phase === "guided" ? "Guided" : d.phase === "active" ? "Active" : "Exam"}</span>`;
      return `
        <article class="day-card ${isToday ? "is-today" : ""}" data-open-day="${d.day}">
          <div class="day-card-top">
            <span class="day-num">Ngày ${d.day} · ${d.duration}</span>
            <div style="display:flex;gap:5px;align-items:center;">
              ${isToday ? `<span class="badge badge-today">Hôm nay</span>` : ""}
              ${phaseBadge}
            </div>
          </div>
          <h3>${escapeHtml(d.title)}</h3>
          <p>${escapeHtml(d.subtitle)}</p>
          <div class="progress-bar"><div class="progress-fill" style="width:${p.pct}%"></div></div>
          <div class="day-card-meta">
            <span>${p.doneQ}/${p.totalQ} câu ${p.theoryDone ? "· ✓ Lý thuyết" : ""}</span>
            <span>${p.pct}%</span>
          </div>
        </article>`;
    }).join("");

    mainEl.innerHTML = `
      <section class="hero">
        <div>
          <span class="badge badge-today">Chuyên viên Giá cước &amp; Quản trị Doanh thu</span>
          <h1>Lộ trình ôn thi Vietnam Airlines · 9 Ngày</h1>
          <p><strong>100% chuyên môn Kinh tế, Giá cước &amp; Quản trị Doanh thu</strong> (đã loại bỏ hoàn toàn phần Marketing): gồm <strong>206 câu đề gốc</strong> đã làm sạch + <strong>94 câu Kinh tế vi mô, Toán KT, XSTK &amp; RM chuyên sâu</strong> + <strong>9 bài đọc hiểu tiếng Anh kinh tế hàng không</strong> (40 câu) = <strong>340 câu</strong>.</p>
          <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn-gold" id="btn-start-today">🚀 Vào học Ngày ${clampedToday}</button>
            <button class="btn-ghost" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.3);" id="btn-open-formulas">📐 Sổ tay công thức</button>
          </div>
        </div>
        <div class="hero-right">
          <div class="countdown-big">${countdownText}</div>
          <div class="countdown-label">${todayNum >= 1 && todayNum <= 9 ? `Hôm nay là Ngày ${todayNum} / 9 trong kế hoạch` : "Đổi ngày bắt đầu bên dưới nếu cần"}</div>
          <div class="start-date-row">
            <label for="input-start-date">Ngày 1:</label>
            <input type="date" id="input-start-date" value="${state.startDate}">
          </div>
        </div>
      </section>

      <section class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Tiến độ tổng thể</div>
          <div class="kpi-val">${st.pct}%</div>
          <div class="kpi-sub">${st.totalDoneAny}/${st.totalPossible} lượt câu hỏi</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Độ chính xác đã chấm</div>
          <div class="kpi-val">${st.accuracy}%</div>
          <div class="kpi-sub">${st.totalCorrect}/${st.totalAnswered} câu đúng</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Kho câu sai cần ôn</div>
          <div class="kpi-val" style="color:${state.mistakes.length ? "var(--bad)" : "var(--ok)"}">${state.mistakes.length}</div>
          <div class="kpi-sub">${state.mistakes.length ? "Bấm Kho câu sai để vá lỗi" : "Chưa có câu sai tồn đọng"}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Thời gian bấm giờ</div>
          <div class="kpi-val">${minsStudied}′</div>
          <div class="kpi-sub">Hoàn thành ${st.daysCompleted}/9 ngày</div>
        </div>
      </section>

      <section class="phase-strip">
        <div class="phase-box" style="border-top:3px solid #137A4B;">
          <strong>🟢 Ngày 1–3 · Guided Mode (Có hướng dẫn)</strong>
          Gợi ý tư duy mở sẵn, chấm &amp; giải thích tiếng Việt ngay khi chọn đáp án.
        </div>
        <div class="phase-box" style="border-top:3px solid #C99700;">
          <strong>🟡 Ngày 4–6 · Active Mode (Tăng tốc)</strong>
          Ẩn gợi ý (bấm mới xem), tăng độ khó Toán Kinh tế, XSTK &amp; Group/RM.
        </div>
        <div class="phase-box" style="border-top:3px solid #C0392B;">
          <strong>🔴 Ngày 7–9 · Exam Mode (Thực chiến)</strong>
          Khóa gợi ý, bấm giờ nghiêm ngặt, nộp bài mới chấm &amp; gom câu sai vào Vault.
        </div>
      </section>

      <section class="day-grid">${dayCards}</section>
    `;

    document.getElementById("btn-start-today").addEventListener("click", () => openDay(clampedToday, 1));
    document.getElementById("btn-open-formulas").addEventListener("click", () => openView("formulas"));
    document.getElementById("input-start-date").addEventListener("change", (e) => {
      if (e.target.value) {
        state.startDate = e.target.value;
        saveState();
        renderDashboard();
        toast("Đã cập nhật ngày bắt đầu lộ trình!");
      }
    });
    mainEl.querySelectorAll("[data-open-day]").forEach(card => {
      card.addEventListener("click", () => openDay(Number(card.dataset.openDay), 1));
    });
  }

  // ===== View: Day Workspace =====
  function renderDayWorkspace(dayObj) {
    const modeTexts = {
      guided: "<strong>Chế độ Guided Mode (Ngày 1–3):</strong> Gợi ý tư duy &amp; công thức đang <em>mở sẵn</em> ở mỗi câu. Chọn đáp án để chấm và đọc giải thích chi tiết ngay lập tức.",
      active: "<strong>Chế độ Active Mode (Ngày 4–6):</strong> Gợi ý đã được <em>ẩn mặc định</em> để bạn tự suy nghĩ trước (chỉ bấm 'Xem gợi ý' khi thật sự bí). Chấm ngay từng câu.",
      exam: "<strong>Chế độ Exam Mode (Ngày 7–9):</strong> Ở Block 2 &amp; Block 3, <em>gợi ý bị khóa hoàn toàn</em>. Chọn hết đáp án trong thời gian bấm giờ rồi bấm <strong>Nộp bài &amp; Chấm điểm</strong>."
    };

    const prog = getDayProgress(dayObj);
    const b1Done = (state.readTheory[dayObj.day] ? "✓ " : "") + `Block 1 (${dayObj.blocks.b1Time}′)`;
    const b2Label = `Block 2 · ${dayObj.block2Ids.length} câu (${dayObj.blocks.b2Time}′)`;
    const b3Label = `Block 3 · ${dayObj.block3Ids.length} câu (${dayObj.blocks.b3Time}′)`;

    mainEl.innerHTML = `
      <div class="day-header">
        <div class="day-header-top">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <button class="btn-ghost btn-sm" id="btn-back-dash">← Lộ trình</button>
            <span class="badge badge-${dayObj.phase}">${dayObj.phaseLabel}</span>
            <span class="muted" style="font-size:12.5px;font-weight:600;">Tiến độ ngày: ${prog.pct}% (${prog.doneQ}/${prog.totalQ} câu)</span>
          </div>
          <div style="display:flex;gap:6px;">
            ${dayObj.day > 1 ? `<button class="btn-ghost btn-sm" id="btn-prev-day">‹ Ngày ${dayObj.day - 1}</button>` : ""}
            ${dayObj.day < 9 ? `<button class="btn-ghost btn-sm" id="btn-next-day">Ngày ${dayObj.day + 1} ›</button>` : ""}
          </div>
        </div>
        <h2>Ngày ${dayObj.day}: ${escapeHtml(dayObj.title)}</h2>
        <p>${escapeHtml(dayObj.subtitle)}</p>
        <div class="mode-banner mode-${dayObj.phase}">${modeTexts[dayObj.phase]}</div>
      </div>

      <div class="workspace-bar">
        <div class="block-tabs">
          <button class="block-tab ${currentBlock === 1 ? "active" : ""}" data-block="1">📖 ${b1Done}</button>
          <button class="block-tab ${currentBlock === 2 ? "active" : ""}" data-block="2">📝 ${b2Label}</button>
          <button class="block-tab ${currentBlock === 3 ? "active" : ""}" data-block="3">⏱ ${b3Label}</button>
        </div>
        <div class="timer-box">
          <span class="timer-display" id="timer-display">00:00</span>
          <button class="btn-primary btn-sm" id="timer-toggle">▶ Bắt đầu</button>
          <button class="btn-ghost btn-sm" id="timer-reset">↺</button>
        </div>
      </div>

      <div id="block-content"></div>
    `;

    renderTimerDisplay();

    document.getElementById("btn-back-dash").addEventListener("click", () => openView("dashboard"));
    const prev = document.getElementById("btn-prev-day");
    const next = document.getElementById("btn-next-day");
    if (prev) prev.addEventListener("click", () => openDay(dayObj.day - 1, 1));
    if (next) next.addEventListener("click", () => openDay(dayObj.day + 1, 1));

    document.getElementById("timer-toggle").addEventListener("click", toggleTimer);
    document.getElementById("timer-reset").addEventListener("click", () => {
      const mins = currentBlock === 1 ? dayObj.blocks.b1Time : currentBlock === 2 ? dayObj.blocks.b2Time : dayObj.blocks.b3Time;
      setTimerMinutes(mins);
    });

    mainEl.querySelectorAll(".block-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        const b = Number(tab.dataset.block);
        currentBlock = b;
        const mins = b === 1 ? dayObj.blocks.b1Time : b === 2 ? dayObj.blocks.b2Time : dayObj.blocks.b3Time;
        setTimerMinutes(mins);
        renderDayWorkspace(dayObj);
      });
    });

    const contentEl = document.getElementById("block-content");
    if (currentBlock === 1) renderBlock1(dayObj, contentEl);
    else if (currentBlock === 2) renderQuizBlock(contentEl, dayObj.block2Ids, getBlockKey(dayObj.day, 2), dayObj.phase, false);
    else {
      if (dayObj.block3Type === "mistake-drill-note" && state.mistakes.length > 0) {
        const banner = document.createElement("div");
        banner.className = "case-box";
        banner.style.marginTop = "0";
        banner.style.display = "flex";
        banner.style.justifyContent = "space-between";
        banner.style.alignItems = "center";
        banner.style.flexWrap = "wrap";
        banner.style.gap = "10px";
        banner.innerHTML = `
          <div><strong>🎯 Rà lại Kho câu sai:</strong> Bạn đang có <strong>${state.mistakes.length}</strong> câu từng sai tích lũy. Hãy ôn sạch Kho câu sai trước hoặc luyện thêm ${dayObj.block3Ids.length} câu RM trọng tâm dưới đây!</div>
          <button class="btn-gold btn-sm" id="btn-jump-vault">Mở Kho câu sai (${state.mistakes.length}) →</button>
        `;
        contentEl.appendChild(banner);
        banner.querySelector("#btn-jump-vault").addEventListener("click", () => openView("vault"));
      }
      const quizWrap = document.createElement("div");
      contentEl.appendChild(quizWrap);
      renderQuizBlock(quizWrap, dayObj.block3Ids, getBlockKey(dayObj.day, 3), dayObj.phase, false);
    }
  }

  function renderBlock1(dayObj, container) {
    const tb = dayObj.theoryBrief;
    const isRead = !!state.readTheory[dayObj.day];

    const theoryHtml = `
      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
          <h3 style="margin:0;">1A. Tóm tắt kiến thức &amp; Case Study trọng tâm</h3>
          <button class="${isRead ? "btn-ghost" : "btn-primary"} btn-sm" id="btn-mark-read">
            ${isRead ? "✓ Đã đọc xong (bấm để bỏ đánh dấu)" : "Đánh dấu đã đọc xong"}
          </button>
        </div>
        <div style="background:var(--teal-light);border-radius:10px;padding:11px 14px;font-size:13.5px;margin-bottom:10px;">
          <strong>🎯 Mục tiêu buổi học:</strong>
          <ul style="margin:4px 0 0;padding-left:18px;">
            ${tb.objectives.map(o => `<li>${o}</li>`).join("")}
          </ul>
        </div>
        <div class="theory-grid">
          ${tb.sections.map(sec => `
            <div class="theory-section">
              <h4>${sec.heading}</h4>
              <ul>${sec.points.map(p => `<li>${p}</li>`).join("")}</ul>
            </div>
          `).join("")}
        </div>
        <div class="case-box"><strong>💡 ${tb.caseStudy.title}:</strong> ${tb.caseStudy.body}</div>
        <div class="pitfall-box">
          <strong>⚠ Bẫy đề hay gặp:</strong>
          <ul>${tb.pitfalls.map(p => `<li>${p}</li>`).join("")}</ul>
        </div>
      </section>

      <h3 style="margin:18px 0 10px;color:var(--teal);">1B. Bài Đọc hiểu tiếng Anh chuyên ngành (${dayObj.reading.questionIds.length} câu hỏi phân tích)</h3>
      <div class="reading-split">
        <article class="passage-card">
          <span class="badge badge-diff-medium">${escapeHtml(dayObj.reading.level)}</span>
          <h3>${escapeHtml(dayObj.reading.title)}</h3>
          ${dayObj.reading.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join("")}
        </article>
        <div id="rc-quiz-slot"></div>
      </div>
    `;

    container.innerHTML = theoryHtml;

    document.getElementById("btn-mark-read").addEventListener("click", () => {
      if (state.readTheory[dayObj.day]) delete state.readTheory[dayObj.day];
      else {
        state.readTheory[dayObj.day] = true;
        toast("Đã đánh dấu hoàn thành phần Lý thuyết!");
      }
      saveState();
      renderDayWorkspace(dayObj);
    });

    // Reading comprehension uses instant feedback (guided or active hint behavior) so learner learns from text immediately
    const rcPhase = dayObj.phase === "exam" ? "active" : dayObj.phase;
    renderQuizBlock(
      document.getElementById("rc-quiz-slot"),
      dayObj.reading.questionIds,
      getBlockKey(dayObj.day, 1),
      rcPhase,
      true
    );
  }

  function getOptionOrder(blockKey, qid) {
    const o = state.optionOrders && state.optionOrders[blockKey] && state.optionOrders[blockKey][qid];
    return Array.isArray(o) && o.length === 4 ? o : [0, 1, 2, 3];
  }

  function shuffleBlockOptions(blockKey, qids) {
    if (!state.optionOrders) state.optionOrders = {};
    const map = {};
    qids.forEach(id => {
      const arr = [0, 1, 2, 3];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      map[id] = arr;
    });
    state.optionOrders[blockKey] = map;
  }

  // ===== Reusable Quiz Engine =====
  function renderQuizBlock(container, qids, blockKey, phase, isCompact) {
    const isExamMode = phase === "exam";
    const isSubmitted = !!state.submitted[blockKey];
    const ansMap = state.answers[blockKey] || {};

    let answeredCount = 0;
    let correctCount = 0;
    const topicStats = {};

    qids.forEach(id => {
      const q = window.VNA_DATA.questions[id];
      if (!q) return;
      if (ansMap[id] !== undefined) {
        answeredCount++;
        if (ansMap[id] === q.answer) correctCount++;
      }
      if (!topicStats[q.topic]) topicStats[q.topic] = { total: 0, correct: 0 };
      topicStats[q.topic].total++;
      if (ansMap[id] === q.answer) topicStats[q.topic].correct++;
    });

    const showGrades = !isExamMode || isSubmitted;
    const pct = qids.length ? Math.round((correctCount / qids.length) * 100) : 0;

    // Summary header
    const summaryHtml = `
      <div class="quiz-summary">
        <div>
          <div style="font-size:12px;color:var(--muted);font-weight:600;">
            ${isExamMode && !isSubmitted ? "Chế độ Thi thử — chưa chấm điểm" : "Kết quả hiện tại"}
          </div>
          <div class="score-pill">
            ${showGrades ? `${correctCount}/${qids.length} đúng (${pct}%)` : `${answeredCount}/${qids.length} đã chọn`}
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${isExamMode && !isSubmitted ? `<button class="btn-gold" id="btn-submit-top-${blockKey}">Nộp bài &amp; Chấm điểm</button>` : ""}
          <button class="btn-ghost btn-sm" id="btn-retry-${blockKey}">↺ Làm lại phần này</button>
        </div>
        ${showGrades && answeredCount > 0 && !isCompact ? `
          <div class="topic-breakdown">
            ${Object.entries(topicStats).map(([t, v]) => {
              const tp = Math.round((v.correct / v.total) * 100);
              return `<span class="topic-chip">${escapeHtml(t)}: ${v.correct}/${v.total} (${tp}%)</span>`;
            }).join("")}
          </div>
        ` : ""}
      </div>
    `;

    // Navigator pills
    const navHtml = !isCompact ? `
      <div class="q-nav-wrap">
        ${qids.map((id, i) => {
          const q = window.VNA_DATA.questions[id];
          const picked = ansMap[id];
          let cls = "q-pill";
          if (picked !== undefined) {
            if (showGrades) cls += picked === q.answer ? " correct" : " wrong";
            else cls += " selected";
          }
          if (state.bookmarks.includes(id)) cls += " flagged";
          return `<button class="${cls}" data-jump="${blockKey}-${id}">${i + 1}</button>`;
        }).join("")}
      </div>
    ` : "";

    // Question cards
    const cardsHtml = qids.map((id, idx) => {
      const q = window.VNA_DATA.questions[id];
      if (!q) return "";
      const picked = ansMap[id];
      const hasAnswered = picked !== undefined;
      const isRight = hasAnswered && picked === q.answer;
      const isFlagged = state.bookmarks.includes(id);
      const hintKey = `${blockKey}:${id}`;
      const hintOpen = phase === "guided" || !!state.openHints[hintKey];

      let cardCls = "q-card";
      if (showGrades && hasAnswered) cardCls += isRight ? " is-correct" : " is-wrong";

      const order = getOptionOrder(blockKey, id);
      const optsHtml = order.map((origIdx, dispIdx) => {
        const opt = q.options[origIdx];
        const letter = String.fromCharCode(65 + dispIdx);
        let oCls = "opt-btn";
        if (showGrades && hasAnswered) {
          if (origIdx === q.answer) oCls += " correct";
          else if (origIdx === picked) oCls += " wrong";
        } else if (origIdx === picked) {
          oCls += " picked";
        }
        const disabled = showGrades && hasAnswered && (!isExamMode || isSubmitted);
        return `
          <button class="${oCls}" data-q="${id}" data-opt="${origIdx}" ${disabled ? "disabled" : ""}>
            <span class="opt-letter">${letter}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`;
      }).join("");

      let hintHtml = "";
      if (phase === "guided") {
        hintHtml = `<div class="hint-box"><strong>💡 Gợi ý hướng dẫn:</strong> ${escapeHtml(q.hint)}</div>`;
      } else if (phase === "active" && !(showGrades && hasAnswered)) {
        hintHtml = `
          <div class="hint-wrap">
            <button class="btn-ghost btn-sm" data-toggle-hint="${hintKey}">
              ${hintOpen ? "Ẩn gợi ý" : "💡 Xem gợi ý"}
            </button>
            ${hintOpen ? `<div class="hint-box">${escapeHtml(q.hint)}</div>` : ""}
          </div>`;
      }

      let explainHtml = "";
      if (showGrades && (hasAnswered || isSubmitted)) {
        const dispCorrectLetter = String.fromCharCode(65 + order.indexOf(q.answer));
        const statusLabel = !hasAnswered
          ? "⚠ Bạn chưa trả lời câu này."
          : isRight
            ? `✓ Chính xác! Đáp án ${dispCorrectLetter}.`
            : `✕ Chưa đúng. Đáp án đúng là ${dispCorrectLetter}.`;
        explainHtml = `
          <div class="explain-box ${hasAnswered ? (isRight ? "ok" : "bad") : ""}">
            <strong>${statusLabel}</strong><br>${q.explanation}
          </div>`;
      }

      return `
        <article class="${cardCls}" id="${blockKey}-${id}">
          <div class="q-meta">
            <span class="q-num">Câu ${idx + 1}</span>
            <span class="badge badge-diff-${q.difficulty}">${q.difficulty}</span>
            <span>${escapeHtml(q.source)}</span>
            <span>· ${escapeHtml(q.topic)}</span>
            <button class="q-flag-btn ${isFlagged ? "flagged" : ""}" data-flag="${id}">
              ${isFlagged ? "★ Đã đánh dấu" : "☆ Đánh dấu"}
            </button>
          </div>
          <div class="q-stem">${escapeHtml(q.question)}</div>
          <div class="options-list">${optsHtml}</div>
          ${hintHtml}
          ${explainHtml}
        </article>
      `;
    }).join("");

    const submitBarHtml = (isExamMode && !isSubmitted) ? `
      <div class="exam-submit-bar">
        <div>Đã chọn <strong>${answeredCount}/${qids.length}</strong> câu. Hãy kiểm tra các câu chưa làm trước khi nộp!</div>
        <button class="btn-gold" id="btn-submit-bot-${blockKey}">✅ Nộp bài &amp; Chấm điểm</button>
      </div>
    ` : "";

    container.innerHTML = summaryHtml + navHtml + cardsHtml + submitBarHtml;

    // Bind events
    container.querySelectorAll("[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.jump);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    container.querySelectorAll("[data-flag]").forEach(btn => {
      btn.addEventListener("click", () => {
        toggleBookmark(btn.dataset.flag);
        renderQuizBlock(container, qids, blockKey, phase, isCompact);
      });
    });

    container.querySelectorAll("[data-toggle-hint]").forEach(btn => {
      btn.addEventListener("click", () => {
        const hk = btn.dataset.toggleHint;
        state.openHints[hk] = !state.openHints[hk];
        saveState();
        renderQuizBlock(container, qids, blockKey, phase, isCompact);
      });
    });

    container.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.q;
        const optIdx = Number(btn.dataset.opt);
        if (!state.answers[blockKey]) state.answers[blockKey] = {};
        state.answers[blockKey][qid] = optIdx;

        // Immediate grading in non-exam mode
        if (!isExamMode) {
          const q = window.VNA_DATA.questions[qid];
          if (optIdx === q.answer) {
            if (blockKey === "vault") {
              removeMistake(qid);
              toast("Xuất sắc! Đã xóa câu này khỏi Kho câu sai 🎉");
            }
          } else {
            addMistake(qid);
          }
        }
        saveState();
        renderQuizBlock(container, qids, blockKey, phase, isCompact);
      });
    });

    const handleSubmit = () => {
      stopTimer();
      state.submitted[blockKey] = true;
      const ans = state.answers[blockKey] || {};
      let right = 0;
      qids.forEach(id => {
        const q = window.VNA_DATA.questions[id];
        if (!q) return;
        if (ans[id] === q.answer) right++;
        else addMistake(id);
      });
      saveState();
      renderQuizBlock(container, qids, blockKey, phase, isCompact);
      toast(`Đã nộp bài! Kết quả: ${right}/${qids.length} câu đúng.`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const topSub = document.getElementById(`btn-submit-top-${blockKey}`);
    const botSub = document.getElementById(`btn-submit-bot-${blockKey}`);
    if (topSub) topSub.addEventListener("click", handleSubmit);
    if (botSub) botSub.addEventListener("click", handleSubmit);

    document.getElementById(`btn-retry-${blockKey}`).addEventListener("click", () => {
      if (answeredCount > 0 && !confirm("Làm lại sẽ xóa các đáp án đang lưu và xáo trộn lại thứ tự A/B/C/D. Bạn chắc chắn chứ?")) return;
      delete state.answers[blockKey];
      delete state.submitted[blockKey];
      shuffleBlockOptions(blockKey, qids);
      saveState();
      renderQuizBlock(container, qids, blockKey, phase, isCompact);
      toast("Đã xáo trộn lại đáp án A/B/C/D!");
    });
  }

  // ===== View: Mistake Vault =====
  function renderVault() {
    const topics = [...new Set(state.mistakes.map(id => window.VNA_DATA.questions[id]?.topic).filter(Boolean))];
    mainEl.innerHTML = `
      <div class="day-header">
        <div class="day-header-top">
          <span class="badge badge-exam">Mistake Vault</span>
          <div style="display:flex;gap:8px;">
            ${state.mistakes.length ? `<button class="btn-ghost btn-sm" id="btn-clear-vault">Xóa hết danh sách</button>` : ""}
          </div>
        </div>
        <h2>🎯 Kho câu sai (${state.mistakes.length} câu)</h2>
        <p>Mọi câu trả lời sai trong quá trình ôn tập tự động được gom về đây. Trả lời đúng ở đây sẽ tự động gỡ khỏi Kho câu sai!</p>
      </div>
      ${state.mistakes.length === 0 ? `
        <div class="empty-state">
          <h3>Tuyệt vời! Kho câu sai đang trống.</h3>
          <p>Hãy tiếp tục làm bài ở các ngày học — bất kỳ câu nào sai sẽ xuất hiện tại đây để bạn ôn vá.</p>
          <button class="btn-primary" id="vault-go-dash">Về Lộ trình 9 ngày</button>
        </div>
      ` : `
        <div class="filter-bar">
          <select class="select-input" id="vault-topic">
            <option value="">Tất cả chủ đề (${state.mistakes.length})</option>
            ${topics.map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join("")}
          </select>
          <select class="select-input" id="vault-diff">
            <option value="">Mọi độ khó</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
            <option value="very-hard">Very Hard</option>
          </select>
        </div>
        <div id="vault-quiz-slot"></div>
      `}
    `;

    const goDash = document.getElementById("vault-go-dash");
    if (goDash) goDash.addEventListener("click", () => openView("dashboard"));

    const clearBtn = document.getElementById("btn-clear-vault");
    if (clearBtn) clearBtn.addEventListener("click", () => {
      if (!confirm("Xóa toàn bộ câu khỏi Kho câu sai?")) return;
      state.mistakes = [];
      delete state.answers.vault;
      saveState();
      renderVault();
    });

    if (state.mistakes.length) {
      const renderFiltered = () => {
        const tf = document.getElementById("vault-topic").value;
        const df = document.getElementById("vault-diff").value;
        const ids = state.mistakes.filter(id => {
          const q = window.VNA_DATA.questions[id];
          if (!q) return false;
          if (tf && q.topic !== tf) return false;
          if (df && q.difficulty !== df) return false;
          return true;
        });
        const slot = document.getElementById("vault-quiz-slot");
        if (!ids.length) slot.innerHTML = `<div class="empty-state">Không có câu sai nào khớp bộ lọc.</div>`;
        else renderQuizBlock(slot, ids, "vault", "active", false);
      };
      document.getElementById("vault-topic").addEventListener("change", renderFiltered);
      document.getElementById("vault-diff").addEventListener("change", renderFiltered);
      // Fresh drill attempt with freshly shuffled options each time Vault opens
      delete state.answers.vault;
      shuffleBlockOptions("vault", state.mistakes);
      renderFiltered();
    }
  }

  // ===== View: Bookmarks =====
  function renderBookmarks() {
    mainEl.innerHTML = `
      <div class="day-header">
        <span class="badge badge-today">Bookmarks</span>
        <h2>⭐ Câu đã đánh dấu (${state.bookmarks.length} câu)</h2>
        <p>Những câu hỏi bạn bấm "☆ Đánh dấu" để xem lại trước ngày thi.</p>
      </div>
      <div id="bm-slot"></div>
    `;
    const slot = document.getElementById("bm-slot");
    if (!state.bookmarks.length) {
      slot.innerHTML = `<div class="empty-state"><h3>Chưa có câu nào được đánh dấu.</h3><p>Trong lúc làm bài, bấm nút <strong>☆ Đánh dấu</strong> ở góc phải câu hỏi để lưu vào đây.</p></div>`;
    } else {
      renderQuizBlock(slot, state.bookmarks, "bookmarks-view", "active", false);
    }
  }

  // ===== View: Formulas =====
  function renderFormulas() {
    const cats = [...new Set(window.VNA_DATA.formulas.map(f => f.category))];
    mainEl.innerHTML = `
      <div class="day-header">
        <span class="badge badge-guided">Reference</span>
        <h2>📐 Sổ tay Công thức Trọng tâm</h2>
        <p>Tổng hợp toàn bộ công thức Hàng không (KPIs, RM Algorithms) &amp; Toán Kinh tế – Xác suất Thống kê có ví dụ số cụ thể.</p>
      </div>
      <div class="filter-bar">
        <input class="search-input" id="formula-search" placeholder="Tìm công thức (vd: Littlewood, BELF, EOQ, Yield, Binomial...)">
        <select class="select-input" id="formula-cat">
          <option value="">Tất cả nhóm (${window.VNA_DATA.formulas.length})</option>
          ${cats.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}
        </select>
      </div>
      <div class="formula-grid" id="formula-grid"></div>
    `;

    const draw = () => {
      const q = document.getElementById("formula-search").value.trim().toLowerCase();
      const cat = document.getElementById("formula-cat").value;
      const items = window.VNA_DATA.formulas.filter(f => {
        if (cat && f.category !== cat) return false;
        if (!q) return true;
        return (f.name + " " + f.expr + " " + f.desc + " " + f.vars + " " + f.example).toLowerCase().includes(q);
      });
      document.getElementById("formula-grid").innerHTML = items.map(f => `
        <article class="formula-card">
          <span class="badge badge-diff-medium">${escapeHtml(f.category)}</span>
          <h3 style="margin:6px 0 4px;font-size:15.5px;color:var(--teal);">${escapeHtml(f.name)}</h3>
          <div class="formula-expr">${escapeHtml(f.expr)}</div>
          <p>${escapeHtml(f.desc)}</p>
          <p class="muted"><strong>Chú thích:</strong> ${escapeHtml(f.vars)}</p>
          <div class="example"><strong>Ví dụ:</strong> ${escapeHtml(f.example)}</div>
        </article>
      `).join("") || `<div class="empty-state" style="grid-column:1/-1;">Không tìm thấy công thức khớp từ khóa.</div>`;
    };

    document.getElementById("formula-search").addEventListener("input", draw);
    document.getElementById("formula-cat").addEventListener("change", draw);
    draw();
  }

  // ===== View: Glossary =====
  function renderGlossary() {
    const cats = [...new Set(window.VNA_DATA.glossary.map(g => g.cat))];
    mainEl.innerHTML = `
      <div class="day-header">
        <span class="badge badge-guided">Bilingual Glossary</span>
        <h2>📖 Từ điển Thuật ngữ Hàng không &amp; RM (${window.VNA_DATA.glossary.length} mục)</h2>
        <p>Tra cứu nhanh thuật ngữ tiếng Anh chuyên ngành Giá cước, Quản trị doanh thu, Phân phối và Toán Kinh tế.</p>
      </div>
      <div class="filter-bar">
        <input class="search-input" id="glossary-search" placeholder="Tìm thuật ngữ (Anh hoặc Việt: vd: NDC, Spoilage, ADM, Shadow Price...)">
        <select class="select-input" id="glossary-cat">
          <option value="">Tất cả nhóm</option>
          ${cats.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}
        </select>
      </div>
      <table class="glossary-table">
        <thead><tr><th style="width:28%;">Thuật ngữ (EN)</th><th style="width:16%;">Nhóm</th><th>Giải nghĩa tiếng Việt</th></tr></thead>
        <tbody id="glossary-body"></tbody>
      </table>
    `;

    const draw = () => {
      const q = document.getElementById("glossary-search").value.trim().toLowerCase();
      const cat = document.getElementById("glossary-cat").value;
      const items = window.VNA_DATA.glossary.filter(g => {
        if (cat && g.cat !== cat) return false;
        if (!q) return true;
        return (g.term + " " + g.cat + " " + g.vi).toLowerCase().includes(q);
      });
      document.getElementById("glossary-body").innerHTML = items.map(g => `
        <tr>
          <td class="glossary-term">${escapeHtml(g.term)}</td>
          <td><span class="badge badge-diff-easy">${escapeHtml(g.cat)}</span></td>
          <td>${escapeHtml(g.vi)}</td>
        </tr>
      `).join("") || `<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:24px;">Không tìm thấy thuật ngữ phù hợp.</td></tr>`;
    };

    document.getElementById("glossary-search").addEventListener("input", draw);
    document.getElementById("glossary-cat").addEventListener("change", draw);
    draw();
  }

  // ===== Mobile Sidebar =====
  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("show");
  }
  document.getElementById("btn-menu").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebar-backdrop").classList.add("show");
  });
  document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

  // ===== Sidebar Nav =====
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
      openView(btn.dataset.view);
      closeMobileSidebar();
    });
  });

  // ===== Export / Import / Reset =====
  document.getElementById("btn-export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `vna-rm-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    toast("Đã xuất file sao lưu tiến độ JSON!");
  });

  document.getElementById("btn-import").addEventListener("click", () => {
    document.getElementById("import-file-input").click();
  });

  document.getElementById("import-file-input").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        state = Object.assign(structuredClone(DEFAULT_STATE), data);
        saveState();
        document.getElementById("scratchpad-area").value = state.scratchpad || "";
        openView("dashboard");
        toast("Đã khôi phục tiến độ thành công!");
      } catch (err) {
        toast("File JSON không hợp lệ.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (!confirm("Bạn chắc chắn muốn xóa toàn bộ tiến độ ôn tập, đáp án và ghi chú nháp?")) return;
    state = structuredClone(DEFAULT_STATE);
    saveState();
    document.getElementById("scratchpad-area").value = "";
    openView("dashboard");
    toast("Đã đặt lại toàn bộ dữ liệu.");
  });

  // ===== Floating Calculator & Scratchpad =====
  const calcDrawer = document.getElementById("calc-drawer");
  const calcInput = document.getElementById("calc-input");
  const calcResult = document.getElementById("calc-result");
  const calcHistoryEl = document.getElementById("calc-history");
  const scratchArea = document.getElementById("scratchpad-area");

  function toggleCalcDrawer() {
    calcDrawer.classList.toggle("hidden");
  }
  document.getElementById("fab-calc").addEventListener("click", toggleCalcDrawer);
  document.getElementById("btn-calc-mobile").addEventListener("click", toggleCalcDrawer);
  document.getElementById("btn-close-calc").addEventListener("click", () => calcDrawer.classList.add("hidden"));

  document.querySelectorAll(".calc-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".calc-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".calc-pane").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`pane-${tab.dataset.calctab}`).classList.add("active");
    });
  });

  function safeEvalMath(raw) {
    let expr = String(raw || "")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/,/g, "")
      .replace(/\^/g, "**")
      .replace(/sqrt\(/gi, "Math.sqrt(")
      .replace(/ln\(/gi, "Math.log(")
      .replace(/abs\(/gi, "Math.abs(");
    // Strict whitelist: only digits, operators, parens, dot, whitespace, and allowed Math.* calls
    const stripped = expr.replace(/Math\.(sqrt|log|abs)/g, "");
    if (!/^[0-9+\-*/().\s]*$/.test(stripped)) {
      throw new Error("Biểu thức không hợp lệ");
    }
    const fn = new Function(`"use strict"; return (${expr});`);
    const val = fn();
    if (typeof val !== "number" || !isFinite(val)) throw new Error("Lỗi phép tính");
    return val;
  }

  function renderCalcHistory() {
    calcHistoryEl.innerHTML = (state.calcHistory || []).slice(0, 6).map(h =>
      `<div data-expr="${escapeHtml(h.expr)}">${escapeHtml(h.expr)} = <strong>${h.res}</strong></div>`
    ).join("");
    calcHistoryEl.querySelectorAll("[data-expr]").forEach(el => {
      el.addEventListener("click", () => { calcInput.value = el.dataset.expr; });
    });
  }

  function evaluateCalc() {
    const expr = calcInput.value.trim();
    if (!expr) return;
    try {
      const val = safeEvalMath(expr);
      const formatted = Math.abs(val) >= 1e6 ? val.toLocaleString("en-US", { maximumFractionDigits: 4 }) : String(Number(val.toFixed(6)));
      calcResult.textContent = `= ${formatted}`;
      state.calcHistory = [{ expr, res: formatted }, ...(state.calcHistory || [])].slice(0, 12);
      saveState();
      renderCalcHistory();
    } catch (e) {
      calcResult.textContent = "= Lỗi cú pháp";
    }
  }

  calcInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); evaluateCalc(); }
  });

  document.querySelectorAll(".calc-grid button").forEach(btn => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.key;
      if (k === "C") { calcInput.value = ""; calcResult.textContent = "= 0"; }
      else if (k === "BS") { calcInput.value = calcInput.value.slice(0, -1); }
      else if (k === "=") { evaluateCalc(); }
      else { calcInput.value += k; calcInput.focus(); }
    });
  });

  document.getElementById("btn-calc-copy").addEventListener("click", () => {
    const txt = calcResult.textContent.replace(/^=\s*/, "");
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast("Đã chép kết quả: " + txt));
  });

  scratchArea.value = state.scratchpad || "";
  scratchArea.addEventListener("input", () => {
    state.scratchpad = scratchArea.value;
    saveState();
  });
  document.getElementById("btn-clear-scratch").addEventListener("click", () => {
    scratchArea.value = "";
    state.scratchpad = "";
    saveState();
  });

  // ===== Init =====
  renderCalcHistory();
  updateSidebarBadges();
  renderDashboard();
})();
