/* หน้าหลัก "เกาะวิทยาศาสตร์ ป.6" — 2 โลก (เทอม 1 / เทอม 2) + 6 หน่วย + ด่านบอสสรุปรวม
 * คงแนวทาง Visual-First ตัวหนังสือน้อย ไอคอนเวกเตอร์ล้วน และรองรับมินิเกมเสริม 4 เกมเดิมครบถ้วน
 */
(function () {
  const Art = window.ScienceArt;
  const Store = window.ScienceStorage;
  const UI = window.ScienceUI;

  const CLASSIC_SHORT_NAMES = {
    quiz: 'พิชิตคำถาม',
    sort: 'แยกหมวด',
    memory: 'จับคู่',
    blitz: 'สายฟ้าไว'
  };

  const initialPrefs = Store.loadPrefs();

  const state = {
    view: 'hub', // 'hub' | 'play' | 'preview' | 'result'
    tab: 'map',  // 'map' | 'games' | 'progress' | 'profile'
    activeWorld: initialPrefs.activeWorld || 'term1',
    teacherUnlock: Boolean(initialPrefs.teacherUnlock),
    tier: initialPrefs.tier || 'senior',
    topic: initialPrefs.topic || 'all',
    teamMode: Boolean(initialPrefs.teamMode),
    classroomLarge: Boolean(initialPrefs.classroomLarge),
    progress: Store.loadProgress(),
    activeGame: null,
    previewUnitId: null,
    session: null,
    timerId: null,
    activeCleanup: null
  };

  function clearActiveLifecycle() {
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

  function createGameContext() {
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
      isStillPlaying(gameId) {
        return state.view === 'play' && state.activeGame === gameId;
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

  function startGameOrUnit(id) {
    const game = window.ScienceGames.get(id);
    const unitMeta = Store.getUnitMeta(id);

    clearActiveLifecycle();
    window.ScienceAudio.stopSpeak();
    window.ScienceAudio.playClick();

    // ตรวจสอบเงื่อนไขปลดล็อกด่านบอส
    if (unitMeta && unitMeta.isBoss && !Store.isBossUnlocked(state.progress, state)) {
      state.previewUnitId = id;
      state.activeGame = null;
      state.view = 'preview';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (game) {
      state.activeGame = id;
      state.previewUnitId = null;
      state.view = 'play';
      state.session = game.createSession(createGameContext());
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // หากหน่วย ป.6 ยังรอสร้างในเฟส 2/3/4 ให้เปิดหน้าพรีวิวหน่วยอย่างสวยงาม
    if (unitMeta) {
      state.previewUnitId = id;
      state.activeGame = null;
      state.view = 'preview';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function startRandomWorldUnit() {
    const worldUnits = Store.getP6UnitsByWorld(state.activeWorld);
    if (!worldUnits.length) return;
    const chosen = worldUnits[Math.floor(Math.random() * worldUnits.length)];
    startGameOrUnit(chosen.id);
  }

  function finishGame() {
    clearActiveLifecycle();
    window.ScienceAudio.stopSpeak();
    window.ScienceAudio.playFanfare();

    const game = window.ScienceGames.get(state.activeGame);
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

    const unitMeta = Store.getUnitMeta(state.activeGame);
    let isNewBest = false;

    if (unitMeta) {
      const rec = Store.recordUnitResult(state.progress, state.activeGame, starsEarned, s.score);
      isNewBest = rec.isNewBest;
    } else {
      state.progress.stars += starsEarned;
      state.progress.gamesPlayed += 1;
      state.progress.totalPoints += s.score;
      const prevBest = state.progress.bestScores[state.activeGame] || 0;
      isNewBest = s.score > prevBest;
      if (isNewBest) state.progress.bestScores[state.activeGame] = s.score;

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

  /* ==================== MINI GAME-APP TOP HUD (2 WORLDS + BOSS) ==================== */
  function renderCompactHud() {
    const soundOn = window.ScienceAudio.isEnabled();
    const totalP6Stars = Store.getTotalP6Stars(state.progress);
    const boss = window.SCIENCE_DATA.p6Boss;
    const bossUnlocked = Store.isBossUnlocked(state.progress, state);
    const reqStars = boss.requiredStars || 12;
    const bossPct = Math.min(100, Math.round((totalP6Stars / reqStars) * 100));

    const worldBtns = window.SCIENCE_DATA.p6Worlds
      .map((w) => {
        const ws = Store.getWorldStats(state.progress, w.id);
        const isActive = state.activeWorld === w.id;
        return `
          <button
            type="button"
            id="world-btn-${w.id}"
            class="hud-world-pill tone-${w.theme} ${isActive ? 'active' : ''}"
            data-action="set-world"
            data-world="${w.id}"
            aria-pressed="${isActive ? 'true' : 'false'}"
            title="${UI.escapeAttr(w.fullLabel)} (${w.unitRange})"
          >
            ${Art.icon(w.icon, 'svg-icon-xs')}
            <span>${w.label}</span>
            <span class="world-mini-star">${ws.earned}/${ws.max}</span>
          </button>
        `;
      })
      .join('');

    return `
      <header class="mini-hud-bar clay-surface">
        <div class="mini-hud-left">
          <button
            type="button"
            class="mini-avatar-btn"
            data-action="set-tab"
            data-tab="profile"
            aria-label="โปรไฟล์และเหรียญตรา ป.6"
            title="${UI.escapeAttr(Store.getP6RankTitle(state.progress))}"
          >
            <img src="${UI.assetUrl('assets/images/avatar.jpg')}" alt="นักสำรวจวิทย์ ป.6" />
          </button>

          <button
            type="button"
            class="mini-star-pill"
            data-action="set-tab"
            data-tab="progress"
            aria-label="ดาว ป.6 สะสม ${totalP6Stars} จาก 18 ดวง"
            title="ดาว ป.6: ${totalP6Stars}/18 ดวง (ครบ ${reqStars} ดวงปลดล็อกด่านบอส)"
          >
            <span class="mini-star-top">
              ${Art.icon('star_gold', 'svg-icon-sm')}
              <span class="mini-star-num">${totalP6Stars}<small>/18</small></span>
            </span>
            <span class="mini-star-bar" aria-hidden="true">
              <span class="mini-star-fill" style="width:${Math.max(10, bossPct)}%"></span>
            </span>
          </button>
        </div>

        <div class="hud-world-group" role="group" aria-label="เลือกโลกการเรียนรู้ เทอม 1 หรือ เทอม 2">
          ${worldBtns}
          <button
            type="button"
            id="hud-boss-btn"
            class="hud-boss-pill ${bossUnlocked ? 'is-unlocked' : 'is-locked'}"
            data-action="start-game"
            data-game="${boss.id}"
            title="${bossUnlocked ? 'เข้าท้าชิงด่านบอสสรุปรวม ป.6!' : `สะสมครบ ${reqStars} ดาวเพื่อปลดล็อกด่านบอส`}"
          >
            ${bossUnlocked ? Art.icon('crown_boss', 'svg-icon-xs') : Art.icon('lock_badge', 'svg-icon-xs')}
            <span>บอส</span>
          </button>
        </div>

        <div class="mini-hud-actions">
          <button
            type="button"
            id="teacher-unlock-btn"
            class="clay-icon-btn ${state.teacherUnlock ? 'is-active-gold' : ''}"
            data-action="toggle-teacher-unlock"
            aria-label="${state.teacherUnlock ? 'ปิดโหมดครูปลดล็อกบอส' : 'โหมดครู: ปลดล็อกด่านบอสทันที'}"
            aria-pressed="${state.teacherUnlock ? 'true' : 'false'}"
            title="${state.teacherUnlock ? 'โหมดครูเปิดอยู่ (ปลดล็อกด่านบอสแล้ว)' : 'โหมดครู: ปลดล็อกด่านบอสเพื่อทดสอบ'}"
          >
            ${Art.icon('unlock_teacher')}
          </button>

          <button
            type="button"
            id="classroom-size-btn"
            class="clay-icon-btn ${state.classroomLarge ? 'is-active' : ''}"
            data-action="toggle-classroom"
            aria-label="ขยายตัวอักษรสำหรับจอหน้าห้องเรียน"
            aria-pressed="${state.classroomLarge ? 'true' : 'false'}"
            title="ขยายตัวอักษรสำหรับจอหน้าห้องเรียน"
          >
            ${Art.icon('board')}
          </button>

          <button
            type="button"
            id="sound-toggle-btn"
            class="clay-icon-btn ${soundOn ? 'is-active-sky' : ''}"
            data-action="toggle-sound"
            aria-label="${soundOn ? 'ปิดเสียง' : 'เปิดเสียง'}"
            aria-pressed="${soundOn ? 'true' : 'false'}"
            title="${soundOn ? 'ปิดเสียง' : 'เปิดเสียง'}"
          >
            ${soundOn ? Art.icon('speaker_on') : Art.icon('speaker_off')}
          </button>
        </div>
      </header>
    `;
  }

  /* การ์ดโปสเตอร์หน่วย ป.6 (ใช้ภาพ SVG สีสดชั่วคราว และพร้อมสลับเป็นรูป 3 มิติ JPG ตอนท้ายอัตโนมัติ) */
  function renderP6PosterCard(unit, idx) {
    const earnedStars = Store.getUnitStars(state.progress, unit.id);
    const isRegistered = Boolean(window.ScienceGames.get(unit.id));
    const theme = unit.accentTheme || 'sky';
    const coverMedia = unit.cover
      ? `<img class="poster-bg-img" src="${UI.assetUrl(unit.cover)}" alt="ภาพปก ${UI.escapeAttr(unit.title)}" loading="lazy" />`
      : Art.unitCoverSvg(unit.id);

    return `
      <article class="poster-card p6-poster-card theme-${theme}" style="--stagger-idx:${idx}">
        <button
          type="button"
          id="unit-card-${unit.id}"
          class="poster-card-btn"
          data-action="start-game"
          data-game="${unit.id}"
          aria-label="หน่วยที่ ${unit.unitNumber} ${UI.escapeAttr(unit.title)}"
        >
          ${coverMedia}
          <span class="poster-top-badges">
            <span class="p6-unit-chip theme-${theme}">
              <span class="p6-unit-num">${unit.unitNumber}</span>
              ${Art.icon(unit.uiIcon, 'svg-icon-sm')}
            </span>
            <span class="poster-stars-pill" aria-label="ได้ ${earnedStars} จาก 3 ดาว">
              ${UI.renderStarRow(earnedStars, 3, 'svg-icon-xs')}
            </span>
          </span>
          <span class="poster-scrim">
            <span class="poster-title-col">
              <span class="poster-title">${unit.shortName}</span>
              <span class="poster-mech-tag">
                ${Art.icon(unit.mechanicIcon, 'svg-icon-xs')}
                <span>${unit.mechanicTag}</span>
              </span>
            </span>
            <span class="poster-play-pill theme-${theme}">
              ${Art.icon(isRegistered ? 'play_arrow' : 'sparkle_all', 'svg-icon-sm')}
              <span>${isRegistered ? 'เล่น!' : unit.phaseLabel}</span>
            </span>
          </span>
        </button>
      </article>
    `;
  }

  function renderBossBannerCard() {
    const boss = window.SCIENCE_DATA.p6Boss;
    const totalP6Stars = Store.getTotalP6Stars(state.progress);
    const bossUnlocked = Store.isBossUnlocked(state.progress, state);
    const reqStars = boss.requiredStars || 12;
    const bossStars = Store.getUnitStars(state.progress, boss.id);
    const coverMedia = boss.cover
      ? `<img class="poster-bg-img" src="${UI.assetUrl(boss.cover)}" alt="ภาพปก ${UI.escapeAttr(boss.title)}" loading="lazy" />`
      : Art.unitCoverSvg(boss.id);

    return `
      <article class="poster-card boss-banner-card ${bossUnlocked ? 'is-unlocked' : 'is-locked'}">
        <button
          type="button"
          id="boss-banner-btn"
          class="poster-card-btn boss-card-btn"
          data-action="start-game"
          data-game="${boss.id}"
          aria-label="${UI.escapeAttr(boss.title)}"
        >
          ${coverMedia}
          <span class="poster-top-badges">
            <span class="p6-unit-chip theme-gold">
              ${bossUnlocked ? Art.icon('crown_boss', 'svg-icon-sm') : Art.icon('lock_badge', 'svg-icon-sm')}
              <span>BOSS ป.6</span>
            </span>
            <span class="poster-stars-pill">
              ${
                bossUnlocked
                  ? UI.renderStarRow(bossStars, 3, 'svg-icon-xs')
                  : `${Art.icon('star_gold', 'svg-icon-xs')} <span>${totalP6Stars}/${reqStars}</span>`
              }
            </span>
          </span>
          <span class="poster-scrim">
            <span class="poster-title-col">
              <span class="poster-title">${boss.shortName}</span>
              <span class="poster-mech-tag">
                ${Art.icon('boss_castle', 'svg-icon-xs')}
                <span>${bossUnlocked ? boss.mechanicTag : `ครบ ${reqStars} ดาวปลดล็อก`}</span>
              </span>
            </span>
            <span class="poster-play-pill theme-gold">
              ${bossUnlocked ? Art.icon('play_arrow', 'svg-icon-sm') : Art.icon('lock_badge', 'svg-icon-sm')}
              <span>${bossUnlocked ? 'ท้าชิง!' : 'ล็อก'}</span>
            </span>
          </span>
        </button>
      </article>
    `;
  }

  /* แท็บ 1: หน้าแรก — เกาะวิทยาศาสตร์ ป.6 (2 โลก) + การ์ดโปสเตอร์ทั้ง 6 หน่วย + ด่านบอส */
  function renderIslandMapTab() {
    const worldMeta =
      window.SCIENCE_DATA.p6Worlds.find((w) => w.id === state.activeWorld) ||
      window.SCIENCE_DATA.p6Worlds[0];
    const worldUnits = Store.getP6UnitsByWorld(worldMeta.id);
    const boss = window.SCIENCE_DATA.p6Boss;
    const bossUnlocked = Store.isBossUnlocked(state.progress, state);
    const totalP6Stars = Store.getTotalP6Stars(state.progress);
    const reqStars = boss.requiredStars || 12;

    const unitPinsHtml = worldUnits
      .map((u) => {
        const stars = Store.getUnitStars(state.progress, u.id);
        return `
          <button
            type="button"
            id="island-pin-${u.id}"
            class="island-pin ${u.pinClass} pin-theme-${u.accentTheme}"
            data-action="start-game"
            data-game="${u.id}"
            aria-label="หน่วยที่ ${u.unitNumber} ${UI.escapeAttr(u.title)}"
            title="หน่วยที่ ${u.unitNumber}: ${UI.escapeAttr(u.title)}"
          >
            <span class="pin-marker" aria-hidden="true">
              <span class="pin-halo"></span>
              <span class="pin-disc">${Art.icon(u.uiIcon, 'pin-svg')}</span>
              <span class="pin-unit-badge">${u.unitNumber}</span>
            </span>
            <span class="pin-label-pill">
              <span class="pin-short-name">${u.shortName}</span>
              <span class="pin-stars-mini">${UI.renderStarRow(stars, 3, 'svg-icon-2xs')}</span>
            </span>
          </button>
        `;
      })
      .join('');

    const bossPinHtml = `
      <button
        type="button"
        id="island-pin-boss"
        class="island-pin ${worldMeta.bossPinClass} pin-theme-gold ${bossUnlocked ? 'is-boss-open' : 'is-boss-locked'}"
        data-action="start-game"
        data-game="${boss.id}"
        aria-label="${UI.escapeAttr(boss.title)}"
        title="${bossUnlocked ? 'ปลดล็อกแล้ว! กดเพื่อท้าชิงด่านบอส' : `สะสมครบ ${reqStars} ดาวเพื่อปลดล็อกด่านบอส`}"
      >
        <span class="pin-marker" aria-hidden="true">
          <span class="pin-halo"></span>
          <span class="pin-disc">${bossUnlocked ? Art.icon('crown_boss', 'pin-svg') : Art.icon('lock_badge', 'pin-svg')}</span>
        </span>
        <span class="pin-label-pill boss-pill">
          <span class="pin-short-name">${bossUnlocked ? 'บอส ป.6!' : `บอส ${totalP6Stars}/${reqStars}`}</span>
        </span>
      </button>
    `;

    const term1Units = Store.getP6UnitsByWorld('term1');
    const term2Units = Store.getP6UnitsByWorld('term2');
    const t1Stats = Store.getWorldStats(state.progress, 'term1');
    const t2Stats = Store.getWorldStats(state.progress, 'term2');

    return `
      <div class="kids-home-stack">
        <h1 class="sr-only">เกาะวิทยาศาสตร์ ป.6 ทั้ง 6 หน่วย 2 โลก และด่านบอส</h1>

        <!-- HERO: เกาะผจญภัย 3 มิติ (แสดง 3 หน่วยของเทอมที่เลือก + ปราสาทบอส) -->
        <section class="island-hero-wrap" aria-label="แผนที่เกาะวิทยาศาสตร์ ป.6 ${UI.escapeAttr(worldMeta.label)}">
          <div class="island-stage world-stage-${worldMeta.id}">
            <img
              class="island-bg-img"
              src="${UI.assetUrl('assets/images/island-map.jpg')}"
              alt="เกาะผจญภัยวิทยาศาสตร์ ป.6 ${UI.escapeAttr(worldMeta.fullLabel)}"
            />

            <button
              type="button"
              class="island-world-badge tone-${worldMeta.theme}"
              data-action="toggle-world"
              title="แตะเพื่อสลับระหว่าง เทอม 1 และ เทอม 2"
            >
              ${Art.icon(worldMeta.icon, 'svg-icon-sm')}
              <span>${worldMeta.label} • ${worldMeta.unitRange}</span>
            </button>

            <button
              type="button"
              id="random-mission-btn"
              class="island-random-fab"
              data-action="random-game"
              aria-label="สุ่มหน่วยในเทอมนี้"
              title="สุ่มเล่น!"
            >
              ${Art.icon('dice', 'svg-icon')}
              <span>สุ่ม!</span>
            </button>

            ${unitPinsHtml}
            ${bossPinHtml}
          </div>
        </section>

        <!-- แถบสลับโลกใหญ่กดง่าย (เทอม 1 / เทอม 2) -->
        <div class="world-switcher-row" role="group" aria-label="สลับโลกเทอม 1 และเทอม 2">
          <button
            type="button"
            class="world-switch-card tone-amber ${state.activeWorld === 'term1' ? 'active' : ''}"
            data-action="set-world"
            data-world="term1"
            aria-pressed="${state.activeWorld === 'term1' ? 'true' : 'false'}"
          >
            <span class="world-card-icon">${Art.icon('book_t1', 'svg-icon')}</span>
            <span class="world-card-label">เทอม 1</span>
            <span class="world-card-stars">${Art.icon('star_gold', 'svg-icon-xs')} ${t1Stats.earned}/${t1Stats.max}</span>
          </button>

          <button
            type="button"
            class="world-switch-card tone-sky ${state.activeWorld === 'term2' ? 'active' : ''}"
            data-action="set-world"
            data-world="term2"
            aria-pressed="${state.activeWorld === 'term2' ? 'true' : 'false'}"
          >
            <span class="world-card-icon">${Art.icon('book_t2', 'svg-icon')}</span>
            <span class="world-card-label">เทอม 2</span>
            <span class="world-card-stars">${Art.icon('star_gold', 'svg-icon-xs')} ${t2Stats.earned}/${t2Stats.max}</span>
          </button>
        </div>

        <!-- การ์ดโปสเตอร์ทั้ง 6 หน่วย (แยกเทอม 1 / เทอม 2 ชัดเจน + ด่านบอส) -->
        <section class="world-units-section" aria-label="หน่วยการเรียนรู้ เทอม 1">
          <div class="world-section-pill tone-amber">
            ${Art.icon('book_t1', 'svg-icon-xs')}
            <span>เทอม 1 • หน่วย 1–3</span>
          </div>
          <div class="p6-cards-grid">
            ${term1Units.map((u, i) => renderP6PosterCard(u, i)).join('')}
          </div>
        </section>

        <section class="world-units-section" aria-label="หน่วยการเรียนรู้ เทอม 2">
          <div class="world-section-pill tone-sky">
            ${Art.icon('book_t2', 'svg-icon-xs')}
            <span>เทอม 2 • หน่วย 4–6</span>
          </div>
          <div class="p6-cards-grid">
            ${term2Units.map((u, i) => renderP6PosterCard(u, i)).join('')}
          </div>
        </section>

        <section class="world-units-section" aria-label="ด่านบอสสรุปรวม ป.6">
          ${renderBossBannerCard()}
        </section>
      </div>
    `;
  }

  /* แท็บ 2: คลังเกมทั้งหมด (6 หน่วย ป.6 + ด่านบอส + 4 มินิเกมฝึกไวที่เล่นได้ทันที) */
  function renderGamesLibraryTab() {
    const allUnits = window.SCIENCE_DATA.p6Units || [];
    const classicIds = ['quiz', 'sort', 'memory', 'blitz'];
    const classicGames = classicIds
      .map((id) => window.ScienceGames.get(id))
      .filter(Boolean);

    const classicCardsHtml = classicGames
      .map((g, idx) => {
        const best = state.progress.bestScores[g.id] || 0;
        const theme = g.accentTheme || 'sky';
        return `
          <article class="poster-card theme-${theme}" style="--stagger-idx:${idx}">
            <button
              type="button"
              id="classic-play-${g.id}"
              class="poster-card-btn"
              data-action="start-game"
              data-game="${g.id}"
              aria-label="เล่นเกม ${UI.escapeAttr(g.title)}"
            >
              <img class="poster-bg-img" src="${UI.assetUrl(g.cover)}" alt="ภาพปก ${UI.escapeAttr(g.title)}" loading="lazy" />
              <span class="poster-top-badges">
                <span class="cover-icon-badge theme-${theme}">${Art.icon(g.uiIcon || 'sparkle_all', 'svg-icon')}</span>
                ${best > 0 ? `<span class="poster-score-pill">${Art.icon('star_gold', 'svg-icon-xs')} <span>${best}</span></span>` : ''}
              </span>
              <span class="poster-scrim">
                <span class="poster-title">${CLASSIC_SHORT_NAMES[g.id] || g.title}</span>
                <span class="poster-play-pill theme-${theme}">
                  ${Art.icon('play_arrow', 'svg-icon-sm')}
                  <span>เล่น!</span>
                </span>
              </span>
            </button>
          </article>
        `;
      })
      .join('');

    return `
      <div class="kids-home-stack">
        <h1 class="sr-only">รวมเกมวิทยาศาสตร์ ป.6 และมินิเกมฝึกไว</h1>

        <section class="world-units-section">
          <div class="world-section-pill tone-amber">
            ${Art.icon('crown_boss', 'svg-icon-xs')}
            <span>ภารกิจ ป.6 ทั้ง 6 หน่วย</span>
          </div>
          <div class="p6-cards-grid">
            ${allUnits.map((u, i) => renderP6PosterCard(u, i)).join('')}
          </div>
        </section>

        <section class="world-units-section">
          ${renderBossBannerCard()}
        </section>

        ${
          classicGames.length
            ? `
          <section class="world-units-section" aria-label="มินิเกมฝึกไว">
            <div class="world-section-pill tone-sky">
              ${Art.icon('gamepad', 'svg-icon-xs')}
              <span>ฝึกไว 4 มินิเกม</span>
            </div>
            <div class="poster-cards-grid">
              ${classicCardsHtml}
            </div>
          </section>
        `
            : ''
        }
      </div>
    `;
  }

  /* แท็บ 3: สถิติ ป.6 แบบภาพ (ตัวเลขใหญ่ + กราฟดาว 6 หน่วย) */
  function renderProgressTab() {
    const units = window.SCIENCE_DATA.p6Units || [];
    const totalP6Stars = Store.getTotalP6Stars(state.progress);
    const clearedCount = Store.getClearedP6Count(state.progress);

    const barsHtml = units
      .map((u) => {
        const stars = Store.getUnitStars(state.progress, u.id);
        const heightPct = Math.max(18, Math.round((stars / 3) * 100));
        return `
          <div class="capsule-col">
            <span class="capsule-score-val">${stars}★</span>
            <div class="capsule-bar bar-theme-${u.accentTheme}" style="height:${heightPct}%"></div>
            <span class="capsule-name" title="${UI.escapeAttr(u.title)}">
              ${Art.icon(u.uiIcon, 'svg-icon-xs')}
              <span>น.${u.unitNumber}</span>
            </span>
          </div>
        `;
      })
      .join('');

    return `
      <section class="cream-sheet clay-surface">
        <h1 class="sr-only">สถิติความก้าวหน้าวิทยาศาสตร์ ป.6</h1>
        <div class="stats-hero-numbers">
          <div class="stat-num-box">
            <span class="stat-icon-circle pill-sky">${Art.icon('check_circle', 'svg-icon-md')}</span>
            <span class="stat-big-val">${clearedCount}/6</span>
            <span class="stat-label">หน่วย</span>
          </div>
          <div class="stat-num-box">
            <span class="stat-icon-circle pill-amber">${Art.icon('star_gold', 'svg-icon-md')}</span>
            <span class="stat-big-val">${totalP6Stars}/18</span>
            <span class="stat-label">ดาว ป.6</span>
          </div>
          <div class="stat-num-box">
            <span class="stat-icon-circle pill-emerald">${Art.icon('trophy', 'svg-icon-md')}</span>
            <span class="stat-big-val">${state.progress.totalPoints}</span>
            <span class="stat-label">แต้ม</span>
          </div>
        </div>

        <div class="capsule-chart p6-six-chart">${barsHtml}</div>
      </section>
    `;
  }

  /* แท็บ 4: โปรไฟล์ + เหรียญตรา ป.6 ทั้ง 7 เหรียญ */
  function renderProfileTab() {
    const badges = window.SCIENCE_DATA.p6Badges || [];
    const unlockedCount = badges.filter((b) => state.progress.badges.includes(b.id)).length;
    const totalP6Stars = Store.getTotalP6Stars(state.progress);
    const reqStars = (window.SCIENCE_DATA.p6Boss && window.SCIENCE_DATA.p6Boss.requiredStars) || 12;

    const medalsHtml = badges
      .map((b) => {
        const unlocked = state.progress.badges.includes(b.id);
        return `
          <div class="medal-tile ${unlocked ? `unlocked theme-${b.theme}` : ''}" title="${UI.escapeAttr(b.rule)}">
            <span class="medal-icon-wrap">
              ${unlocked ? Art.icon(b.icon, 'svg-icon-lg') : Art.icon('lock_badge', 'svg-icon-md')}
            </span>
            <span class="medal-tile-name">${b.name}</span>
          </div>
        `;
      })
      .join('');

    return `
      <section class="cream-sheet clay-surface">
        <div class="profile-hero-compact">
          <div class="profile-big-avatar">
            <img src="${UI.assetUrl('assets/images/avatar.jpg')}" alt="โปรไฟล์นักสำรวจวิทย์ ป.6" />
          </div>
          <span class="gold-pill-badge">
            ${Art.icon('crown_boss', 'svg-icon-sm')}
            <span>${Store.getP6RankTitle(state.progress)}</span>
          </span>
        </div>

        <div class="profile-quick-bar">
          <span class="medals-head-badge">
            ${Art.icon('star_gold', 'svg-icon-sm')}
            <span>${totalP6Stars}/${reqStars} สู่บอส</span>
          </span>
          <span class="medals-head-badge">
            ${Art.icon('trophy', 'svg-icon-sm')}
            <span>${unlockedCount}/${badges.length} เหรียญ</span>
          </span>
          <button
            type="button"
            class="clay-icon-btn"
            data-action="reset-progress"
            aria-label="รีเซ็ตสถิติในเครื่อง"
            title="รีเซ็ตสถิติในเครื่อง"
          >
            ${Art.icon('refresh', 'svg-icon-sm')}
          </button>
        </div>

        <div class="medals-visual-grid p6-seven-medals">${medalsHtml}</div>
      </section>
    `;
  }

  function renderGoldenDock() {
    const tabs = [
      { id: 'map', label: 'เกาะ', icon: 'map' },
      { id: 'games', label: 'เกม', icon: 'gamepad' },
      { id: 'progress', label: 'สถิติ', icon: 'chart' },
      { id: 'profile', label: 'ฉัน', icon: 'user_circle' }
    ];

    return `
      <nav class="golden-bottom-dock" aria-label="แถบเมนูหลัก">
        ${tabs
          .map((t) => {
            const isActive = state.view === 'hub' && state.tab === t.id;
            return `
              <button
                type="button"
                id="dock-tab-${t.id}"
                class="dock-item ${isActive ? 'active' : ''}"
                data-action="set-tab"
                data-tab="${t.id}"
                ${isActive ? 'aria-current="page"' : ''}
                aria-label="${t.label}"
              >
                ${Art.icon(t.icon, 'dock-svg')}
                <span class="dock-label">${t.label}</span>
              </button>
            `;
          })
          .join('')}
      </nav>
    `;
  }

  function render() {
    document.body.classList.toggle('classroom-mode', state.classroomLarge);
    const root = document.getElementById('app-root');
    if (!root) return;

    let contentHtml = '';
    if (state.view === 'hub') {
      let tabBody = '';
      if (state.tab === 'map') tabBody = renderIslandMapTab();
      else if (state.tab === 'games') tabBody = renderGamesLibraryTab();
      else if (state.tab === 'progress') tabBody = renderProgressTab();
      else tabBody = renderProfileTab();
      contentHtml = `${renderCompactHud()}<main id="main-content">${tabBody}</main>${renderGoldenDock()}`;
    } else if (state.view === 'preview') {
      const unitMeta = Store.getUnitMeta(state.previewUnitId);
      contentHtml = `<main id="main-content">${UI.renderUnitPreviewStage(unitMeta, {
        bestStars: Store.getUnitStars(state.progress, unitMeta.id),
        bossUnlocked: Store.isBossUnlocked(state.progress, state),
        totalP6Stars: Store.getTotalP6Stars(state.progress)
      })}</main>`;
    } else if (state.view === 'play') {
      const game = window.ScienceGames.get(state.activeGame);
      const rendered = game.render(createGameContext());
      if (rendered.shellType === 'interactive') {
        contentHtml = `<main id="main-content">${UI.renderInteractiveShell(rendered)}</main>`;
      } else {
        contentHtml = `<main id="main-content">${UI.renderMeadowShell({
          title: game.title,
          centerArtKey: rendered.centerArtKey || game.artKey,
          speakPayload: rendered.speakPayload || '',
          bodyHtml: rendered.bodyHtml
        })}</main>`;
      }
    } else {
      const game = window.ScienceGames.get(state.activeGame);
      contentHtml = `<main id="main-content">${UI.renderResultView({
        game,
        session: state.session,
        teamMode: state.teamMode
      })}</main>`;
    }

    root.innerHTML = contentHtml;

    // เรียก hook onMount สำหรับเกม Interactive (เช่น Drag/Tap controller หรือ Canvas)
    if (state.view === 'play' && state.activeGame) {
      const game = window.ScienceGames.get(state.activeGame);
      if (game && typeof game.onMount === 'function') {
        game.onMount(root, createGameContext());
      }
    }
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn || btn.disabled) return;
    const action = btn.getAttribute('data-action');

    switch (action) {
      case 'go-hub':
        clearActiveLifecycle();
        window.ScienceAudio.stopSpeak();
        window.ScienceAudio.playClick();
        state.progress = Store.loadProgress();
        state.view = 'hub';
        render();
        return;
      case 'set-tab':
        clearActiveLifecycle();
        window.ScienceAudio.stopSpeak();
        window.ScienceAudio.playClick();
        state.progress = Store.loadProgress();
        state.view = 'hub';
        state.tab = btn.getAttribute('data-tab');
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      case 'set-world':
        window.ScienceAudio.playClick();
        state.activeWorld = btn.getAttribute('data-world') === 'term2' ? 'term2' : 'term1';
        Store.savePrefs(state);
        render();
        return;
      case 'toggle-world':
        window.ScienceAudio.playClick();
        state.activeWorld = state.activeWorld === 'term1' ? 'term2' : 'term1';
        Store.savePrefs(state);
        render();
        return;
      case 'toggle-teacher-unlock':
        window.ScienceAudio.playClick();
        state.teacherUnlock = !state.teacherUnlock;
        Store.savePrefs(state);
        render();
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
      case 'reset-progress':
        window.ScienceAudio.playClick();
        state.progress = Store.resetProgress();
        render();
        return;
      case 'start-game':
        startGameOrUnit(btn.getAttribute('data-game'));
        return;
      case 'random-game':
        startRandomWorldUnit();
        return;
      case 'replay':
        if (state.activeGame) startGameOrUnit(state.activeGame);
        return;
      case 'speak-text':
        window.ScienceAudio.speakThai(btn.getAttribute('data-say') || '');
        return;
    }

    if (state.view === 'play' && state.activeGame) {
      const game = window.ScienceGames.get(state.activeGame);
      if (game && typeof game.handleAction === 'function') {
        game.handleAction(action, btn, createGameContext());
      }
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
