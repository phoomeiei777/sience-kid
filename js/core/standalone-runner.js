/* ตัวรันเกมแบบหน้าเดี่ยวสำหรับไฟล์ในโฟลเดอร์ games/*.html
 * ช่วยให้เปิดทดสอบหรือแชร์เล่นแต่ละเกมแยกไฟล์ได้โดยตรง และแชร์สถิติกับ index.html อัตโนมัติ
 */
window.ScienceStandalone = (function () {
  function mount(gameId) {
    const Art = window.ScienceArt;
    const Store = window.ScienceStorage;
    const UI = window.ScienceUI;
    const game = window.ScienceGames.get(gameId);

    if (!game) {
      const root = document.getElementById('app-root');
      if (root) {
        root.innerHTML = `<section class="cream-sheet"><h1>ไม่พบเกม "${gameId}"</h1></section>`;
      }
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const savedPrefs = Store.loadPrefs();

    const state = {
      view: 'play', // 'play' | 'result'
      tier: params.get('tier') || savedPrefs.tier,
      topic: params.get('topic') || savedPrefs.topic,
      teamMode: params.has('team') ? params.get('team') === '1' : savedPrefs.teamMode,
      classroomLarge: savedPrefs.classroomLarge,
      progress: Store.loadProgress(),
      session: null,
      timerId: null,
      activeCleanup: null
    };

    const isP6Unit = Boolean(Store.getUnitMeta(gameId));

    function clearActiveTimer() {
      if (state.timerId) {
        clearInterval(state.timerId);
        state.timerId = null;
      }
      if (typeof state.activeCleanup === 'function') {
        try {
          state.activeCleanup();
        } catch (_) {}
        state.activeCleanup = null;
      }
    }

    function createCtx() {
      return {
        get tier() {
          return state.tier;
        },
        get topic() {
          return state.topic;
        },
        get teamMode() {
          return state.teamMode;
        },
        get session() {
          return state.session;
        },
        isStillPlaying(id) {
          return state.view === 'play' && id === gameId;
        },
        setTimer(fn, ms) {
          if (state.timerId) clearInterval(state.timerId);
          state.timerId = setInterval(fn, ms);
        },
        clearTimer() {
          if (state.timerId) {
            clearInterval(state.timerId);
            state.timerId = null;
          }
        },
        registerCleanup(fn) {
          state.activeCleanup = fn;
        },
        render,
        finishGame
      };
    }

    function startSession() {
      clearActiveTimer();
      window.ScienceAudio.stopSpeak();
      state.view = 'play';
      state.session = game.createSession(createCtx());
      render();
    }

    function finishGame() {
      clearActiveTimer();
      window.ScienceAudio.stopSpeak();
      window.ScienceAudio.playFanfare();

      const s = state.session;
      const summary = game.getSummary(s);
      const accuracy = typeof summary.accuracy === 'number' ? summary.accuracy : 1;
      const summaryText = summary.summaryText || '';

      let starsEarned = typeof summary.starsEarned === 'number' ? summary.starsEarned : 1;
      if (typeof summary.starsEarned !== 'number') {
        if (accuracy >= 0.8 && s.score > 0) starsEarned = 3;
        else if (accuracy >= 0.5 && s.score > 0) starsEarned = 2;
        else if (s.score === 0) starsEarned = 0;
      }

      state.progress = Store.loadProgress();
      let isNewBest = false;

      if (isP6Unit) {
        const rec = Store.recordUnitResult(state.progress, gameId, starsEarned, s.score);
        isNewBest = rec.isNewBest;
      } else {
        state.progress.stars += starsEarned;
        state.progress.gamesPlayed += 1;
        state.progress.totalPoints += s.score;

        const prevBest = state.progress.bestScores[gameId] || 0;
        isNewBest = s.score > prevBest;
        if (isNewBest) state.progress.bestScores[gameId] = s.score;

        const unlock = (id) => Store.unlockBadge(state.progress, id);
        if (s.score > 0) unlock('first_win');
        if (typeof game.checkBadges === 'function') {
          game.checkBadges(s, starsEarned, unlock);
        }
        if (state.progress.stars >= 15) unlock('star_20');

        Store.saveProgress(state.progress);
      }

      state.session.result = { starsEarned, summaryText, isNewBest };
      state.view = 'result';
      render();
      if (starsEarned >= 1) setTimeout(UI.launchConfetti, 80);
    }

    function renderToolbar() {
      const soundOn = window.ScienceAudio.isEnabled();
      const tiers = window.SCIENCE_DATA.tiers || [];
      const topics = window.SCIENCE_DATA.topics || [];

      return `
        <header class="standalone-toolbar">
          <div class="standalone-controls">
            <a href="../index.html" class="tactile-btn btn-gold" style="padding:7px 14px; font-size:0.86rem; text-decoration:none;">
              ${Art.icon('back_arrow')}
              <span>กลับหน้าเกาะหลัก</span>
            </a>
            <select id="standalone-tier" class="standalone-select" aria-label="เลือกระดับชั้น">
              ${tiers
                .map(
                  (t) =>
                    `<option value="${t.id}" ${state.tier === t.id ? 'selected' : ''}>${t.label}</option>`
                )
                .join('')}
            </select>
            <select id="standalone-topic" class="standalone-select" aria-label="เลือกหมวดหมู่">
              ${topics
                .map(
                  (tp) =>
                    `<option value="${tp.id}" ${state.topic === tp.id ? 'selected' : ''}>${tp.label}</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="standalone-controls">
            <button
              type="button"
              class="tactile-btn ${state.teamMode ? 'btn-gold' : ''}"
              data-action="toggle-team"
              style="padding:7px 12px; font-size:0.84rem;"
            >
              ${state.teamMode ? Art.icon('team_battle') : Art.icon('solo_player')}
              <span>${state.teamMode ? 'แข่ง 2 ทีม' : 'เล่นเดี่ยว'}</span>
            </button>
            <button
              type="button"
              class="gold-coin-btn"
              data-action="toggle-classroom"
              title="ขยายตัวอักษรสำหรับจอหน้าห้องเรียน"
            >
              ${Art.icon('board')}
            </button>
            <button
              type="button"
              class="gold-coin-btn"
              data-action="toggle-sound"
              title="${soundOn ? 'ปิดเสียง' : 'เปิดเสียง'}"
            >
              ${soundOn ? Art.icon('speaker_on') : Art.icon('speaker_off')}
            </button>
          </div>
        </header>
      `;
    }

    function render() {
      document.body.classList.toggle('classroom-mode', state.classroomLarge);
      const root = document.getElementById('app-root');
      if (!root) return;

      let stageHtml = '';
      if (state.view === 'play') {
        const rendered = game.render(createCtx());
        if (rendered.shellType === 'interactive') {
          stageHtml = UI.renderInteractiveShell({ ...rendered, backAction: 'go-hub-page' });
        } else {
          stageHtml = UI.renderMeadowShell({
            title: game.title,
            centerArtKey: rendered.centerArtKey || game.artKey,
            speakPayload: rendered.speakPayload || '',
            bodyHtml: rendered.bodyHtml,
            backAction: 'go-hub-page'
          });
        }
      } else {
        stageHtml = UI.renderResultView({
          game,
          session: state.session,
          teamMode: isP6Unit ? false : state.teamMode,
          backAction: 'go-hub-page'
        });
      }

      root.innerHTML = `${isP6Unit ? '' : renderToolbar()}<main id="main-content">${stageHtml}</main>`;

      if (state.view === 'play' && typeof game.onMount === 'function') {
        game.onMount(root, createCtx());
      }
    }

    document.addEventListener('change', (e) => {
      if (e.target.id === 'standalone-tier') {
        window.ScienceAudio.playClick();
        state.tier = e.target.value;
        Store.savePrefs(state);
        startSession();
      } else if (e.target.id === 'standalone-topic') {
        window.ScienceAudio.playClick();
        state.topic = e.target.value;
        Store.savePrefs(state);
        startSession();
      }
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn || btn.disabled) return;
      const action = btn.getAttribute('data-action');

      switch (action) {
        case 'go-hub-page':
          clearActiveTimer();
          window.ScienceAudio.stopSpeak();
          window.location.href = '../index.html';
          return;
        case 'replay':
          window.ScienceAudio.playClick();
          startSession();
          return;
        case 'toggle-team':
          window.ScienceAudio.playClick();
          state.teamMode = !state.teamMode;
          Store.savePrefs(state);
          startSession();
          return;
        case 'toggle-classroom':
          window.ScienceAudio.playClick();
          state.classroomLarge = !state.classroomLarge;
          Store.savePrefs(state);
          render();
          return;
        case 'toggle-sound':
          window.ScienceAudio.toggle();
          render();
          return;
        case 'speak-text':
          window.ScienceAudio.speakThai(btn.getAttribute('data-say') || '');
          return;
      }

      if (state.view === 'play' && typeof game.handleAction === 'function') {
        game.handleAction(action, btn, createCtx());
      }
    });

    startSession();
  }

  return { mount };
})();
