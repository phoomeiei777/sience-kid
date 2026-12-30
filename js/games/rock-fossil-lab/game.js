/* เกม ป.6 หน่วยที่ 3: ล่าฟอสซิล & เตาหลอมวัฏจักรหิน (rock-fossil-lab)
 * ช่วงที่ 1: เตาหลอมวัฏจักรหิน 2.5D (4 ออเดอร์: 1 ขั้น × 2 + 2 ขั้น × 2) พร้อมวงจรวัฏจักรหินสด
 * ช่วงที่ 2: กระดานขุดฟอสซิล HTML5 Canvas 2 ชั้น (ค้อนกะเทาะหินแข็ง -> แปรงปัดฝุ่นอ่อน -> จับคู่ภาพสภาพแวดล้อมโบราณ 3 แหล่ง)
 */
(function () {
  const Art = window.ScienceArt;
  const UI = window.ScienceUI;

  const TOUR_KEYS = {
    forge: 'rf_tour_forge_v1',
    dig: 'rf_tour_dig_v1'
  };

  const TOUR_STEPS = {
    forge: [
      {
        selector: '.rf-order-card',
        preferSide: 'bottom',
        title: 'ดูออเดอร์หินใช้งานจริง',
        desc: 'สังเกตชื่อหินเป้าหมายและประเภทหิน (หินอัคนี / หินตะกอน / หินแปร) รวมถึงวงจรวัฏจักรหินด้านขวา'
      },
      {
        selector: '.rf-levers-dock',
        preferSide: 'top',
        title: 'กดคันโยกควบคุมวัฏจักรหิน',
        desc: 'เลือกกระบวนการทางธรณีวิทยาทั้ง 5 แบบ (หรือกดคีย์ 1–5) เพื่อหลอม เย็นตัว ทับถมเชื่อมประสาน หรือแปรสภาพหิน!'
      }
    ],
    dig: [
      {
        selector: '.rf-dig-board-wrap',
        preferSide: 'bottom',
        title: 'ขุดสำรวจชั้นหินตะกอน',
        desc: 'ลากนิ้วหรือเมาส์ขูดบนแผ่นหิน! ขั้นแรกใช้ "ค้อน" กะเทาะหินแข็งด้านบน แล้วเปลี่ยนเป็น "แปรง" ปัดฝุ่นเผยฟอสซิล'
      },
      {
        selector: '.rf-dig-tools-dock',
        preferSide: 'top',
        title: 'สลับค้อนและแปรงให้ถูกจังหวะ',
        desc: 'เมื่อกะเทาะจนเห็นชั้นฝุ่นใกล้ฟอสซิล ให้กดเปลี่ยนเป็นแปรง (คีย์ 2) เพื่อปัดออกอย่างเบามือ!'
      }
    ]
  };

  const GRID_COLS = 24;
  const GRID_ROWS = 18;
  const REVEAL_THRESHOLD = 0.8;

  function getData() {
    return window.SCIENCE_DATA && window.SCIENCE_DATA.rockFossil;
  }

  function hasSeenTour(stageKey) {
    try {
      const k = TOUR_KEYS[stageKey];
      return Boolean(k && typeof localStorage !== 'undefined' && localStorage.getItem(k) === '1');
    } catch (_) {
      return false;
    }
  }

  function markTourSeen(stageKey) {
    try {
      const k = TOUR_KEYS[stageKey];
      if (k && typeof localStorage !== 'undefined') localStorage.setItem(k, '1');
    } catch (_) {}
  }

  function helpIconSvg() {
    return `<svg viewBox="0 0 24 24" class="svg-icon-xs" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.16"/><path d="M9.4 9.2a2.7 2.7 0 0 1 5.1.9c0 1.8-2.5 2.2-2.5 3.6"/><circle cx="12" cy="17.2" r="0.9" fill="currentColor" stroke="none"/></svg>`;
  }

  function teardownActive(session) {
    if (!session) return;
    if (typeof session._teardown === 'function') {
      try {
        session._teardown();
      } catch (_) {}
      session._teardown = null;
    }
  }

  /* สุ่ม 4 ออเดอร์เตาหลอม (2 ออเดอร์ 1 ขั้น + 2 ออเดอร์ 2 ขั้น) */
  function buildForgeQueue() {
    const D = getData();
    const oneStep = UI.shuffle(D.forgeOrders.filter((o) => o.steps === 1)).slice(0, 2);
    const twoStep = UI.shuffle(D.forgeOrders.filter((o) => o.steps === 2)).slice(0, 2);
    return [...oneStep, ...twoStep];
  }

  /* สุ่ม 3 ฟอสซิลสำหรับช่วงขุดสำรวจ พร้อมตัวเลือกสภาพแวดล้อม 3 การ์ดต่อฟอสซิล */
  function buildFossilQueue() {
    const D = getData();
    const allEnvIds = Object.keys(D.environments);
    return UI.shuffle(D.fossils)
      .slice(0, 3)
      .map((f) => {
        const distractors = UI.shuffle(allEnvIds.filter((eid) => eid !== f.envId)).slice(0, 2);
        return {
          ...f,
          envChoices: UI.shuffle([f.envId, ...distractors])
        };
      });
  }

  /* สร้างตารางเซลล์ดิน-หิน 2 ชั้น (2 = หินแข็ง, 1 = ฝุ่นอ่อน, 0 = สะอาด) */
  function createDigGrid() {
    const cells = new Uint8Array(GRID_COLS * GRID_ROWS);
    cells.fill(2);
    return cells;
  }

  /* คำนวณเปอร์เซ็นต์การเปิดเผยบริเวณกลางที่ฟอสซิลอยู่ */
  function computeRevealProgress(cells) {
    const cx = (GRID_COLS - 1) / 2;
    const cy = (GRID_ROWS - 1) / 2;
    const rx = 8.4;
    const ry = 6.4;
    let totalWeight = 0;
    let clearedWeight = 0;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const norm = ((c - cx) / rx) ** 2 + ((r - cy) / ry) ** 2;
        if (norm <= 1) {
          totalWeight += 2;
          const v = cells[r * GRID_COLS + c];
          clearedWeight += 2 - v; // state 2->0, state 1->1, state 0->2
        }
      }
    }
    return totalWeight > 0 ? clearedWeight / totalWeight : 0;
  }

  function computeCleanRevealRatio(cells) {
    const cx = (GRID_COLS - 1) / 2;
    const cy = (GRID_ROWS - 1) / 2;
    const rx = 8.4;
    const ry = 6.4;
    let total = 0;
    let clean = 0;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const norm = ((c - cx) / rx) ** 2 + ((r - cy) / ry) ** 2;
        if (norm <= 1) {
          total += 1;
          if (cells[r * GRID_COLS + c] === 0) clean += 1;
        }
      }
    }
    return total > 0 ? clean / total : 0;
  }

  function isInFossilCore(c, r) {
    const cx = (GRID_COLS - 1) / 2;
    const cy = (GRID_ROWS - 1) / 2;
    return ((c - cx) / 7.2) ** 2 + ((r - cy) / 5.4) ** 2 <= 1;
  }

  /* ==================== STAGE 1 LOGIC: ROCK FORGE ==================== */
  function loadForgeOrder(s, idx) {
    const order = s.forgeQueue[idx];
    if (!order) return;
    s.forgeIndex = idx;
    s.currentRock = order.startRock;
    s.orderAttempts = 0;
    s.orderSolved = false;
    s.showClue = false;
    s.forgeFx = null;
    s.forgeFeedback = null;
  }

  function applyForgeProcess(processId, ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'forge' || s.orderSolved || s.tourActive) return;
    const D = getData();
    const order = s.forgeQueue[s.forgeIndex];
    if (!order) return;

    s.orderAttempts += 1;
    s.forgeTotalClicks += 1;
    const res = D.transformRock(s.currentRock, processId, order);

    if (res.blocked) {
      s.forgeWrongClicks += 1;
      s.forgeFx = 'shake';
      s.forgeFeedback = {
        type: 'wrong',
        headline: 'ยังแปรสภาพไม่ได้ในขั้นนี้!',
        detail: res.hint
      };
      window.ScienceAudio.playWrong();
      ctx.render();
      return;
    }

    s.currentRock = res.nextRock;
    s.forgeFx = res.fx;

    // เสียงเอฟเฟกต์ตามกระบวนการ
    if (processId === 'melt' || processId === 'cool_slow' || processId === 'cool_fast') {
      if (window.ScienceAudio.playMagmaForge) window.ScienceAudio.playMagmaForge();
      else window.ScienceAudio.playClick();
    } else if (processId === 'metamorph') {
      if (window.ScienceAudio.playPressCrunch) window.ScienceAudio.playPressCrunch();
      else window.ScienceAudio.playClick();
    } else {
      window.ScienceAudio.playClick();
    }

    if (s.currentRock === order.targetRock) {
      s.orderSolved = true;
      s.forgeSolvedCount += 1;
      const extraClicks = Math.max(0, s.orderAttempts - order.steps);
      if (extraClicks === 0) s.forgePerfectOrders += 1;
      const pts = Math.max(20, 40 - extraClicks * 8);
      s.forgeScore += pts;
      s.score = s.forgeScore + (s.mineralScore || 0) + s.digScore;
      s.forgedHistory.push({
        rockId: order.targetRock,
        clientUse: order.clientUse,
        perfect: extraClicks === 0
      });
      s.forgeFeedback = {
        type: 'solved',
        headline: `หลอม "${D.rocks[order.targetRock].name}" สำเร็จ! (+${pts})`,
        detail: `${D.rocks[order.targetRock].trait} — เหมาะสำหรับ${order.clientUse}`
      };
      window.ScienceAudio.playCorrect();
      ctx.render();
      return;
    }

    // เช็คว่าเป็นขั้นกลางที่ถูกต้องของออเดอร์ 2 ขั้นหรือไม่
    const isGoodIntermediate =
      order.steps === 2 &&
      ((order.targetRock === 'marble' && s.currentRock === 'limestone') ||
        (order.targetRock === 'slate' && s.currentRock === 'shale') ||
        (order.targetRock === 'gneiss' && s.currentRock === 'granite') ||
        (order.targetRock === 'basalt' && s.currentRock === 'magma'));

    if (isGoodIntermediate) {
      s.forgeFeedback = {
        type: 'step',
        headline: `เยี่ยมมาก! ขั้นที่ 1 ได้ "${D.rocks[s.currentRock].name}" แล้ว (เหลืออีก 1 ขั้น!)`,
        detail: `สังเกตวงจรวัฏจักรหินแล้วเลือกกระบวนการถัดไปเพื่อเปลี่ยนเป็น "${D.rocks[order.targetRock].name}" กันเลย!`
      };
    } else {
      s.forgeWrongClicks += 1;
      s.forgeFeedback = {
        type: 'warn',
        headline: `ตอนนี้ได้ "${D.rocks[s.currentRock].name}" (ยังไม่ตรงออเดอร์)`,
        detail: `${res.message} — กด "เริ่มก้อนนี้ใหม่" หรือกดกระบวนการต่อบนวัฏจักรหินได้เลย!`
      };
    }

    ctx.render();
  }

  function nextForgeOrder(ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'forge') return;
    window.ScienceAudio.playClick();
    if (s.forgeIndex + 1 >= s.forgeQueue.length) {
      s.phase = 'forge-review';
      ctx.render();
      return;
    }
    loadForgeOrder(s, s.forgeIndex + 1);
    ctx.render();
  }

  /* ==================== STAGE 2 LOGIC: FOSSIL EXCAVATION ==================== */
  function startDigPhase(ctx) {
    const s = ctx.session;
    if (!s) return;
    teardownActive(s);
    window.ScienceAudio.playClick();
    s.phase = 'dig';
    loadDigSite(s, 0);
    s.tourStage = 'dig';
    s.tourStep = 0;
    s.tourActive = !hasSeenTour('dig');
    ctx.render();
  }

  function loadDigSite(s, idx) {
    s.digIndex = idx;
    s.digTool = 'hammer'; // 'hammer' | 'brush'
    s.digState = 'digging'; // 'digging' | 'match' | 'matched'
    s.digGrid = createDigGrid();
    s.digProgress = 0;
    s.digCleanRatio = 0;
    s.hammerWarnings = 0;
    s.envWrongTries = 0;
    s.digFeedback = null;
  }

  function completeDigReveal(ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'dig' || s.digState !== 'digging') return;
    teardownActive(s);
    s.digGrid.fill(0);
    s.digProgress = 1;
    s.digCleanRatio = 1;
    s.digState = 'match';
    const fossil = s.fossilQueue[s.digIndex];
    const digPts = Math.max(15, 25 - s.hammerWarnings * 3);
    s.digScore += digPts;
    s.score = s.forgeScore + (s.mineralScore || 0) + s.digScore;
    s.digFeedback = {
      type: 'ok',
      headline: `ค้นพบ "${fossil.shortName}" สมบูรณ์! (+${digPts})`,
      detail: `พบใน${fossil.foundInRock} • แตะเลือกภาพสภาพแวดล้อมในอดีตให้ตรง!`
    };
    if (window.ScienceAudio.playFossilReveal) window.ScienceAudio.playFossilReveal();
    else window.ScienceAudio.playCorrect();
    ctx.render();
  }

  function pickEnvironment(envId, ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'dig' || s.digState !== 'match') return;
    const fossil = s.fossilQueue[s.digIndex];
    if (!fossil) return;

    s.envTotalTries += 1;
    if (envId === fossil.envId) {
      s.digState = 'matched';
      s.fossilsCompleted += 1;
      if (s.envWrongTries === 0) s.envFirstTryCorrect += 1;
      const pts = s.envWrongTries === 0 ? 40 : 22;
      s.digScore += pts;
      s.score = s.forgeScore + (s.mineralScore || 0) + s.digScore;
      s.digFeedback = {
        type: 'solved',
        headline: `ถูกต้อง! ${getData().environments[envId].name} (+${pts})`,
        detail: fossil.fact
      };
      window.ScienceAudio.playCorrect();
      ctx.render();
      return;
    }

    s.envWrongTries += 1;
    const pickedEnv = getData().environments[envId];
    s.digFeedback = {
      type: 'wrong',
      headline: `ยังไม่ใช่ "${pickedEnv ? pickedEnv.name : ''}" ลองคิดอีกที!`,
      detail: `สังเกตรูปร่างของ "${fossil.shortName}" ว่าสิ่งมีชีวิตนี้น่าจะอาศัยอยู่ที่ไหนในอดีต`
    };
    window.ScienceAudio.playWrong();
    ctx.render();
  }

  function nextDigSite(ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'dig') return;
    window.ScienceAudio.playClick();
    if (s.digIndex + 1 >= s.fossilQueue.length) {
      teardownActive(s);
      ctx.finishGame();
      return;
    }
    loadDigSite(s, s.digIndex + 1);
    ctx.render();
  }

  /* ==================== RENDER HELPERS ==================== */
  function renderRockCycleDiagram(currentNode, targetNode) {
    const nodeCls = (id) => {
      const classes = ['rf-cycle-node'];
      if (currentNode === id) classes.push('is-current');
      if (targetNode === id) classes.push('is-target');
      return classes.join(' ');
    };

    return `
      <div class="rf-cycle-box" aria-label="แผนภาพวัฏจักรหิน">
        <div class="rf-cycle-head">
          <span>วัฏจักรหินสด</span>
          <span class="rf-cycle-legend">
            <i class="is-dot-cur"></i>ตอนนี้
            <i class="is-dot-tgt"></i>เป้าหมาย
          </span>
        </div>
        <svg viewBox="0 0 260 198" class="rf-cycle-svg" role="img" aria-label="วงจรเปลี่ยนชนิดหิน แมกมา หินอัคนี หินตะกอน หินแปร">
          <defs>
            <marker id="rfArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8"/>
            </marker>
          </defs>
          <!-- ลูกศรเชื่อมวัฏจักร -->
          <path d="M98 34Q140 24 166 56" fill="none" stroke="#94A3B8" stroke-width="2.6" marker-end="url(#rfArrow)"/>
          <path d="M192 98Q198 134 168 152" fill="none" stroke="#94A3B8" stroke-width="2.6" marker-end="url(#rfArrow)"/>
          <path d="M112 162Q76 164 62 126" fill="none" stroke="#94A3B8" stroke-width="2.6" marker-end="url(#rfArrow)"/>
          <path d="M58 84Q56 54 78 40" fill="none" stroke="#94A3B8" stroke-width="2.6" marker-end="url(#rfArrow)"/>
          <!-- ลูกศรตัดกลาง (อัคนี -> แปร) -->
          <path d="M164 84Q126 98 92 106" fill="none" stroke="#C4B5FD" stroke-width="2.2" stroke-dasharray="5 4" marker-end="url(#rfArrow)"/>

          <!-- Node 1: แมกมา -->
          <g class="${nodeCls('magma')}" transform="translate(88, 34)">
            <rect x="-46" y="-19" width="92" height="38" rx="14"/>
            <text y="5" text-anchor="middle">แมกมา/ลาวา</text>
          </g>
          <!-- Node 2: หินอัคนี -->
          <g class="${nodeCls('igneous')}" transform="translate(192, 78)">
            <rect x="-48" y="-20" width="96" height="40" rx="14"/>
            <text y="5" text-anchor="middle">หินอัคนี</text>
          </g>
          <!-- Node 3: ตะกอน / หินตะกอน -->
          <g class="${nodeCls(currentNode === 'sediment' ? 'sediment' : 'sedimentary')}" transform="translate(154, 162)">
            <rect x="-56" y="-20" width="112" height="40" rx="14"/>
            <text y="5" text-anchor="middle">${currentNode === 'sediment' ? 'ตะกอนวัตถุดิบ' : 'หินตะกอน'}</text>
          </g>
          <!-- Node 4: หินแปร -->
          <g class="${nodeCls('metamorphic')}" transform="translate(64, 108)">
            <rect x="-44" y="-20" width="88" height="40" rx="14"/>
            <text y="5" text-anchor="middle">หินแปร</text>
          </g>
        </svg>
      </div>
    `;
  }

  /* ==================== SPOTLIGHT TOUR ==================== */
  function getActiveTourSteps(s) {
    return TOUR_STEPS[s.tourStage] || TOUR_STEPS.forge;
  }

  function positionTourOverlay(rootEl, s) {
    if (!rootEl || !s || !s.tourActive) return;
    const steps = getActiveTourSteps(s);
    const step = steps[s.tourStep];
    if (!step) return;
    const target = rootEl.querySelector(step.selector);
    const hole = rootEl.querySelector('#rf-tour-hole');
    const card = rootEl.querySelector('#rf-tour-card');
    if (!target || !hole || !card) return;

    const r = target.getBoundingClientRect();
    const pad = 8;
    const top = Math.max(6, Math.min(window.innerHeight - 60, r.top - pad));
    const left = Math.max(6, r.left - pad);
    const width = Math.min(window.innerWidth - 12, r.width + pad * 2);
    const height = Math.min(window.innerHeight - top - 6, r.height + pad * 2);

    hole.style.top = `${top}px`;
    hole.style.left = `${left}px`;
    hole.style.width = `${width}px`;
    hole.style.height = `${height}px`;

    const cw = Math.min(340, window.innerWidth - 24);
    card.style.width = `${cw}px`;
    const ch = card.offsetHeight || 176;

    let cardTop = top + height + 14;
    if (step.preferSide === 'top' || cardTop + ch > window.innerHeight - 12) {
      cardTop = top - ch - 14;
    }
    cardTop = Math.max(12, Math.min(window.innerHeight - ch - 12, cardTop));
    const cardLeft = Math.max(12, Math.min(window.innerWidth - cw - 12, left + width / 2 - cw / 2));

    card.style.top = `${cardTop}px`;
    card.style.left = `${cardLeft}px`;
  }

  function renderTourOverlay(s) {
    if (!s.tourActive) return '';
    const steps = getActiveTourSteps(s);
    const step = steps[s.tourStep];
    if (!step) return '';
    const isLast = s.tourStep + 1 >= steps.length;

    return `
      <div class="sf-tour-backdrop" role="dialog" aria-modal="true" aria-label="วิธีเล่นหน่วยที่ 3">
        <div id="rf-tour-hole" class="sf-tour-hole"></div>
        <div id="rf-tour-card" class="sf-tour-card">
          <div class="sf-tour-head">
            <span class="sf-tour-step-pill">ขั้นตอน ${s.tourStep + 1}/${steps.length}</span>
            <button type="button" class="sf-tour-skip" data-action="rf-tour-close">ข้าม</button>
          </div>
          <h3 class="sf-tour-title">${step.title}</h3>
          <p class="sf-tour-desc">${step.desc}</p>
          <div class="sf-tour-actions">
            ${
              s.tourStep > 0
                ? `<button type="button" class="sf-tour-btn is-ghost" data-action="rf-tour-prev">ย้อนกลับ</button>`
                : `<span></span>`
            }
            <button type="button" class="tactile-btn btn-gold sf-tour-btn" data-action="rf-tour-next">
              <span>${isLast ? 'เริ่มเลย!' : 'ถัดไป'}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /* ==================== RENDER STAGE 1: FORGE ==================== */
  function renderForgeStage(s) {
    const D = getData();
    const order = s.forgeQueue[s.forgeIndex];
    const curRock = D.rocks[s.currentRock];
    const targetRock = D.rocks[order.targetRock];

    const leversHtml = D.processes
      .map(
        (p) => `
          <button
            type="button"
            id="rf-proc-${p.id}"
            class="rf-lever-btn theme-${p.theme}"
            data-action="rf-apply-proc"
            data-proc="${p.id}"
            ${s.orderSolved ? 'disabled' : ''}
            title="${UI.escapeAttr(p.desc)}"
          >
            <span class="rf-lever-key" aria-hidden="true">${p.keyHint}</span>
            <span class="rf-lever-orb theme-${p.theme}">${Art.icon(p.icon, 'svg-icon-md')}</span>
            <strong class="rf-lever-name">${p.name}</strong>
            <span class="rf-lever-sub">${p.shortHint}</span>
          </button>
        `
      )
      .join('');

    const feedbackHtml = s.forgeFeedback
      ? `
        <div class="rf-feedback-box is-${s.forgeFeedback.type}" role="status" aria-live="polite">
          <span class="rf-fb-badge">
            ${s.forgeFeedback.type === 'wrong' || s.forgeFeedback.type === 'warn' ? Art.icon('shield_alert', 'svg-icon-sm') : Art.icon('check_circle', 'svg-icon-sm')}
          </span>
          <div class="rf-fb-copy">
            <strong>${s.forgeFeedback.headline}</strong>
            <span>${s.forgeFeedback.detail}</span>
          </div>
          ${
            s.orderSolved
              ? `<button type="button" id="rf-next-order-btn" class="tactile-btn btn-green rf-next-btn" data-action="rf-next-order"><span>${s.forgeIndex + 1 >= s.forgeQueue.length ? 'สรุปช่วงที่ 1' : 'ออเดอร์ถัดไป'}</span></button>`
              : ''
          }
        </div>
      `
      : `
        <div class="rf-feedback-box is-idle">
          <span class="rf-fb-badge">${Art.icon('flame_magma', 'svg-icon-sm')}</span>
          <div class="rf-fb-copy">
            <strong>กดคันโยกด้านล่างเพื่อเปลี่ยน "${curRock.name}" ให้เป็น "${targetRock.name}"</strong>
            <span>ออเดอร์นี้ใช้กระบวนการ ${order.steps} ขั้นตอน ${s.showClue ? `• คำใบ้: ${order.clue}` : ''}</span>
          </div>
        </div>
      `;

    const stageHtml = `
      <div class="rf-stage-stack">
        <!-- ป้ายออเดอร์ขนาดใหญ่ อ่านง่าย -->
        <div class="rf-order-card">
          <div class="rf-order-top">
            <span class="rf-order-pill">ออเดอร์ ${s.forgeIndex + 1}/${s.forgeQueue.length} • ${order.steps} ขั้น</span>
            <span class="rf-use-badge">ใช้งาน: ${order.clientUse}</span>
            <button type="button" class="rf-clue-btn ${s.showClue ? 'is-open' : ''}" data-action="rf-toggle-clue">
              ${helpIconSvg()}
              <span>${s.showClue ? 'ซ่อนคำใบ้' : 'ดูคำใบ้'}</span>
            </button>
          </div>

          <div class="rf-target-row">
            <div class="rf-target-chip tone-${targetRock.tone}">
              <span class="rf-target-thumb">${D.renderRockSvg(targetRock.id, 'rf-mini-rock-svg')}</span>
              <div class="rf-target-info">
                <span class="rf-target-kicker">ต้องการผลิต</span>
                <strong class="rf-target-name">${targetRock.name}</strong>
                <span class="rf-target-type">${targetRock.typeLabel}</span>
              </div>
            </div>

            ${s.showClue ? `<div class="rf-clue-callout">${order.clue}</div>` : ''}
          </div>
        </div>

        <!-- เวทีเตาหลอม 2.5D + วงจรวัฏจักรหิน -->
        <div class="rf-forge-grid">
          <div class="rf-chamber-card ${s.forgeFx ? `fx-${s.forgeFx}` : ''} ${s.orderSolved ? 'is-solved' : ''}">
            <div class="rf-chamber-head">
              <span class="rf-chamber-status">อยู่ในเตาตอนนี้: <strong>${curRock.name}</strong> (${curRock.typeLabel})</span>
              <button
                type="button"
                id="rf-reset-rock-btn"
                class="rf-reset-btn"
                data-action="rf-reset-rock"
                ${s.currentRock === order.startRock || s.orderSolved ? 'disabled' : ''}
                title="รีเซ็ตวัตถุดิบกลับไปเริ่มต้นใหม่"
              >
                ${Art.icon('refresh', 'svg-icon-xs')}
                <span>เริ่มก้อนนี้ใหม่</span>
              </button>
            </div>

            <div class="rf-chamber-dome">
              <div class="rf-chamber-glow" aria-hidden="true"></div>
              <div class="rf-rock-pedestal">
                ${D.renderRockSvg(curRock.id, 'rf-rock-svg')}
              </div>
              <div class="rf-pedestal-base" aria-hidden="true"></div>
            </div>
          </div>

          ${renderRockCycleDiagram(curRock.cycleNode, targetRock.cycleNode)}
        </div>

        ${feedbackHtml}
      </div>
      ${renderTourOverlay(s)}
    `;

    const trayHtml = `
      <div class="rf-levers-dock" role="group" aria-label="คันโยกกระบวนการวัฏจักรหินทั้ง 5">
        ${leversHtml}
      </div>
    `;

    return {
      shellType: 'interactive',
      unitNumber: 3,
      title: 'เตาหลอมวัฏจักรหิน',
      theme: 'violet',
      headerMetaHtml: `
        <button type="button" id="rf-help-btn" class="nc-topbar-toggle nc-help-btn" data-action="rf-open-tour" title="เปิดวิธีเล่น">
          ${helpIconSvg()}
          <span>วิธีเล่น</span>
        </button>
        <span class="nc-hud-chip">${Art.icon('flame_magma', 'svg-icon-xs')} <span>ช่วง 1/2</span></span>
        <span class="nc-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score}</span></span>
      `,
      stageHtml,
      trayHtml,
      speakPayload: order.speech
    };
  }

  /* ==================== RENDER STAGE 1 -> 2 BRIDGE (+ MINERAL BONUS) ==================== */
  function renderForgeReviewStage(s) {
    const D = getData();
    const cardsHtml = s.forgedHistory
      .map((entry) => {
        const rock = D.rocks[entry.rockId];
        return `
          <div class="rf-review-rock-tile">
            ${D.renderRockSvg(rock.id, 'rf-review-rock-svg')}
            <strong>${rock.name}</strong>
            <span class="rf-review-type">${rock.typeLabel}</span>
            <span class="rf-review-use">${entry.clientUse}</span>
          </div>
        `;
      })
      .join('');

    const m = s.mineralBonus;
    const mineralChoicesHtml = m
      ? m.shuffledChoices
          .map((txt, idx) => {
            const isPicked = s.mineralPicked === txt;
            const isRight = txt === m.correctUse;
            let cls = 'rf-mineral-choice';
            if (s.mineralAnswered) {
              if (isRight) cls += ' is-correct';
              else if (isPicked) cls += ' is-wrong';
            }
            return `
              <button
                type="button"
                id="rf-mineral-opt-${idx}"
                class="${cls}"
                data-action="rf-pick-mineral"
                data-choice-idx="${idx}"
                ${s.mineralAnswered ? 'disabled' : ''}
              >
                <span>${txt}</span>
              </button>
            `;
          })
          .join('')
      : '';

    const mineralBonusHtml = m
      ? `
        <div class="rf-mineral-box">
          <div class="rf-mineral-top">
            <span class="rf-use-badge">โบนัสพิเศษ ป.6: ประโยชน์ของแร่ (+20 คะแนน)</span>
          </div>
          <div class="rf-mineral-body">
            <div class="rf-mineral-art">
              ${m.svg}
              <strong>${m.name}</strong>
              <span>${m.colorNote}</span>
            </div>
            <div class="rf-mineral-quiz">
              <p class="rf-mineral-q">แร่ชนิดนี้มีประโยชน์ในชีวิตประจำวันด้านใด?</p>
              <div class="rf-mineral-options">${mineralChoicesHtml}</div>
              ${
                s.mineralAnswered
                  ? `<div class="rf-mineral-res ${s.mineralCorrect ? 'is-ok' : 'is-warn'}">${
                      s.mineralCorrect
                        ? `เก่งมาก! รับโบนัส +20 คะแนน — ${m.name} ใช้${m.correctUse}`
                        : `คำตอบที่ถูกต้องคือ "${m.correctUse}" จำไว้ใช้ในห้องเรียนนะ!`
                    }</div>`
                  : ''
              }
            </div>
          </div>
        </div>
      `
      : '';

    return {
      shellType: 'interactive',
      unitNumber: 3,
      title: 'เตาหลอมวัฏจักรหิน',
      theme: 'violet',
      headerMetaHtml: `
        <span class="nc-hud-chip">${Art.icon('check_circle', 'svg-icon-xs')} <span>ผ่านช่วง 1!</span></span>
        <span class="nc-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score}</span></span>
      `,
      stageHtml: `
        <div class="rf-bridge-card">
          <span class="rf-order-pill">หลอมหินครบทั้ง ${s.forgedHistory.length} ออเดอร์แล้ว!</span>
          <h2 class="rf-bridge-title">สรุปหินที่หลอมได้ & โบนัสประโยชน์ของแร่</h2>
          <div class="rf-review-grid">${cardsHtml}</div>
          ${mineralBonusHtml}
          <button type="button" id="rf-start-dig-btn" class="tactile-btn btn-green rf-big-cta" data-action="rf-start-dig">
            ${Art.icon('hammer', 'svg-icon-sm')}
            <span>ลุยช่วงที่ 2: ขุดสำรวจฟอสซิล!</span>
          </button>
        </div>
      `
    };
  }

  /* ==================== RENDER STAGE 2: FOSSIL EXCAVATION ==================== */
  function renderDigStage(s) {
    const D = getData();
    const fossil = s.fossilQueue[s.digIndex];
    const pct = Math.min(100, Math.round(s.digProgress * 100));
    const isRevealed = s.digState !== 'digging';

    const envChoicesHtml = fossil.envChoices
      .map((eid) => {
        const env = D.environments[eid];
        const isCorrectPicked = s.digState === 'matched' && eid === fossil.envId;
        return `
          <button
            type="button"
            id="rf-env-${eid}"
            class="rf-env-card tone-${env.tone} ${isCorrectPicked ? 'is-correct' : ''}"
            data-action="rf-pick-env"
            data-env="${eid}"
            ${s.digState !== 'match' ? 'disabled' : ''}
          >
            ${env.svg}
            <strong class="rf-env-name">${env.name}</strong>
            <span class="rf-env-sub">${env.sub}</span>
          </button>
        `;
      })
      .join('');

    const rightPanelHtml = !isRevealed
      ? `
        <div class="rf-dig-status-panel">
          <div class="rf-progress-card">
            <div class="rf-progress-head">
              <span>ความคืบหน้าการขุดเผยฟอสซิล</span>
              <strong id="rf-dig-pct">${pct}%</strong>
            </div>
            <div class="rf-progress-track">
              <div id="rf-dig-fill" class="rf-progress-fill" style="width:${pct}%"></div>
            </div>
            <p class="rf-dig-tip">
              ขั้นที่ 1 ใช้ <strong>ค้อน</strong> กะเทาะหินสีเข้ม → ขั้นที่ 2 ใช้ <strong>แปรง</strong> ปัดฝุ่นสีอ่อน!
            </p>
          </div>

          <div class="rf-strata-guide">
            <div class="rf-strata-row">
              <span class="rf-swatch is-rock"></span>
              <span>ชั้นหินตะกอนแข็ง → ใช้ <strong>ค้อน</strong> กะเทาะ</span>
            </div>
            <div class="rf-strata-row">
              <span class="rf-swatch is-dust"></span>
              <span>ชั้นฝุ่นดินอ่อน → ใช้ <strong>แปรง</strong> ปัดเบาๆ</span>
            </div>
          </div>
        </div>
      `
      : `
        <div class="rf-match-panel">
          <div class="rf-found-header">
            <span class="rf-order-pill">${fossil.fossilType}</span>
            <h3 class="rf-found-title">${fossil.name}</h3>
            <span class="rf-found-rock">พบใน: ${fossil.foundInRock}</span>
          </div>
          <p class="rf-match-prompt">ฟอสซิลนี้บอกได้ว่าพื้นที่นี้ในอดีตเคยเป็นสภาพแวดล้อมแบบไหน?</p>
          <div class="rf-env-grid">${envChoicesHtml}</div>
        </div>
      `;

    const feedbackHtml = s.digFeedback
      ? `
        <div class="rf-feedback-box is-${s.digFeedback.type}" role="status" aria-live="polite">
          <span class="rf-fb-badge">
            ${s.digFeedback.type === 'wrong' ? Art.icon('shield_alert', 'svg-icon-sm') : Art.icon('fossil_shell', 'svg-icon-sm')}
          </span>
          <div class="rf-fb-copy">
            <strong>${s.digFeedback.headline}</strong>
            <span>${s.digFeedback.detail}</span>
          </div>
          ${
            s.digState === 'matched'
              ? `<button type="button" id="rf-next-dig-btn" class="tactile-btn btn-green rf-next-btn" data-action="rf-next-dig"><span>${s.digIndex + 1 >= s.fossilQueue.length ? 'ดูสรุปผล!' : 'ขุดแหล่งถัดไป'}</span></button>`
              : ''
          }
        </div>
      `
      : `
        <div class="rf-feedback-box is-idle">
          <span class="rf-fb-badge">${Art.icon(s.digTool === 'hammer' ? 'hammer' : 'brush', 'svg-icon-sm')}</span>
          <div class="rf-fb-copy">
            <strong>แหล่งขุดที่ ${s.digIndex + 1}/${s.fossilQueue.length}: ลากเมาส์หรือนิ้วขูดบนชั้นหินตะกอนได้เลย!</strong>
            <span id="rf-dig-live-hint">เครื่องมือตอนนี้: ${s.digTool === 'hammer' ? 'ค้อนกะเทาะหินแข็ง' : 'แปรงปัดฝุ่นอ่อน'}</span>
          </div>
        </div>
      `;

    const trayHtml = `
      <div class="rf-dig-tools-dock" role="group" aria-label="เลือกเครื่องมือขุดฟอสซิล">
        <button
          type="button"
          id="rf-tool-hammer"
          class="rf-dig-tool-btn theme-amber ${s.digTool === 'hammer' ? 'is-selected' : ''}"
          data-action="rf-select-tool"
          data-tool="hammer"
          aria-pressed="${s.digTool === 'hammer' ? 'true' : 'false'}"
          ${isRevealed ? 'disabled' : ''}
        >
          <span class="rf-lever-key" aria-hidden="true">1</span>
          <span class="rf-lever-orb theme-amber">${Art.icon('hammer', 'svg-icon-md')}</span>
          <div class="rf-dig-tool-txt">
            <strong>ค้อนกะเทาะหิน</strong>
            <span>แตกชั้นหินแข็งด้านบน</span>
          </div>
        </button>

        <button
          type="button"
          id="rf-tool-brush"
          class="rf-dig-tool-btn theme-sky ${s.digTool === 'brush' ? 'is-selected' : ''}"
          data-action="rf-select-tool"
          data-tool="brush"
          aria-pressed="${s.digTool === 'brush' ? 'true' : 'false'}"
          ${isRevealed ? 'disabled' : ''}
        >
          <span class="rf-lever-key" aria-hidden="true">2</span>
          <span class="rf-lever-orb theme-sky">${Art.icon('brush', 'svg-icon-md')}</span>
          <div class="rf-dig-tool-txt">
            <strong>แปรงปัดฝุ่น</strong>
            <span>ปัดฝุ่นเบาๆ เผยฟอสซิล</span>
          </div>
        </button>
      </div>
    `;

    return {
      shellType: 'interactive',
      unitNumber: 3,
      title: 'ล่าฟอสซิลโบราณ',
      theme: 'violet',
      headerMetaHtml: `
        <button type="button" id="rf-help-btn" class="nc-topbar-toggle nc-help-btn" data-action="rf-open-tour" title="เปิดวิธีเล่น">
          ${helpIconSvg()}
          <span>วิธีเล่น</span>
        </button>
        <span class="nc-hud-chip">${Art.icon('fossil_shell', 'svg-icon-xs')} <span>แหล่งที่ ${s.digIndex + 1}/${s.fossilQueue.length}</span></span>
        <span class="nc-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score}</span></span>
      `,
      stageHtml: `
        <div class="rf-stage-stack">
          <div class="rf-dig-layout">
            <div class="rf-dig-board-wrap ${isRevealed ? 'is-revealed' : ''} tool-${s.digTool}">
              <div class="rf-fossil-bed" aria-hidden="true">
                ${fossil.svg}
              </div>
              <canvas id="rf-dig-canvas" class="rf-dig-canvas" width="480" height="360"></canvas>
              ${isRevealed ? `<span class="rf-revealed-ribbon">${Art.icon('check_circle', 'svg-icon-xs')} เผยฟอสซิลสมบูรณ์!</span>` : ''}
            </div>

            ${rightPanelHtml}
          </div>

          ${feedbackHtml}
        </div>
        ${renderTourOverlay(s)}
      `,
      trayHtml,
      speakPayload: isRevealed
        ? fossil.speech
        : `แหล่งขุดที่ ${s.digIndex + 1} ใช้ค้อนกะเทาะชั้นหินตะกอนแข็งด้านบน แล้วเปลี่ยนเป็นแปรงปัดฝุ่นเผยฟอสซิลเลย!`
    };
  }

  /* ==================== CANVAS EXCAVATION RENDERER & INPUT ==================== */
  function mountDigCanvas(rootEl, ctx) {
    const s = ctx.session;
    const canvas = rootEl.querySelector('#rf-dig-canvas');
    if (!canvas || s.digState !== 'digging') return () => {};
    const c2d = canvas.getContext('2d');
    if (!c2d) return () => {};

    const W = canvas.width;
    const H = canvas.height;
    const cellW = W / GRID_COLS;
    const cellH = H / GRID_ROWS;
    const particles = [];
    let pointerDown = false;
    let lastSoundTs = 0;
    let rafId = null;

    function spawnParticles(px, py, isRock) {
      const count = isRock ? 6 : 5;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: px + (Math.random() - 0.5) * 18,
          y: py + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * (isRock ? 5 : 2.6),
          vy: (Math.random() - 0.7) * (isRock ? 5 : 2.4),
          size: isRock ? 4 + Math.random() * 5 : 5 + Math.random() * 6,
          life: 1,
          color: isRock
            ? Math.random() > 0.5
              ? '#78716C'
              : '#A8A29E'
            : Math.random() > 0.5
            ? '#E7D5B8'
            : '#D6B88D'
        });
      }
    }

    function drawBoard() {
      c2d.clearRect(0, 0, W, H);
      const cells = s.digGrid;

      // วาดชั้นฝุ่นดินอ่อน (state >= 1) และชั้นหินตะกอนแข็ง (state === 2)
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const st = cells[r * GRID_COLS + c];
          if (st === 0) continue;
          const x = c * cellW;
          const y = r * cellH;

          if (st === 1) {
            // ชั้นฝุ่นทราย/ดินอ่อน (โทนครีมน้ำตาลอ่อน)
            const shade = (r + c) % 2 === 0 ? '#E8D5B7' : '#DFC6A0';
            c2d.fillStyle = shade;
            c2d.fillRect(x - 0.5, y - 0.5, cellW + 1, cellH + 1);
            c2d.fillStyle = 'rgba(146, 64, 14, 0.14)';
            c2d.beginPath();
            c2d.arc(x + cellW * 0.5, y + cellH * 0.5, 2.2, 0, Math.PI * 2);
            c2d.fill();
          } else if (st === 2) {
            // ชั้นหินตะกอนแข็งเรียงเป็นชั้นๆ
            const strataColors = ['#8B7E74', '#7C6F64', '#9A8B7E', '#6D6259'];
            c2d.fillStyle = strataColors[r % strataColors.length];
            c2d.fillRect(x - 0.5, y - 0.5, cellW + 1, cellH + 1);
            // เส้นรอยชั้นหินตะกอน
            c2d.fillStyle = 'rgba(255, 248, 238, 0.14)';
            c2d.fillRect(x, y, cellW, 2.5);
            c2d.fillStyle = 'rgba(30, 27, 24, 0.16)';
            c2d.fillRect(x, y + cellH - 2, cellW, 2);
          }
        }
      }

      // อนุภาคเศษหิน / ฝุ่นที่กระเด็น
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18;
        p.life -= 0.045;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        c2d.globalAlpha = p.life;
        c2d.fillStyle = p.color;
        c2d.beginPath();
        c2d.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        c2d.fill();
        c2d.globalAlpha = 1;
      }
    }

    function applyDigAt(px, py) {
      if (s.digState !== 'digging') return;
      const col = Math.floor(px / cellW);
      const row = Math.floor(py / cellH);
      const cells = s.digGrid;
      const radius = s.digTool === 'hammer' ? 2.4 : 2.7;

      let changed = 0;
      let hitExposedCoreWithHammer = false;
      let brushedHardRockOnly = true;

      for (let r = Math.max(0, row - 3); r <= Math.min(GRID_ROWS - 1, row + 3); r++) {
        for (let c = Math.max(0, col - 3); c <= Math.min(GRID_COLS - 1, col + 3); c++) {
          const dist = Math.hypot(c - col, r - row);
          if (dist > radius) continue;
          const idx = r * GRID_COLS + c;
          const st = cells[idx];

          if (s.digTool === 'hammer') {
            if (st === 2) {
              cells[idx] = 1;
              changed += 1;
            } else if (isInFossilCore(c, r) && dist <= 1.2) {
              hitExposedCoreWithHammer = true;
            }
          } else {
            if (st === 1) {
              cells[idx] = 0;
              changed += 1;
              brushedHardRockOnly = false;
            } else if (st === 0) {
              brushedHardRockOnly = false;
            }
          }
        }
      }

      const now = performance.now();
      const liveHint = rootEl.querySelector('#rf-dig-live-hint');

      if (changed > 0) {
        spawnParticles(px, py, s.digTool === 'hammer');
        if (now - lastSoundTs > 130) {
          lastSoundTs = now;
          if (s.digTool === 'hammer' && window.ScienceAudio.playHammerHit) {
            window.ScienceAudio.playHammerHit();
          } else if (s.digTool === 'brush' && window.ScienceAudio.playBrushSweep) {
            window.ScienceAudio.playBrushSweep();
          }
        }
      } else if (s.digTool === 'hammer' && hitExposedCoreWithHammer && now - lastSoundTs > 600) {
        lastSoundTs = now;
        s.hammerWarnings += 1;
        if (liveHint) {
          liveHint.textContent = 'เบาๆ นะ! ตรงนี้ถึงชั้นฝุ่นใกล้ฟอสซิลแล้ว เปลี่ยนเป็น "แปรงปัดฝุ่น" เลย!';
        }
      } else if (s.digTool === 'brush' && brushedHardRockOnly && now - lastSoundTs > 600) {
        lastSoundTs = now;
        if (liveHint) {
          liveHint.textContent = 'ชั้นหินตรงนี้ยังแข็งอยู่ ใช้ "ค้อนกะเทาะหิน" แตกหินชั้นบนก่อนนะ!';
        }
      }

      s.digProgress = computeRevealProgress(cells);
      s.digCleanRatio = computeCleanRevealRatio(cells);

      const pct = Math.min(100, Math.round(s.digProgress * 100));
      const pctEl = rootEl.querySelector('#rf-dig-pct');
      const fillEl = rootEl.querySelector('#rf-dig-fill');
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (fillEl) fillEl.style.width = `${pct}%`;

      if (s.digCleanRatio >= REVEAL_THRESHOLD) {
        completeDigReveal(ctx);
      }
    }

    function getCanvasPoint(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / (rect.width || 1)) * W,
        y: ((e.clientY - rect.top) / (rect.height || 1)) * H
      };
    }

    function onPointerDown(e) {
      if (s.tourActive || s.digState !== 'digging') return;
      pointerDown = true;
      if (canvas.setPointerCapture) {
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
      const pt = getCanvasPoint(e);
      applyDigAt(pt.x, pt.y);
    }

    function onPointerMove(e) {
      if (!pointerDown || s.tourActive || s.digState !== 'digging') return;
      const pt = getCanvasPoint(e);
      applyDigAt(pt.x, pt.y);
    }

    function onPointerUp() {
      pointerDown = false;
    }

    function loop() {
      if (!ctx.isStillPlaying('rock-fossil-lab') || s.phase !== 'dig' || s.digState !== 'digging') {
        return;
      }
      drawBoard();
      rafId = requestAnimationFrame(loop);
    }

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    drawBoard();
    rafId = requestAnimationFrame(loop);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }

  /* ==================== REGISTER UNIT 3 GAME MODULE ==================== */
  window.ScienceGames.register({
    id: 'rock-fossil-lab',
    title: 'ล่าฟอสซิล & เตาหลอมวัฏจักรหิน',
    shortName: 'ล่าฟอสซิล',
    unitNumber: 3,
    accentTheme: 'violet',
    uiIcon: 'hammer',
    standalonePage: 'games/unit3-rock-fossil.html',

    createSession() {
      const D = getData();
      const forgeQueue = buildForgeQueue();
      const fossilQueue = buildFossilQueue();
      const rawMineral = D.mineralBonuses && D.mineralBonuses.length ? UI.shuffle(D.mineralBonuses)[0] : null;
      const mineralBonus = rawMineral
        ? { ...rawMineral, shuffledChoices: UI.shuffle(rawMineral.choices) }
        : null;
      const s = {
        phase: 'forge', // 'forge' | 'forge-review' | 'dig'
        forgeQueue,
        forgeIndex: 0,
        currentRock: forgeQueue[0].startRock,
        orderAttempts: 0,
        orderSolved: false,
        showClue: false,
        forgeFx: null,
        forgeFeedback: null,
        forgeSolvedCount: 0,
        forgePerfectOrders: 0,
        forgeTotalClicks: 0,
        forgeWrongClicks: 0,
        forgedHistory: [],
        forgeScore: 0,

        mineralBonus,
        mineralAnswered: false,
        mineralCorrect: false,
        mineralPicked: null,
        mineralScore: 0,

        fossilQueue,
        digIndex: 0,
        digTool: 'hammer',
        digState: 'digging',
        digGrid: createDigGrid(),
        digProgress: 0,
        digCleanRatio: 0,
        hammerWarnings: 0,
        envWrongTries: 0,
        envTotalTries: 0,
        envFirstTryCorrect: 0,
        fossilsCompleted: 0,
        digFeedback: null,
        digScore: 0,

        score: 0,
        tourStage: 'forge',
        tourStep: 0,
        tourActive: !hasSeenTour('forge'),
        _teardown: null
      };
      return s;
    },

    render(ctx) {
      const s = ctx.session;
      if (s.phase === 'forge') return renderForgeStage(s);
      if (s.phase === 'forge-review') return renderForgeReviewStage(s);
      return renderDigStage(s);
    },

    onMount(root, ctx) {
      const s = ctx.session;
      if (!s) return;
      teardownActive(s);

      if (s.tourActive) {
        // วาดชั้นหินตะกอนคลุมฟอสซิลไว้ก่อนระหว่างเปิดทัวร์ช่วงที่ 2 เพื่อไม่ให้สปอยล์ฟอสซิล
        if (s.phase === 'dig' && s.digState === 'digging') {
          const stopPreviewPaint = mountDigCanvas(root, ctx);
          stopPreviewPaint();
        }
        const steps = getActiveTourSteps(s);
        const activeStep = steps[s.tourStep];
        const targetEl = activeStep ? root.querySelector(activeStep.selector) : null;
        if (targetEl && typeof targetEl.scrollIntoView === 'function') {
          targetEl.scrollIntoView({ behavior: 'auto', block: 'center' });
        }
        positionTourOverlay(root, s);
        const onReposition = () => positionTourOverlay(root, s);
        const onTourKey = (e) => {
          const steps = getActiveTourSteps(s);
          if (e.key === 'Escape') {
            markTourSeen(s.tourStage);
            s.tourActive = false;
            ctx.render();
          } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
            e.preventDefault();
            if (s.tourStep + 1 < steps.length) s.tourStep += 1;
            else {
              markTourSeen(s.tourStage);
              s.tourActive = false;
            }
            ctx.render();
          }
        };
        window.addEventListener('resize', onReposition);
        window.addEventListener('scroll', onReposition, true);
        window.addEventListener('keydown', onTourKey);
        s._teardown = () => {
          window.removeEventListener('resize', onReposition);
          window.removeEventListener('scroll', onReposition, true);
          window.removeEventListener('keydown', onTourKey);
        };
        ctx.registerCleanup(() => teardownActive(s));
        return;
      }

      if (s.phase === 'forge') {
        const onKeyDown = (e) => {
          if (!ctx.isStillPlaying('rock-fossil-lab') || s.phase !== 'forge') return;
          if (s.orderSolved && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            nextForgeOrder(ctx);
            return;
          }
          const map = { 1: 'melt', 2: 'cool_slow', 3: 'cool_fast', 4: 'sediment', 5: 'metamorph' };
          if (map[e.key]) {
            e.preventDefault();
            applyForgeProcess(map[e.key], ctx);
          }
        };
        window.addEventListener('keydown', onKeyDown);
        s._teardown = () => window.removeEventListener('keydown', onKeyDown);
        ctx.registerCleanup(() => teardownActive(s));
        return;
      }

      if (s.phase === 'dig') {
        const stopCanvas = mountDigCanvas(root, ctx);
        const onKeyDown = (e) => {
          if (!ctx.isStillPlaying('rock-fossil-lab') || s.phase !== 'dig') return;
          if (s.digState === 'digging') {
            if (e.key === '1') {
              window.ScienceAudio.playClick();
              s.digTool = 'hammer';
              ctx.render();
            } else if (e.key === '2') {
              window.ScienceAudio.playClick();
              s.digTool = 'brush';
              ctx.render();
            }
          } else if (s.digState === 'matched' && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            nextDigSite(ctx);
          }
        };
        window.addEventListener('keydown', onKeyDown);
        s._teardown = () => {
          stopCanvas();
          window.removeEventListener('keydown', onKeyDown);
        };
        ctx.registerCleanup(() => teardownActive(s));
      }
    },

    handleAction(action, btn, ctx) {
      const s = ctx.session;
      if (!s) return false;

      if (action === 'rf-open-tour') {
        window.ScienceAudio.playClick();
        s.tourStage = s.phase === 'dig' ? 'dig' : 'forge';
        s.tourStep = 0;
        s.tourActive = true;
        ctx.render();
        return true;
      }

      if (action === 'rf-tour-next') {
        window.ScienceAudio.playClick();
        const steps = getActiveTourSteps(s);
        if (s.tourStep + 1 < steps.length) s.tourStep += 1;
        else {
          markTourSeen(s.tourStage);
          s.tourActive = false;
        }
        ctx.render();
        return true;
      }

      if (action === 'rf-tour-prev') {
        window.ScienceAudio.playClick();
        s.tourStep = Math.max(0, s.tourStep - 1);
        ctx.render();
        return true;
      }

      if (action === 'rf-tour-close') {
        window.ScienceAudio.playClick();
        markTourSeen(s.tourStage);
        s.tourActive = false;
        ctx.render();
        return true;
      }

      if (action === 'rf-toggle-clue') {
        window.ScienceAudio.playClick();
        s.showClue = !s.showClue;
        ctx.render();
        return true;
      }

      if (action === 'rf-reset-rock') {
        const order = s.forgeQueue[s.forgeIndex];
        if (order && !s.orderSolved) {
          window.ScienceAudio.playClick();
          s.currentRock = order.startRock;
          s.forgeFx = null;
          s.forgeFeedback = null;
          ctx.render();
        }
        return true;
      }

      if (action === 'rf-apply-proc') {
        applyForgeProcess(btn.getAttribute('data-proc'), ctx);
        return true;
      }

      if (action === 'rf-next-order') {
        nextForgeOrder(ctx);
        return true;
      }

      if (action === 'rf-pick-mineral') {
        if (!s.mineralBonus || s.mineralAnswered) return true;
        const idx = Number(btn.getAttribute('data-choice-idx'));
        const picked = s.mineralBonus.shuffledChoices[idx];
        if (!picked) return true;
        s.mineralAnswered = true;
        s.mineralPicked = picked;
        s.mineralCorrect = picked === s.mineralBonus.correctUse;
        if (s.mineralCorrect) {
          s.mineralScore = 20;
          s.score = s.forgeScore + s.mineralScore + s.digScore;
          window.ScienceAudio.playCorrect();
        } else {
          window.ScienceAudio.playWrong();
        }
        ctx.render();
        return true;
      }

      if (action === 'rf-start-dig') {
        startDigPhase(ctx);
        return true;
      }

      if (action === 'rf-select-tool') {
        const tool = btn.getAttribute('data-tool');
        if (tool === 'hammer' || tool === 'brush') {
          window.ScienceAudio.playClick();
          s.digTool = tool;
          ctx.render();
        }
        return true;
      }

      if (action === 'rf-pick-env') {
        pickEnvironment(btn.getAttribute('data-env'), ctx);
        return true;
      }

      if (action === 'rf-next-dig') {
        nextDigSite(ctx);
        return true;
      }

      return false;
    },

    getSummary(session) {
      const forgeAcc =
        session.forgeTotalClicks > 0
          ? Math.max(0, 1 - session.forgeWrongClicks / Math.max(4, session.forgeTotalClicks))
          : 1;
      const digAcc = session.fossilQueue.length
        ? session.envFirstTryCorrect / session.fossilQueue.length
        : 1;
      const accuracy = forgeAcc * 0.5 + digAcc * 0.5;

      let starsEarned = 1;
      if (accuracy >= 0.8) starsEarned = 3;
      else if (accuracy >= 0.55) starsEarned = 2;

      return {
        accuracy,
        starsEarned,
        summaryText: `หลอมหินสำเร็จ ${session.forgeSolvedCount}/${session.forgeQueue.length} ออเดอร์ • ขุดฟอสซิลและทายสภาพแวดล้อมครบ ${session.fossilsCompleted}/${session.fossilQueue.length} แหล่ง`
      };
    }
  });
})();
