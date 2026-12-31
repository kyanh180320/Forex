import { STAGES, LESSONS } from './data/curriculum.js';
import {
  renderLessonLab,
  renderBarReplayView,
  renderCalculatorsView,
  renderTradingPlanView
} from './components/labs.js';
import { renderChallengeView } from './components/challenge.js';

const STORAGE_KEY = 'forex_pa_lab_v1';

function loadState() {
  const defaultCompleted = LESSONS.filter((l) => l.defaultDone).map((l) => l.id);
  const defaultPlan = {
    pairs: 'EUR/USD, GBP/USD — Khung D1/H4 (xu hướng & vùng) + H1 (vào lệnh)',
    hours: '19:00 – 23:00 giờ VN (Giao thoa Âu – Mỹ)',
    entry: '- D1/H4 xác định rõ Uptrend/Downtrend.\n- Giá hồi chạm vùng Fresh S/R hoặc Demand/Supply (ưu tiên có quét Liquidity).\n- Nến H1 đóng cửa xác nhận Pinbar / Engulfing / Fakey đúng vùng.',
    sltp: '- SL đặt sau mép vùng S/R + đệm 1.5 × ATR(14).\n- TP tại vùng cản đối diện, tối thiểu R:R >= 1:2.',
    risk: '- Rủi ro tối đa 1% vốn / lệnh.\n- Tối đa 3 lệnh / ngày.\n- Chạm lỗ tối đa -2% Equity / ngày → KHÓA giao dịch.\n- Đạt +3R trong ngày → ngừng mở lệnh mới (giữ lệnh đang chạy).',
    notrade: '- Không vào lệnh giữa vùng (mid-range, không có S/R rõ).\n- Không vào lệnh trước/sau tin Đỏ 30 phút.\n- Không vào lệnh khi D1 và H4 xung đột chưa rõ hướng.'
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        mode: parsed.mode || 'lesson',
        lessonId: parsed.lessonId || '3.5',
        completed: Array.isArray(parsed.completed) ? parsed.completed : defaultCompleted,
        quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
        challengeAnswers: parsed.challengeAnswers && typeof parsed.challengeAnswers === 'object' ? parsed.challengeAnswers : {},
        journal: Array.isArray(parsed.journal) ? parsed.journal : [],
        planDraft: { ...defaultPlan, ...(parsed.planDraft || {}) }
      };
    }
  } catch (_) {}

  return {
    mode: 'lesson',
    lessonId: '3.5',
    completed: defaultCompleted,
    quizAnswers: {},
    challengeAnswers: {},
    journal: [],
    planDraft: defaultPlan
  };
}

const state = loadState();
let activeCleanup = null;
let openStageId = null; // accordion: expand active stage by default
let currentStep = 0; // 0: Theory, 1: Lab (if any), 2: Quiz

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function getLessonIndex(id) {
  return LESSONS.findIndex((l) => l.id === id);
}

function getCurrentLesson() {
  return LESSONS[getLessonIndex(state.lessonId)] || LESSONS[0];
}

function lessonHasInteractiveLab(lesson) {
  return lesson.labType && lesson.labType !== 'quiz';
}

function getStepsForLesson(lesson) {
  if (lessonHasInteractiveLab(lesson)) {
    return [
      { id: 'theory', label: 'Đọc lý thuyết' },
      { id: 'lab', label: 'Thực hành trực quan' },
      { id: 'quiz', label: 'Làm bài tập' }
    ];
  }
  return [
    { id: 'theory', label: 'Đọc lý thuyết' },
    { id: 'quiz', label: 'Làm bài tập' }
  ];
}

