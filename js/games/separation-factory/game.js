/* เกม ป.6 หน่วยที่ 2: โรงงานแยกสารสุดป่วน (separation-factory)
 * แนวเกม: 2.5D Clay Arcade Conveyor Belt (สไตล์ Overcooked) + State-Based Substance Layer Engine
 * - 3 เวฟความยาก (1 ขั้น -> 2 ขั้น -> 3 ขั้นต่อเนื่อง, รวม 9 ถาด)
 * - 5 สถานีเครื่องมือ (แม่เหล็ก / หยิบออก / ตะแกรงร่อน / กระดาษกรอง / สารส้ม-รินออก)
 * - รองรับทั้งลากวาง (Drag & Drop), แตะใช้ทันที (Quick Tap), คีย์ลัด 1-5, ปุ่มพัก (Space) และโหมดฝึกไม่จับเวลา
 */
(function () {
  const Art = window.ScienceArt;
  const UI = window.ScienceUI;
  const TOUR_KEY = 'sf_tour_seen_v1';
  const MAX_LIVES = 3;

  const TOUR_STEPS = [
    {
      selector: '.sf-factory-arena',
      preferSide: 'bottom',
      title: 'สังเกตสารผสมบนสายพาน 3D',
      desc: 'ดูชนิดของสารที่ปนอยู่ในถาดหรือบีกเกอร์ และแถบป้ายด้านบน เพื่อวางแผนว่าต้องแยกสารอะไรออกก่อน'
    },
    {
      selector: '.sf-tools-dock',
      preferSide: 'top',
      title: 'เลือกเครื่องมือแยกสาร 5 ชนิด',
      desc: 'ลากเครื่องมือไปปล่อยบนถาด แตะ 1 ที หรือกดคีย์ 1–5 เพื่อแยกสารทีละชั้นจนเหลือสารบริสุทธิ์!'
    },
    {
      selector: '.sf-controls-strip',
      preferSide: 'bottom',
      title: 'โหมดฝึกและปุ่มพักสายพาน',
      desc: 'ถ้ารีบไม่ทันหรือครูอยากอธิบายหน้าห้อง สามารถกด "พัก" หรือสลับเป็น "โหมดฝึก (ไม่จับเวลา)" ได้ตลอดเวลา'
    }
  ];

  function getData() {
    return window.SCIENCE_DATA && window.SCIENCE_DATA.separationFactory;
  }

  function hasSeenTour() {
    try {
      return typeof localStorage !== 'undefined' && localStorage.getItem(TOUR_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function markTourSeen() {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(TOUR_KEY, '1');
    } catch (_) {}
  }

  function helpIconSvg() {
    return `<svg viewBox="0 0 24 24" class="svg-icon-xs" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.16"/><path d="M9.4 9.2a2.7 2.7 0 0 1 5.1.9c0 1.8-2.5 2.2-2.5 3.6"/><circle cx="12" cy="17.2" r="0.9" fill="currentColor" stroke="none"/></svg>`;
  }

  function pauseIconSvg(isPaused) {
    if (isPaused) {
      return `<svg viewBox="0 0 24 24" class="svg-icon-xs" fill="currentColor" aria-hidden="true"><path d="M7 5.5v13l11-6.5-11-6.5z"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" class="svg-icon-xs" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.4"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.4"/></svg>`;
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

  /* สร้างรายการถาดทั้ง 9 ถาด (3 เวฟ × 3 ถาด) โดยกระจายเครื่องมือให้หลากหลาย */
  function buildSessionQueue() {
    const D = getData();
    const queue = [];

    // เวฟ 1: คัด 3 ถาดที่รวมทั้งของแห้งและของเหลว
    const w1Dry = UI.shuffle(D.mixturePool[1].filter((m) => m.container === 'tray'));
    const w1Wet = UI.shuffle(D.mixturePool[1].filter((m) => m.container === 'beaker'));
    const w1Picked = UI.shuffle([w1Dry[0], w1Wet[0], UI.shuffle([...w1Dry.slice(1), ...w1Wet.slice(1)])[0]]).filter(
      Boolean
    );
    w1Picked.slice(0, 3).forEach((m) => queue.push({ ...m, wave: 1 }));

    // เวฟ 2: คัด 3 ถาด 2 ขั้น
    UI.shuffle(D.mixturePool[2])
      .slice(0, 3)
      .forEach((m) => queue.push({ ...m, wave: 2 }));

    // เวฟ 3: คัด 3 ถาด 3 ขั้น
    UI.shuffle(D.mixturePool[3])
      .slice(0, 3)
      .forEach((m) => queue.push({ ...m, wave: 3 }));

    return queue;
  }

  function getWaveMeta(waveNum) {
    const D = getData();
    return D.waves.find((w) => w.wave === waveNum) || D.waves[0];
  }

  function getTrayTimeLimit(waveNum, practiceMode) {
    if (practiceMode) return 999;
    const w = getWaveMeta(waveNum);
    const isClassroom = document.body.classList.contains('classroom-mode');
    return isClassroom ? w.timeSlow : w.timeNormal;
  }

  /* เครื่องยนต์ประเมินการใช้เครื่องมือตามหลักวิทยาศาสตร์ ป.6 (State-Based Layer Engine) */
  function evaluateToolUse(toolId, mixture, remainingIds) {
    const D = getData();
    const S = D.substances;
    const items = remainingIds.map((id) => S[id]).filter(Boolean);

    const magnetic = items.find((x) => x.category === 'magnetic');
    const largeSolid = items.find((x) => x.category === 'large_solid');
    const mediumSolid = items.find((x) => x.category === 'medium_solid');
    const fineSolid = items.find((x) => x.category === 'fine_solid');
    const insolubleSolid = items.find((x) => x.category === 'insoluble_solid' || x.category === 'fine_solid');
    const suspendedMud = items.find((x) => x.category === 'suspended_mud');
    const hasLiquid = items.some((x) => x.category === 'liquid');

    if (toolId === 'magnet') {
      if (magnetic) {
        return {
          ok: true,
          removedId: magnetic.id,
          headline: `ดูด${magnetic.shortName}ออกสำเร็จ!`,
          detail: `แม่เหล็กดึงดูด${magnetic.name}ซึ่งเป็นสารแม่เหล็กออกจากสารผสมได้ทันที`
        };
      }
      return {
        ok: false,
        headline: 'ไม่มีสารแม่เหล็กในถาดนี้!',
        detail: 'แม่เหล็กดูดได้เฉพาะสารแม่เหล็ก เช่น ผงเหล็ก ตะปู หรือคลิปเหล็กเท่านั้น'
      };
    }

    if (toolId === 'hand_pick') {
      if (largeSolid) {
        return {
          ok: true,
          removedId: largeSolid.id,
          headline: `หยิบ${largeSolid.shortName}ออกแล้ว!`,
          detail: `${largeSolid.name}มีขนาดใหญ่และสี/รูปร่างชัดเจน จึงใช้มือหยิบออกได้ง่าย`
        };
      }
      if (magnetic) {
        return {
          ok: false,
          headline: 'มีสารแม่เหล็กปนอยู่!',
          detail: `ลองใช้ "แม่เหล็ก" ดึง${magnetic.name}ออกจะเร็วและสะอาดกว่าการหยิบนะ`
        };
      }
      if (hasLiquid) {
        return {
          ok: false,
          headline: 'อนุภาคเล็กเกินกว่าจะหยิบมือ!',
          detail: suspendedMud
            ? 'ตะกอนโคลนแขวนลอยละเอียดมาก ลองใช้ "สารส้ม/รินออก" ให้ตกตะกอนนะ'
            : 'ของแข็งปนอยู่ในของเหลว ลองใช้ "กระดาษกรอง" แยกออกจากน้ำดูสิ'
        };
      }
      return {
        ok: false,
        headline: 'เม็ดเล็กปนกันเยอะ หยิบไม่ไหว!',
        detail: 'ของแข็งมีขนาดต่างกันชัดเจนแต่เม็ดเล็กเกินหยิบ ลองใช้ "ตะแกรงร่อน" แทนนะ'
      };
    }

    if (toolId === 'sieve') {
      if (hasLiquid) {
        return {
          ok: false,
          headline: 'ตะแกรงร่อนไม่ใช้กับของเหลว!',
          detail: suspendedMud
            ? 'น้ำขุ่นต้องใช้ "สารส้ม/รินออก" เพื่อให้ตะกอนละเอียดจมลงก้นแก้ว'
            : 'ของแข็งปนในของเหลวต้องใช้ "กระดาษกรอง" (หรือแยกชิ้นใหญ่/เหล็กออกก่อน)'
        };
      }
      if (largeSolid) {
        return {
          ok: false,
          headline: `หยิบ${largeSolid.shortName}ชิ้นใหญ่ออกก่อน!`,
          detail: `แยก${largeSolid.name}ออกก่อนร่อน จะได้ไม่ค้างปนกับสารขนาดกลางบนตะแกรงนะ`
        };
      }
      if (mediumSolid && fineSolid) {
        return {
          ok: true,
          removedId: mediumSolid.id,
          headline: `ร่อนแยก${mediumSolid.shortName}สำเร็จ!`,
          detail: `${fineSolid.name}ลอดรูตะแกรงลงไป ส่วน${mediumSolid.name}ขนาดใหญ่กว่าจึงค้างบนตะแกรง`
        };
      }
      if (magnetic) {
        return {
          ok: false,
          headline: 'แยกสารแม่เหล็กด้วยแม่เหล็กดีกว่า!',
          detail: `ผง/ชิ้นส่วนเหล็กควรใช้ "แม่เหล็ก" ดึงดูดออกจะแยกได้สะอาดหมดจด`
        };
      }
      return {
        ok: false,
        headline: 'ยังร่อนแยกไม่ได้ในขั้นนี้',
        detail: 'ตะแกรงร่อนใช้แยกของแข็งขนาดกลางออกจากผงละเอียดเมื่อเป็นของแห้งเท่านั้น'
      };
    }

    if (toolId === 'filter_funnel') {
      if (!hasLiquid) {
        return {
          ok: false,
          headline: 'ถาดนี้ไม่มีของเหลวให้กรอง!',
          detail: 'กระดาษกรองใช้แยกของแข็งที่ไม่ละลายน้ำออกจากของเหลว ลองดูวิธีแยกของแข็งนะ'
        };
      }
      if (largeSolid) {
        return {
          ok: false,
          headline: `หยิบ${largeSolid.shortName}ออกก่อนกรอง!`,
          detail: `แยก${largeSolid.name}ชิ้นใหญ่ออกก่อน เพื่อไม่ให้กระดาษกรองอุดตันหรือฉีกขาด`
        };
      }
      if (magnetic) {
        return {
          ok: false,
          headline: `ดึง${magnetic.shortName}ออกก่อนกรอง!`,
          detail: `ใช้แม่เหล็กดูด${magnetic.name}ออกก่อน เพื่อไม่ให้ขูดกระดาษกรองขาดและแยกได้ครบทุกสาร`
        };
      }
      if (suspendedMud && !insolubleSolid) {
        return {
          ok: false,
          headline: 'ตะกอนโคลนละเอียดลอดกระดาษกรองได้!',
          detail: 'น้ำขุ่นมีฝุ่นดินแขวนลอยละเอียดมาก ต้องใช้ "สารส้ม/รินออก" เพื่อช่วยตกตะกอนก่อน'
        };
      }
      if (insolubleSolid) {
        return {
          ok: true,
          removedId: insolubleSolid.id,
          headline: `กรอง${insolubleSolid.shortName}ออกเรียบร้อย!`,
          detail: `${insolubleSolid.name}ไม่ละลายน้ำจึงค้างบนกระดาษกรอง ส่วนของเหลวไหลผ่านได้ใสสะอาด`
        };
      }
      return {
        ok: false,
        headline: 'ไม่มีของแข็งเหลือให้กรองแล้ว',
        detail: 'ลองตรวจสอบชนิดสารที่เหลืออยู่ในบีกเกอร์อีกครั้งนะ'
      };
    }

    if (toolId === 'beaker_alum') {
      if (!hasLiquid) {
        return {
          ok: false,
          headline: 'สารส้มใช้กับน้ำขุ่นเท่านั้น!',
          detail: 'ถาดนี้เป็นของแข็งแห้งทั้งหมด ไม่สามารถแกว่งสารส้มเพื่อตกตะกอนได้'
        };
      }
      if (largeSolid) {
        return {
          ok: false,
          headline: `หยิบ${largeSolid.shortName}ออกก่อนนะ!`,
          detail: `หยิบ${largeSolid.name}ที่ลอย/ปนอยู่ออกก่อน แล้วค่อยแกว่งสารส้มให้ตะกอนจมก้นแก้ว`
        };
      }
      if (magnetic) {
        return {
          ok: false,
          headline: `ใช้แม่เหล็กดึง${magnetic.shortName}ออกก่อน!`,
          detail: `ดึง${magnetic.name}ออกก่อนแกว่งสารส้ม จะได้รินน้ำใสสะอาดบริสุทธิ์`
        };
      }
      if (suspendedMud) {
        return {
          ok: true,
          removedId: suspendedMud.id,
          headline: 'ตกตะกอนและรินน้ำใสสำเร็จ!',
          detail: 'สารส้มช่วยจับอนุภาคโคลนแขวนลอยให้หนักและจมลงก้นบีกเกอร์ จึงรินน้ำใสออกได้'
        };
      }
      return {
        ok: false,
        headline: 'สารนี้ใช้ "กระดาษกรอง" แยกได้ทันที!',
        detail: 'ของแข็งในแก้วนี้เม็ดใหญ่กว่าอนุภาคโคลนขุ่น ใช้กระดาษกรองแยกได้เร็วและชัดเจนกว่า'
      };
    }

    return {
      ok: false,
      headline: 'เครื่องมือนี้ยังไม่เหมาะกับสารในถาด',
      detail: 'ลองสังเกตสมบัติของสารแต่ละชนิดแล้วเลือกเครื่องมือใหม่อีกครั้งนะ'
    };
  }

  function playToolSfx(toolId) {
    const Audio = window.ScienceAudio;
    if (!Audio) return;
    if (toolId === 'magnet' && Audio.playMagnet) Audio.playMagnet();
    else if (toolId === 'sieve' && Audio.playSieve) Audio.playSieve();
    else if (toolId === 'filter_funnel' && Audio.playFilter) Audio.playFilter();
    else if (toolId === 'beaker_alum' && Audio.playAlum) Audio.playAlum();
    else if (toolId === 'hand_pick' && Audio.playHandPick) Audio.playHandPick();
    else Audio.playCorrect();
  }

  /* โหลดถาดลำดับถัดไปเข้าสายพาน */
  function loadTray(session, idx, showWaveBanner) {
    const item = session.queue[idx];
    if (!item) return;
    const prevWave = session.currentWave;
    session.trayIndex = idx;
    session.currentWave = item.wave;
    session.remaining = [...item.components];
    session.extracted = [];
    session.timeLimit = getTrayTimeLimit(item.wave, session.practiceMode);
    session.timeLeft = session.timeLimit;
    session.lastWarnSec = -1;
    session.activeFx = null;
    session.shakeError = false;
    session.trayState = showWaveBanner && item.wave !== prevWave ? 'wave-banner' : 'running';
  }

  function advanceToNextTray(ctx) {
    const s = ctx.session;
    if (!s) return;
    teardownActive(s);

    if (s.lives <= 0 || s.trayIndex + 1 >= s.queue.length) {
      ctx.finishGame();
      return;
    }

    loadTray(s, s.trayIndex + 1, true);
    s.feedback = null;
    ctx.render();
  }

  /* ใช้เครื่องมือกับถาดปัจจุบันบนสายพาน */
  function applyTool(toolId, ctx) {
    const s = ctx.session;
    if (!s || s.trayState !== 'running' || s.paused || s.tourActive) return;
    const mixture = s.queue[s.trayIndex];
    if (!mixture) return;

    s.totalAttempts += 1;
    const res = evaluateToolUse(toolId, mixture, s.remaining);

    if (!res.ok) {
      s.wrongAttempts += 1;
      s.combo = 0;
      s.shakeError = true;
      s.feedback = {
        type: 'wrong',
        headline: res.headline,
        detail: res.detail
      };
      window.ScienceAudio.playWrong();
      teardownActive(s);
      ctx.render();

      const t = setTimeout(() => {
        if (!ctx.isStillPlaying('separation-factory')) return;
        s.shakeError = false;
        const carrier = document.querySelector('#sf-tray-carrier');
        if (carrier) carrier.classList.remove('is-shaking');
      }, 420);
      s._errTimer = t;
      return;
    }

    // แยกสารสำเร็จ 1 ขั้น!
    s.correctSteps += 1;
    s.combo += 1;
    s.maxCombo = Math.max(s.maxCombo, s.combo);
    s.remaining = s.remaining.filter((id) => id !== res.removedId);
    s.extracted.push({ id: res.removedId, toolId });

    const stepPts = 20 + Math.min(25, (s.combo - 1) * 5);
    s.score += stepPts;
    s.activeFx = toolId;
    s.shakeError = false;

    const isTrayDone = s.remaining.length <= 1;
    let speedBonus = 0;
    if (isTrayDone) {
      s.traysCleared += 1;
      if (!s.practiceMode && s.timeLimit > 0) {
        const ratio = s.timeLeft / s.timeLimit;
        speedBonus = ratio >= 0.5 ? 20 : ratio >= 0.25 ? 10 : 5;
        s.score += speedBonus;
      } else {
        speedBonus = 10;
        s.score += speedBonus;
      }
      s.trayState = 'cleared';
      if (window.ScienceAudio.playCombo && s.combo >= 3) {
        window.ScienceAudio.playCombo();
      } else {
        window.ScienceAudio.playCorrect();
      }
      const cleanSub = getData().substances[mixture.targetClean];
      s.feedback = {
        type: 'cleared',
        headline: `ส่งออก${cleanSub ? cleanSub.name : 'สารบริสุทธิ์'}สำเร็จ! +${stepPts + speedBonus}`,
        detail: res.detail
      };
    } else {
      s.trayState = 'step-fx';
      playToolSfx(toolId);
      s.feedback = {
        type: 'ok',
        headline: `${res.headline} (+${stepPts})`,
        detail: res.detail
      };
    }

    teardownActive(s);
    ctx.render();

    const waitMs = isTrayDone ? 1150 : 620;
    const stepSnapshot = s.trayIndex;
    const timer = setTimeout(() => {
      if (!ctx.isStillPlaying('separation-factory')) return;
      if (s.trayIndex !== stepSnapshot) return;
      s.activeFx = null;
      if (isTrayDone) {
        advanceToNextTray(ctx);
      } else {
        s.trayState = 'running';
        ctx.render();
      }
    }, waitMs);

    s._teardown = () => clearTimeout(timer);
    ctx.registerCleanup(() => teardownActive(s));
  }

  /* กรณีเวลาของถาดหมด ถาดตกปลายสายพาน */
  function handleTrayTimeout(ctx) {
    const s = ctx.session;
    if (!s || s.trayState !== 'running') return;

    teardownActive(s);
    s.lives = Math.max(0, s.lives - 1);
    s.combo = 0;
    s.traysMissed += 1;
    s.trayState = 'fallen';
    s.activeFx = null;
    s.feedback = {
      type: 'fallen',
      headline: s.lives > 0 ? 'ถาดตกสายพาน! เสีย 1 หัวใจ' : 'หัวใจหมดแล้ว! ปิดกะโรงงาน',
      detail: 'ลองดูป้ายสารที่ปนอยู่ด้านบนแล้วเลือกเครื่องมือให้ไวขึ้นอีกนิดนะ (หรือสลับเป็นโหมดฝึกได้)'
    };

    window.ScienceAudio.playWrong();
    ctx.render();

    const snap = s.trayIndex;
    const timer = setTimeout(() => {
      if (!ctx.isStillPlaying('separation-factory')) return;
      if (s.trayIndex !== snap) return;
      advanceToNextTray(ctx);
    }, 1350);

    s._teardown = () => clearTimeout(timer);
    ctx.registerCleanup(() => teardownActive(s));
  }

  /* อัปเดตตำแหน่งถาดและแถบเวลาบน DOM 60fps โดยไม่รีเรนเดอร์ทั้งหน้า */
  function syncConveyorDom(rootEl, s) {
    if (!rootEl || !s) return;
    const carrier = rootEl.querySelector('#sf-tray-carrier');
    const barFill = rootEl.querySelector('#sf-timer-fill');
    const timeText = rootEl.querySelector('#sf-timer-num');

    if (s.practiceMode) {
      if (carrier) carrier.style.left = '46%';
      if (barFill) {
        barFill.style.width = '100%';
        barFill.className = 'sf-timer-fill is-practice';
      }
      if (timeText) timeText.textContent = 'ไม่จำกัดเวลา';
      return;
    }

    const ratio = Math.max(0, Math.min(1, s.timeLeft / (s.timeLimit || 1)));
    const elapsedRatio = 1 - ratio;

    if (carrier) {
      // ถาดไหลจากซ้าย (10%) ไปขวา (78%) ตามเวลาที่ผ่านไป
      const leftPct = 10 + elapsedRatio * 68;
      carrier.style.left = `${leftPct.toFixed(2)}%`;
      carrier.classList.toggle('is-urgent', ratio <= 0.25);
    }

    if (barFill) {
      barFill.style.width = `${(ratio * 100).toFixed(1)}%`;
      const tone = ratio > 0.5 ? 'is-safe' : ratio > 0.25 ? 'is-warn' : 'is-danger';
      barFill.className = `sf-timer-fill ${tone}`;
    }

    if (timeText) {
      timeText.textContent = `${Math.max(0, Math.ceil(s.timeLeft))} วิ`;
    }
  }

  /* จัดตำแหน่งการ์ดทัวร์ (Spotlight Tour) เหมือนมาตรฐานหน่วยที่ 1 */
  function positionTourOverlay(rootEl, s) {
    if (!rootEl || !s || !s.tourActive) return;
    const step = TOUR_STEPS[s.tourStep];
    if (!step) return;
    const target = rootEl.querySelector(step.selector);
    const hole = rootEl.querySelector('#sf-tour-hole');
    const card = rootEl.querySelector('#sf-tour-card');
    if (!target || !hole || !card) return;

    const r = target.getBoundingClientRect();
    const pad = 8;
    const top = Math.max(6, r.top - pad);
    const left = Math.max(6, r.left - pad);
    const width = Math.min(window.innerWidth - 12, r.width + pad * 2);
    const height = r.height + pad * 2;

    hole.style.top = `${top}px`;
    hole.style.left = `${left}px`;
    hole.style.width = `${width}px`;
    hole.style.height = `${height}px`;

    const cw = Math.min(340, window.innerWidth - 24);
    card.style.width = `${cw}px`;
    const ch = card.offsetHeight || 168;

    let cardTop = top + height + 14;
    if (step.preferSide === 'top' || cardTop + ch > window.innerHeight - 12) {
      cardTop = Math.max(12, top - ch - 14);
    }
    const cardLeft = Math.max(12, Math.min(window.innerWidth - cw - 12, left + width / 2 - cw / 2));

    card.style.top = `${cardTop}px`;
    card.style.left = `${cardLeft}px`;
  }

  function renderTourOverlay(s) {
    if (!s.tourActive) return '';
    const step = TOUR_STEPS[s.tourStep];
    if (!step) return '';
    const isLast = s.tourStep + 1 >= TOUR_STEPS.length;

    return `
      <div class="sf-tour-backdrop" role="dialog" aria-modal="true" aria-label="วิธีเล่นโรงงานแยกสารสุดป่วน">
        <div id="sf-tour-hole" class="sf-tour-hole"></div>
        <div id="sf-tour-card" class="sf-tour-card">
          <div class="sf-tour-head">
            <span class="sf-tour-step-pill">ขั้นตอน ${s.tourStep + 1}/${TOUR_STEPS.length}</span>
            <button type="button" class="sf-tour-skip" data-action="sf-tour-close">ข้าม</button>
          </div>
          <h3 class="sf-tour-title">${step.title}</h3>
          <p class="sf-tour-desc">${step.desc}</p>
          <div class="sf-tour-actions">
            ${
              s.tourStep > 0
                ? `<button type="button" class="sf-tour-btn is-ghost" data-action="sf-tour-prev">ย้อนกลับ</button>`
                : `<span></span>`
            }
            <button type="button" class="tactile-btn btn-gold sf-tour-btn" data-action="sf-tour-next">
              <span>${isLast ? 'เริ่มเดินสายพาน!' : 'ถัดไป'}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderHeartsHtml(lives) {
    return Array.from({ length: MAX_LIVES }, (_, i) => {
      const alive = i < lives;
      return `<span class="sf-heart ${alive ? 'is-alive' : 'is-lost'}" aria-hidden="true">${Art.icon('heart_pulse', 'svg-icon-xs')}</span>`;
    }).join('');
  }

  /* ==================== REGISTER UNIT 2 GAME MODULE ==================== */
  window.ScienceGames.register({
    id: 'separation-factory',
    title: 'โรงงานแยกสารสุดป่วน',
    shortName: 'โรงงานแยกสาร',
    unitNumber: 2,
    accentTheme: 'amber',
    uiIcon: 'magnet',
    standalonePage: 'games/unit2-separation.html',

    createSession() {
      const queue = buildSessionQueue();
      const s = {
        queue,
        trayIndex: 0,
        currentWave: 0,
        remaining: [],
        extracted: [],
        score: 0,
        combo: 0,
        maxCombo: 0,
        lives: MAX_LIVES,
        traysCleared: 0,
        traysMissed: 0,
        correctSteps: 0,
        totalAttempts: 0,
        wrongAttempts: 0,
        practiceMode: false,
        paused: false,
        trayState: 'wave-banner', // 'wave-banner' | 'running' | 'step-fx' | 'cleared' | 'fallen'
        timeLimit: 30,
        timeLeft: 30,
        lastWarnSec: -1,
        activeFx: null,
        shakeError: false,
        feedback: null,
        tourActive: !hasSeenTour(),
        tourStep: 0,
        _teardown: null
      };
      loadTray(s, 0, true);
      return s;
    },

    render(ctx) {
      const s = ctx.session;
      const D = getData();
      const mixture = s.queue[s.trayIndex] || s.queue[0];
      const waveMeta = getWaveMeta(mixture.wave);
      const totalTrays = s.queue.length;

      // ป้ายสารที่ยังปนอยู่ในถาดปัจจุบัน (แสดงขนาดใหญ่พร้อมภาพย่อและป้าย "แยกออก" / "เก็บไว้" ให้เด็กมองเห็นชัด)
      const remainingChipsHtml = s.remaining
        .map((id) => {
          const sub = D.substances[id];
          if (!sub) return '';
          const isTarget = id === mixture.targetClean;
          return `
            <span class="sf-sub-chip tone-${sub.badgeTone} ${isTarget ? 'is-target-pure' : 'is-contaminant'}">
              <span class="sf-sub-icon-frame">${D.renderSubstanceMiniSvg(id)}</span>
              <span class="sf-sub-name">${sub.name}</span>
              ${
                isTarget
                  ? '<em class="sf-pure-tag">เก็บไว้</em>'
                  : '<em class="sf-remove-tag">แยกออก</em>'
              }
            </span>
          `;
        })
        .join('');

      // กล่องเก็บสารที่แยกออกมาได้แล้ว
      const extractedChipsHtml = s.extracted.length
        ? s.extracted
            .map((entry) => {
              const sub = D.substances[entry.id];
              if (!sub) return '';
              return `
                <span class="sf-done-chip">
                  ${Art.icon('check_circle', 'svg-icon-xs')}
                  <span>${sub.shortName}</span>
                </span>
              `;
            })
            .join('')
        : `<span class="sf-done-empty">ยังไม่ได้แยกสาร</span>`;

      const stepsTotal = mixture.stepsNeeded;
      const stepsDone = Math.min(stepsTotal, s.extracted.length);
      const stepDotsHtml = Array.from({ length: stepsTotal }, (_, idx) => {
        const done = idx < stepsDone;
        return `<span class="sf-step-dot ${done ? 'is-done' : ''}" title="ขั้นที่ ${idx + 1}"></span>`;
      }).join('');

      // การ์ดแบนเนอร์ขึ้นเวฟใหม่
      const waveBannerOverlay =
        s.trayState === 'wave-banner'
          ? `
            <div class="sf-wave-overlay">
              <div class="sf-wave-card">
                <span class="sf-wave-badge">เวฟ ${waveMeta.wave} / 3</span>
                <h2 class="sf-wave-title">${waveMeta.title}</h2>
                <p class="sf-wave-sub">${waveMeta.subtitle}</p>
                <button type="button" id="sf-start-wave-btn" class="tactile-btn btn-green" data-action="sf-start-wave">
                  ${Art.icon('play_arrow', 'svg-icon-sm')}
                  <span>เดินสายพานเลย!</span>
                </button>
              </div>
            </div>
          `
          : '';

      const pauseOverlay =
        s.paused && s.trayState === 'running'
          ? `
            <div class="sf-wave-overlay is-pause">
              <div class="sf-wave-card">
                <span class="sf-wave-badge">หยุดสายพานชั่วคราว</span>
                <h2 class="sf-wave-title">พักสายพานเพื่ออธิบาย</h2>
                <p class="sf-wave-sub">ถาดปัจจุบัน: ${mixture.title}</p>
                <button type="button" class="tactile-btn btn-gold" data-action="sf-toggle-pause">
                  ${Art.icon('play_arrow', 'svg-icon-sm')}
                  <span>เดินสายพานต่อ</span>
                </button>
              </div>
            </div>
          `
          : '';

      const feedbackHtml = s.feedback
        ? `
          <div class="sf-feedback-bar is-${s.feedback.type}" role="status" aria-live="polite">
            <span class="sf-fb-icon">
              ${s.feedback.type === 'wrong' || s.feedback.type === 'fallen' ? Art.icon('shield_alert', 'svg-icon-sm') : Art.icon('check_circle', 'svg-icon-sm')}
            </span>
            <div class="sf-fb-text">
              <strong>${s.feedback.headline}</strong>
              <span>${s.feedback.detail}</span>
            </div>
          </div>
        `
        : `
          <div class="sf-feedback-bar is-idle">
            <span class="sf-fb-icon">${Art.icon('conveyor', 'svg-icon-sm')}</span>
            <div class="sf-fb-text">
              <strong>${mixture.goalLabel}</strong>
              <span>ลากเครื่องมือไปวางบนถาด หรือแตะปุ่มด้านล่าง (คีย์ 1–5)</span>
            </div>
          </div>
        `;

      const beltMoving = s.trayState === 'running' && !s.paused && !s.tourActive && !s.practiceMode;
      const carrierStateClass = [
        s.trayState === 'cleared' ? 'is-shipping' : '',
        s.trayState === 'fallen' ? 'is-falling' : '',
        s.shakeError ? 'is-shaking' : '',
        s.activeFx ? 'is-fx-active' : ''
      ]
        .filter(Boolean)
        .join(' ');

      const toolsHtml = D.tools
        .map(
          (tool) => `
            <button
              type="button"
              id="sf-tool-${tool.id}"
              class="sf-tool-btn theme-${tool.theme}"
              data-drag-item="${tool.id}"
              title="${UI.escapeAttr(tool.methodName)}: ${UI.escapeAttr(tool.scienceNote)}"
              aria-label="${UI.escapeAttr(tool.name)} (${UI.escapeAttr(tool.shortHint)}) คีย์ลัด ${tool.keyHint}"
              ${s.trayState !== 'running' || s.paused ? 'disabled' : ''}
            >
              <span class="sf-tool-key" aria-hidden="true">${tool.keyHint}</span>
              <span class="sf-tool-icon-orb theme-${tool.theme}">
                ${Art.icon(tool.icon, 'svg-icon-md')}
              </span>
              <strong class="sf-tool-name">${tool.name}</strong>
              <span class="sf-tool-sub">${tool.shortHint}</span>
            </button>
          `
        )
        .join('');

      const stageHtml = `
        <div class="sf-stage-wrap">
          <!-- แถบควบคุมโหมดและสถานะเวฟ -->
          <div class="sf-controls-strip">
            <div class="sf-wave-pill">
              <span class="sf-wave-dot">W${waveMeta.wave}</span>
              <span>ถาดที่ <strong>${s.trayIndex + 1}/${totalTrays}</strong></span>
              <span class="sf-steps-inline" title="ขั้นตอนการแยกของถาดนี้">${stepDotsHtml}</span>
            </div>

            <div class="sf-controls-right">
              ${
                s.combo >= 2
                  ? `<span class="sf-combo-pill">คอมโบ ×${s.combo}!</span>`
                  : ''
              }
              <button
                type="button"
                id="sf-practice-btn"
                class="sf-mode-btn ${s.practiceMode ? 'is-active' : ''}"
                data-action="sf-toggle-practice"
                aria-pressed="${s.practiceMode ? 'true' : 'false'}"
                title="สลับโหมดฝึก (ไม่จับเวลา)"
              >
                ${Art.icon('clock_timer', 'svg-icon-xs')}
                <span>${s.practiceMode ? 'โหมดฝึก: เปิด' : 'โหมดจับเวลา'}</span>
              </button>
              <button
                type="button"
                id="sf-pause-btn"
                class="sf-mode-btn ${s.paused ? 'is-paused' : ''}"
                data-action="sf-toggle-pause"
                aria-pressed="${s.paused ? 'true' : 'false'}"
                title="พักสายพานชั่วคราว (Space)"
                ${s.trayState !== 'running' ? 'disabled' : ''}
              >
                ${pauseIconSvg(s.paused)}
                <span>${s.paused ? 'เล่นต่อ' : 'พัก'}</span>
              </button>
            </div>
          </div>

          <!-- การ์ดออเดอร์สารผสม + แถบเวลา -->
          <div class="sf-order-bar">
            <div class="sf-order-left">
              <div class="sf-order-head-row">
                <span class="sf-order-kicker">สารที่อยู่ในถาดตอนนี้</span>
                <span class="sf-order-title">${mixture.title}</span>
              </div>
              <div class="sf-chips-row">${remainingChipsHtml}</div>
            </div>
            <div class="sf-order-timer">
              <div class="sf-timer-head">
                <span>${Art.icon('clock_timer', 'svg-icon-2xs')} เวลาสายพาน</span>
                <strong id="sf-timer-num">${s.practiceMode ? 'ไม่จำกัดเวลา' : `${Math.ceil(s.timeLeft)} วิ`}</strong>
              </div>
              <div class="sf-timer-track">
                <div id="sf-timer-fill" class="sf-timer-fill ${s.practiceMode ? 'is-practice' : 'is-safe'}" style="width:${s.practiceMode ? 100 : Math.round((s.timeLeft / (s.timeLimit || 1)) * 100)}%"></div>
              </div>
            </div>
          </div>

          <!-- เวทีโรงงานสายพาน 2.5D Clay -->
          <div class="sf-factory-arena ${beltMoving ? 'is-belt-running' : ''}" data-drop-zone="factory-tray">
            <!-- แสงไฟโรงงานด้านบน + ช่องปล่อยของ + กล่องส่งออก -->
            <div class="sf-factory-ceiling" aria-hidden="true">
              <span class="sf-lamp"></span>
              <span class="sf-lamp"></span>
              <span class="sf-lamp"></span>
            </div>

            <div class="sf-chute-left" aria-hidden="true">
              <span class="sf-chute-label">IN</span>
            </div>

            <div class="sf-crate-right ${s.trayState === 'cleared' ? 'is-glow' : ''}" aria-hidden="true">
              <span class="sf-crate-icon">${Art.icon('check_circle', 'svg-icon-sm')}</span>
              <span class="sf-crate-label">ส่งออก</span>
            </div>

            <!-- กล่องแสดงสารที่แยกออกแล้ว -->
            <div class="sf-extracted-tray" aria-label="สารที่แยกออกสำเร็จแล้ว">
              <span class="sf-extracted-head">แยกออกแล้ว:</span>
              <div class="sf-extracted-list">${extractedChipsHtml}</div>
            </div>

            <!-- ถาดสารผสม 3D บนสายพาน -->
            <div
              id="sf-tray-carrier"
              class="sf-tray-carrier ${carrierStateClass}"
              data-drop-zone="factory-tray"
              style="left:${s.practiceMode ? '46%' : '14%'}"
            >
              ${D.renderContainerSvg(mixture, s.remaining, s.activeFx)}
              <span class="sf-drop-ring" aria-hidden="true"></span>
            </div>

            <!-- พื้นสายพาน 2.5D + เฟืองหมุน -->
            <div class="sf-conveyor-assembly" aria-hidden="true">
              <div class="sf-belt-top-surface">
                <div class="sf-belt-chevrons" style="--belt-speed:${(2.2 / (waveMeta.beltSpeed || 1)).toFixed(2)}s"></div>
              </div>
              <div class="sf-belt-side-rail">
                <span class="sf-gear is-g1"></span>
                <span class="sf-gear is-g2"></span>
                <span class="sf-gear is-g3"></span>
                <span class="sf-gear is-g4"></span>
                <span class="sf-gear is-g5"></span>
              </div>
            </div>

            ${waveBannerOverlay}
            ${pauseOverlay}
          </div>

          ${feedbackHtml}
        </div>
        ${renderTourOverlay(s)}
      `;

      const trayHtml = `
        <div class="sf-tools-dock" role="group" aria-label="สถานีเครื่องมือแยกสารทั้ง 5 ชนิด">
          ${toolsHtml}
        </div>
      `;

      return {
        shellType: 'interactive',
        unitNumber: 2,
        title: 'โรงงานแยกสาร',
        theme: 'amber',
        headerMetaHtml: `
          <button
            type="button"
            id="sf-help-btn"
            class="nc-topbar-toggle nc-help-btn"
            data-action="sf-open-tour"
            title="เปิดทัวร์วิธีเล่น"
            aria-label="เปิดทัวร์วิธีเล่น"
          >
            ${helpIconSvg()}
            <span>วิธีเล่น</span>
          </button>
          <span class="nc-hud-chip sf-hearts-chip" aria-label="หัวใจคงเหลือ ${s.lives} จาก ${MAX_LIVES} ดวง">
            ${renderHeartsHtml(s.lives)}
          </span>
          <span class="nc-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score}</span></span>
        `,
        stageHtml,
        trayHtml,
        speakPayload: mixture.speech
      };
    },

    onMount(root, ctx) {
      const s = ctx.session;
      if (!s) return;
      teardownActive(s);

      // หากกำลังเปิดทัวร์วิธีเล่น ให้ล็อกสายพานและจัดตำแหน่ง Spotlight
      if (s.tourActive) {
        positionTourOverlay(root, s);
        const onReposition = () => positionTourOverlay(root, s);
        const onTourKey = (e) => {
          if (e.key === 'Escape') {
            markTourSeen();
            s.tourActive = false;
            ctx.render();
          } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
            e.preventDefault();
            if (s.tourStep + 1 < TOUR_STEPS.length) s.tourStep += 1;
            else {
              markTourSeen();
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

      // เชื่อม Dual-Input Controller (ทั้งลากไปวางบนถาด และแตะ 1 ทีเพื่อใช้เครื่องมือทันที!)
      const dragCtrl = UI.createDragTapController(root, {
        itemSelector: '[data-drag-item]',
        zoneSelector: '[data-drop-zone="factory-tray"]',
        onSelect(toolId) {
          applyTool(toolId, ctx);
        },
        onDrop(toolId) {
          applyTool(toolId, ctx);
        }
      });

      // ทางลัดคีย์บอร์ด 1–5 + Space พักสายพาน + Enter เริ่มเวฟ
      function handleKeyDown(e) {
        if (!ctx.isStillPlaying('separation-factory')) return;
        if (s.trayState === 'wave-banner' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          window.ScienceAudio.playClick();
          s.trayState = 'running';
          ctx.render();
          return;
        }
        if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
          if (s.trayState === 'running') {
            e.preventDefault();
            window.ScienceAudio.playClick();
            s.paused = !s.paused;
            ctx.render();
          }
          return;
        }
        if (s.trayState !== 'running' || s.paused) return;
        const toolMap = {
          1: 'magnet',
          2: 'hand_pick',
          3: 'sieve',
          4: 'filter_funnel',
          5: 'beaker_alum'
        };
        if (toolMap[e.key]) {
          e.preventDefault();
          applyTool(toolMap[e.key], ctx);
        }
      }

      window.addEventListener('keydown', handleKeyDown);
      syncConveyorDom(root, s);

      // ลูปสายพาน 60fps เมื่ออยู่ในสถานะ running
      let rafId = null;
      let lastTs = performance.now();

      function tick(now) {
        if (!ctx.isStillPlaying('separation-factory') || s.trayState !== 'running' || s.paused || s.tourActive) {
          return;
        }
        const dtSec = Math.min(0.1, Math.max(0, (now - lastTs) / 1000));
        lastTs = now;

        if (!s.practiceMode) {
          s.timeLeft = Math.max(0, s.timeLeft - dtSec);
          const ceilSec = Math.ceil(s.timeLeft);
          if (ceilSec <= 5 && ceilSec > 0 && ceilSec !== s.lastWarnSec) {
            s.lastWarnSec = ceilSec;
            if (window.ScienceAudio.playTickWarn) window.ScienceAudio.playTickWarn();
          }
          if (s.timeLeft <= 0) {
            syncConveyorDom(root, s);
            handleTrayTimeout(ctx);
            return;
          }
        }

        syncConveyorDom(root, s);
        rafId = requestAnimationFrame(tick);
      }

      if (s.trayState === 'running' && !s.paused) {
        rafId = requestAnimationFrame(tick);
      }

      s._teardown = () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
        if (s._errTimer) {
          clearTimeout(s._errTimer);
          s._errTimer = null;
        }
        dragCtrl.destroy();
        window.removeEventListener('keydown', handleKeyDown);
      };
      ctx.registerCleanup(() => teardownActive(s));
    },

    handleAction(action, btn, ctx) {
      const s = ctx.session;
      if (!s) return false;

      if (action === 'sf-open-tour') {
        window.ScienceAudio.playClick();
        s.tourStep = 0;
        s.tourActive = true;
        ctx.render();
        return true;
      }

      if (action === 'sf-tour-next') {
        window.ScienceAudio.playClick();
        if (s.tourStep + 1 < TOUR_STEPS.length) {
          s.tourStep += 1;
        } else {
          markTourSeen();
          s.tourActive = false;
        }
        ctx.render();
        return true;
      }

      if (action === 'sf-tour-prev') {
        window.ScienceAudio.playClick();
        s.tourStep = Math.max(0, s.tourStep - 1);
        ctx.render();
        return true;
      }

      if (action === 'sf-tour-close') {
        window.ScienceAudio.playClick();
        markTourSeen();
        s.tourActive = false;
        ctx.render();
        return true;
      }

      if (action === 'sf-start-wave') {
        window.ScienceAudio.playClick();
        s.trayState = 'running';
        ctx.render();
        return true;
      }

      if (action === 'sf-toggle-pause') {
        if (s.trayState === 'running') {
          window.ScienceAudio.playClick();
          s.paused = !s.paused;
          ctx.render();
        }
        return true;
      }

      if (action === 'sf-toggle-practice') {
        window.ScienceAudio.playClick();
        s.practiceMode = !s.practiceMode;
        const cur = s.queue[s.trayIndex];
        if (cur) {
          s.timeLimit = getTrayTimeLimit(cur.wave, s.practiceMode);
          s.timeLeft = s.timeLimit;
        }
        ctx.render();
        return true;
      }

      return false;
    },

    getSummary(session) {
      const totalTrays = session.queue.length || 9;
      const clearRate = session.traysCleared / totalTrays;
      const stepAcc = session.totalAttempts > 0 ? session.correctSteps / session.totalAttempts : 0;
      const accuracy = clearRate * 0.65 + stepAcc * 0.35;

      let starsEarned = 0;
      if (session.traysCleared >= totalTrays && stepAcc >= 0.72) starsEarned = 3;
      else if (session.traysCleared >= 6 && stepAcc >= 0.5) starsEarned = 2;
      else if (session.traysCleared >= 3) starsEarned = 1;

      const accPct = Math.round(stepAcc * 100);
      return {
        accuracy,
        starsEarned,
        summaryText: `แยกสารสำเร็จ ${session.traysCleared}/${totalTrays} ถาด • แม่นยำ ${accPct}% • คอมโบสูงสุด ×${session.maxCombo}`
      };
    }
  });
})();