function renderSidebar() {
  const nav = document.getElementById('curriculum-nav');
  const completedSet = new Set(state.completed);
  const activeLesson = getCurrentLesson();
  if (openStageId === null) openStageId = activeLesson.stage;

  const doneCount = completedSet.size;
  const totalCount = LESSONS.length;
  document.getElementById('progress-text').textContent = `${doneCount} / ${totalCount} bài`;
  document.getElementById('progress-bar-fill').style.width = `${Math.round((doneCount / totalCount) * 100)}%`;

  document.querySelectorAll('.tool-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === state.mode);
  });

  nav.innerHTML = STAGES.map((stage) => {
    const stageLessons = LESSONS.filter((l) => l.stage === stage.id);
    const stageDone = stageLessons.filter((l) => completedSet.has(l.id)).length;
    const isOpen = openStageId === stage.id;
    return `
      <div class="stage-group">
        <button class="stage-header-btn" data-stage-toggle="${stage.id}">
          <span>${isOpen ? '▾' : '▸'} ${stage.title}</span>
          <span class="stage-badge ${stage.hot ? 'hot' : ''}">${stageDone}/${stageLessons.length}</span>
        </button>
        <div class="stage-lessons ${isOpen ? '' : 'collapsed'}">
          ${stageLessons.map((l) => {
            const isDone = completedSet.has(l.id);
            const isActive = state.mode === 'lesson' && state.lessonId === l.id;
            return `
              <button class="lesson-item ${isActive ? 'active' : ''}" data-lesson="${l.id}">
                <span>${l.title}</span>
                <span class="lesson-status">${isDone ? '✅' : '○'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  nav.querySelectorAll('[data-stage-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sid = Number(btn.dataset.stageToggle);
      openStageId = openStageId === sid ? -1 : sid;
      renderSidebar();
    });
  });

  nav.querySelectorAll('[data-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = 'lesson';
      state.lessonId = btn.dataset.lesson;
      openStageId = getCurrentLesson().stage;
      currentStep = 0; // Always start a new lesson at Step 1: Theory!
      saveState();
      document.getElementById('sidebar').classList.remove('open');
      render();
    });
  });
}

function renderTopbar() {
  const prevBtn = document.getElementById('btn-prev-lesson');
  const nextBtn = document.getElementById('btn-next-lesson');
  const doneBtn = document.getElementById('btn-toggle-complete');
  const stageEl = document.getElementById('topbar-stage');
  const titleEl = document.getElementById('topbar-title');

  if (state.mode === 'challenge') {
    stageEl.textContent = 'Chế độ nâng cao • Tình huống vùng xám';
    titleEl.textContent = '🔥 Thử thách Thực chiến (10 Ca khó)';
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    doneBtn.style.display = 'none';
    return;
  }
  if (state.mode === 'replay') {
    stageEl.textContent = 'Bài 5.4 • Thực hành không nhìn trước tương lai';
    titleEl.textContent = '⏪ Phòng Backtest Bar Replay';
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    doneBtn.style.display = 'none';
    return;
  }
  if (state.mode === 'calc') {
    stageEl.textContent = 'Giai đoạn 2 • Quản lý vốn & rủi ro';
    titleEl.textContent = '🧮 Máy tính Lot, Kỳ vọng R & Drawdown';
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    doneBtn.style.display = 'none';
    return;
  }
  if (state.mode === 'plan') {
    stageEl.textContent = 'Project xuyên suốt • Hệ thống cá nhân';
    titleEl.textContent = '📝 Xây dựng TRADING_PLAN.md';
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    doneBtn.style.display = 'none';
    return;
  }

  prevBtn.style.display = '';
  nextBtn.style.display = '';
  doneBtn.style.display = '';

  const idx = getLessonIndex(state.lessonId);
  const lesson = LESSONS[idx] || LESSONS[0];
  const stage = STAGES.find((s) => s.id === lesson.stage);
  const isDone = state.completed.includes(lesson.id);

  stageEl.textContent = stage ? stage.title : '';
  titleEl.textContent = lesson.title;
  prevBtn.disabled = idx <= 0;
  nextBtn.disabled = idx >= LESSONS.length - 1;
  doneBtn.textContent = isDone ? '✅ Đã hoàn thành' : '✓ Đánh dấu đã xong';
  doneBtn.classList.toggle('done', isDone);
}

function renderLessonView(workspace) {
  const idx = getLessonIndex(state.lessonId);
  const lesson = LESSONS[idx] || LESSONS[0];
  const steps = getStepsForLesson(lesson);
  if (currentStep >= steps.length) currentStep = 0;
  const activeStepObj = steps[currentStep];
  const quizzes = lesson.quizzes || (lesson.quiz ? [lesson.quiz] : []);
  if (!state.quizAnswers[lesson.id]) state.quizAnswers[lesson.id] = {};

  const ansMap = state.quizAnswers[lesson.id];
  const correctCount = quizzes.filter((q, i) => ansMap[i] === q.correctIndex).length;
  const allQuizDone = quizzes.length > 0 && correctCount === quizzes.length;

  // Stepper Header
  const stepperHtml = `
    <div class="stepper" aria-label="Thứ tự học trong bài">
      ${steps.map((s, i) => {
        const isCurrent = i === currentStep;
        const isPast = i < currentStep || (s.id === 'quiz' && allQuizDone);
        return `
          ${i > 0 ? '<span class="step-arrow">→</span>' : ''}
          <button class="step-btn ${isCurrent ? 'active' : ''} ${!isCurrent && isPast ? 'done' : ''}" data-step-idx="${i}">
            <span class="step-num">${!isCurrent && isPast ? '✓' : i + 1}</span>
            <span>Bước ${i + 1}: ${s.label}${s.id === 'quiz' ? ` (${correctCount}/${quizzes.length})` : ''}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;

  workspace.innerHTML = `${stepperHtml}<div id="step-body"></div>`;

  workspace.querySelectorAll('[data-step-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentStep = Number(btn.dataset.stepIdx);
      render();
    });
  });

  const bodyEl = workspace.querySelector('#step-body');
  let cleanup = null;

  // STEP: THEORY
  if (activeStepObj.id === 'theory') {
    const nextStepLabel = steps[1] ? `Bước 2: ${steps[1].label}` : 'Bài tiếp theo';
    bodyEl.innerHTML = `
      <div class="card theory-card">
        <h3 class="card-title">
          <span>📖 Bước 1: Hiểu bản chất — ${lesson.title}</span>
          <span class="pill pill-blue">Đọc ~2 phút</span>
        </h3>

        <div class="callout">
          <strong>🎯 Học xong bài này bạn làm được gì?</strong><br/>
          ${lesson.goal}
        </div>

        <h4 style="margin:16px 0 8px; color:#fff;">Ý chính cần nắm:</h4>
        <ul class="concept-list">
          ${lesson.summary.map((item) => `<li>${item}</li>`).join('')}
        </ul>

        <div class="callout danger" style="margin-top:14px;">
          <strong>⚠️ Lỗi người mới hay gặp nhất:</strong> ${lesson.pitfalls}
        </div>

        <div class="step-footer">
          <span style="font-size:12px; color:var(--text-muted);">Đọc xong phần này rồi mới sang bước thực hành để không bị ngợp.</span>
          <button class="btn btn-primary" id="btn-step-next">Đã hiểu lý thuyết → Sang ${nextStepLabel}</button>
        </div>
      </div>
    `;

    bodyEl.querySelector('#btn-step-next').addEventListener('click', () => {
      currentStep = 1;
      render();
    });
  }

  // STEP: INTERACTIVE LAB
  else if (activeStepObj.id === 'lab') {
    bodyEl.innerHTML = `
      <div id="lab-slot"></div>
      <div class="card" style="margin-top:14px; padding:12px 18px;">
        <div class="step-footer" style="margin-top:0; padding-top:0; border-top:none;">
          <button class="btn btn-outline" id="btn-step-back">← Xem lại Bước 1 (Lý thuyết)</button>
          <button class="btn btn-primary" id="btn-step-next">Đã thực hành xong → Sang Bước 3: Làm bài tập (${quizzes.length} câu)</button>
        </div>
      </div>
    `;

    cleanup = renderLessonLab(bodyEl.querySelector('#lab-slot'), lesson);

    bodyEl.querySelectorAll('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.jump;
        saveState();
        render();
      });
    });

    bodyEl.querySelector('#btn-step-back').addEventListener('click', () => {
      currentStep = 0;
      render();
    });

    bodyEl.querySelector('#btn-step-next').addEventListener('click', () => {
      currentStep = 2;
      render();
    });
  }

  // STEP: QUIZ
  else if (activeStepObj.id === 'quiz') {
    let activeQ = 0;
    const isLastLesson = idx >= LESSONS.length - 1;

    bodyEl.innerHTML = `
      <div class="card theory-card">
        <h3 class="card-title">
          <span>🧠 Bước ${steps.length}: Bài tập kiểm tra (<span id="q-score">${correctCount}/${quizzes.length}</span> đúng)</span>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-outline" id="btn-quiz-hint">💡 Gợi ý</button>
            <button class="btn btn-outline" id="btn-quiz-reset">↺ Làm lại</button>
          </div>
        </h3>

        <div class="quiz-tabs" id="quiz-tabs"></div>
        <p id="q-text" style="margin:8px 0 12px; font-size:15px; font-weight:600; color:#fff;"></p>
        <div class="quiz-options" id="quiz-options"></div>
        <div id="quiz-feedback" style="display:none;" class="feedback-box"></div>

        <div class="control-row" style="justify-content:space-between; margin-top:14px;">
          <button class="btn btn-outline" id="btn-q-prev">← Câu trước</button>
          <button class="btn btn-primary" id="btn-q-next">Câu tiếp theo →</button>
        </div>

        <div class="step-footer">
          <button class="btn btn-outline" id="btn-step-back">← Quay lại Bước ${steps.length - 1}</button>
          <button class="btn btn-success" id="btn-finish-lesson">
            ${isLastLesson ? '✅ Hoàn thành bài học' : '✅ Hoàn thành & Sang bài tiếp theo →'}
          </button>
        </div>
      </div>
    `;

    const tabsEl = bodyEl.querySelector('#quiz-tabs');
    const qTextEl = bodyEl.querySelector('#q-text');
    const optsEl = bodyEl.querySelector('#quiz-options');
    const fbEl = bodyEl.querySelector('#quiz-feedback');
    const scoreEl = bodyEl.querySelector('#q-score');
    const prevQBtn = bodyEl.querySelector('#btn-q-prev');
    const nextQBtn = bodyEl.querySelector('#btn-q-next');

    function renderQuiz() {
      const aMap = state.quizAnswers[lesson.id] || {};
      let okNum = 0;
      quizzes.forEach((q, i) => {
        if (aMap[i] === q.correctIndex) okNum++;
      });
      scoreEl.textContent = `${okNum}/${quizzes.length}`;

      tabsEl.innerHTML = quizzes.map((q, i) => {
        const chosen = aMap[i];
        let cls = 'quiz-tab';
        if (i === activeQ) cls += ' active';
        if (chosen !== undefined) cls += chosen === q.correctIndex ? ' q-ok' : ' q-bad';
        return `<button class="${cls}" data-qtab="${i}">Câu ${i + 1}${chosen !== undefined ? (chosen === q.correctIndex ? ' ✓' : ' ✗') : ''}</button>`;
      }).join('');

      tabsEl.querySelectorAll('[data-qtab]').forEach((b) => {
        b.addEventListener('click', () => {
          activeQ = Number(b.dataset.qtab);
          renderQuiz();
        });
      });

      const cur = quizzes[activeQ];
      const chosen = aMap[activeQ];
      qTextEl.textContent = `Câu ${activeQ + 1}/${quizzes.length}: ${cur.question}`;
      prevQBtn.disabled = activeQ <= 0;
      nextQBtn.disabled = activeQ >= quizzes.length - 1;

      optsEl.innerHTML = cur.options.map((opt, i) => {
        let cls = 'quiz-option';
        if (chosen !== undefined && i === chosen) {
          cls += i === cur.correctIndex ? ' correct' : ' wrong';
        }
        return `<button class="${cls}" data-qidx="${i}">${String.fromCharCode(65 + i)}. ${opt}</button>`;
      }).join('');

      if (chosen !== undefined) {
        const isOk = chosen === cur.correctIndex;
        fbEl.style.display = 'block';
        fbEl.className = `feedback-box callout ${isOk ? 'success' : 'danger'}`;
        fbEl.innerHTML = isOk
          ? `<strong>Chuẩn xác!</strong> ${cur.explanation}`
          : `<strong>Chưa đúng lắm.</strong> Thử bấm nút <em>💡 Gợi ý</em> hoặc quay lại Bước 1 xem lại lý thuyết nhé!`;
      } else {
        fbEl.style.display = 'none';
      }

      optsEl.querySelectorAll('.quiz-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.quizAnswers[lesson.id][activeQ] = Number(btn.dataset.qidx);
          saveState();
          renderQuiz();
        });
      });
    }

    bodyEl.querySelector('#btn-quiz-hint').addEventListener('click', () => {
      const cur = quizzes[activeQ];
      fbEl.style.display = 'block';
      fbEl.className = 'feedback-box callout warn';
      fbEl.innerHTML = `<strong>💡 Gợi ý câu ${activeQ + 1}:</strong> ${cur.hint}`;
    });

    bodyEl.querySelector('#btn-quiz-reset').addEventListener('click', () => {
      state.quizAnswers[lesson.id] = {};
      activeQ = 0;
      saveState();
      renderQuiz();
    });

    prevQBtn.addEventListener('click', () => {
      if (activeQ > 0) {
        activeQ--;
        renderQuiz();
      }
    });

    nextQBtn.addEventListener('click', () => {
      if (activeQ < quizzes.length - 1) {
        activeQ++;
        renderQuiz();
      }
    });

    bodyEl.querySelector('#btn-step-back').addEventListener('click', () => {
      currentStep = steps.length - 2;
      render();
    });

    bodyEl.querySelector('#btn-finish-lesson').addEventListener('click', () => {
      if (!state.completed.includes(lesson.id)) {
        state.completed.push(lesson.id);
      }
      if (idx < LESSONS.length - 1) {
        state.lessonId = LESSONS[idx + 1].id;
        openStageId = LESSONS[idx + 1].stage;
        currentStep = 0;
      }
      saveState();
      render();
    });

    renderQuiz();
  }

  return cleanup;
}

function render() {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  renderSidebar();
  renderTopbar();

  const workspace = document.getElementById('workspace');
  if (state.mode === 'challenge') {
    activeCleanup = renderChallengeView(workspace, state.challengeAnswers, (nextAns) => {
      state.challengeAnswers = nextAns;
      saveState();
    });
  } else if (state.mode === 'replay') {
    activeCleanup = renderBarReplayView(workspace, state.journal, (nextJournal) => {
      state.journal = nextJournal;
      saveState();
    });
  } else if (state.mode === 'calc') {
    renderCalculatorsView(workspace);
  } else if (state.mode === 'plan') {
    renderTradingPlanView(workspace, state.planDraft, (nextDraft) => {
      state.planDraft = nextDraft;
      saveState();
    });
  } else {
    activeCleanup = renderLessonView(workspace);
  }
}

document.querySelectorAll('.tool-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.mode = btn.dataset.mode;
    saveState();
    document.getElementById('sidebar').classList.remove('open');
    render();
  });
});

document.getElementById('btn-prev-lesson').addEventListener('click', () => {
  const idx = getLessonIndex(state.lessonId);
  if (idx > 0) {
    state.lessonId = LESSONS[idx - 1].id;
    openStageId = LESSONS[idx - 1].stage;
    currentStep = 0;
    saveState();
    render();
  }
});

document.getElementById('btn-next-lesson').addEventListener('click', () => {
  const idx = getLessonIndex(state.lessonId);
  if (idx < LESSONS.length - 1) {
    state.lessonId = LESSONS[idx + 1].id;
    openStageId = LESSONS[idx + 1].stage;
    currentStep = 0;
    saveState();
    render();
  }
});

document.getElementById('btn-toggle-complete').addEventListener('click', () => {
  const id = state.lessonId;
  const idx = state.completed.indexOf(id);
  if (idx >= 0) state.completed.splice(idx, 1);
  else state.completed.push(id);
  saveState();
  render();
});

document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

render();
