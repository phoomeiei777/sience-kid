/* เกม ป.6 หน่วยที่ 6: ช่างไฟจิ๋ว กู้เมืองมืด (circuit-rescue)
 * ช่วงที่ 1: แล็บแรงไฟฟ้า / ไฟฟ้าสถิต (ถูลูกโป่งดูดเศษกระดาษ + ทายแรงดูด-แรงผลักประจุ 2 รอบ)
 * ช่วงที่ 2: บอร์ดต่อวงจรไฟฟ้า (1. วงจรปิด & ตัวนำ/ฉนวน, 2. ถ่านอนุกรมเรียงขั้ว +→−, 3. หลอดขนาน 2 ห้อง + ปุ่มจำลองหลอดขาด)
 * ช่วงที่ 3: บ้านนักสืบค่าไฟ 4 ห้อง (มิเตอร์ไฟฟ้าเรียลไทม์ + แก้ 6 จุดสิ้นเปลือง/เสี่ยงอันตราย + 2 จุดปกติเป็นตัวหลอก)
 */
(function () {
  const Art = window.ScienceArt;
  const UI = window.ScienceUI;

  const TOUR_KEYS = {
    static: 'cr_tour_static_seen_v1',
    circuit: 'cr_tour_circuit_seen_v1',
    house: 'cr_tour_house_seen_v1'
  };

  const TOUR_STEPS = {
    static: [
      {
        selector: '#cr-static-stage',
        preferSide: 'right',
        title: 'ทดลองสร้างแรงไฟฟ้าสถิต',
        desc: 'ถูลูกโป่งกับผ้าขนสัตว์ (หรือกดปุ่ม "ถูลูกโป่ง!") จนประจุลบ (−) เต็ม แล้วดูดเศษกระดาษให้ลอยติดขึ้นมา!'
      },
      {
        selector: '.cr-static-controls',
        preferSide: 'top',
        title: 'ลองทดสอบแรงดูดและแรงผลัก',
        desc: 'หลังดูดกระดาษสำเร็จ จะได้ทายผลแรงระหว่างประจุไฟฟ้า (+/−) อีก 2 รอบพร้อมดูแอนิเมชันจริง'
      }
    ],
    circuit: [
      {
        selector: '.cr-board-shell',
        preferSide: 'top',
        title: 'บอร์ดต่อวงจรไฟฟ้า',
        desc: 'สังเกตช่องต่อเรืองแสงบนบอร์ด เมื่อวงจรปิดสมบูรณ์ เม็ดกระแสไฟฟ้าสีเหลืองจะวิ่งไหลและหลอดไฟจะสว่างขึ้น!'
      },
      {
        selector: '.cr-parts-tray',
        preferSide: 'top',
        title: 'แตะ 1 ที หรือลากอุปกรณ์ลงช่อง',
        desc: 'เลือกถ่าน สวิตช์ สายไฟ หรือวัสดุทดสอบจากถาดด้านล่าง แตะอุปกรณ์บนบอร์ดเพื่อถอดออกหรือสับสวิตช์ได้'
      },
      {
        selector: '.cr-board-actions',
        preferSide: 'top',
        title: 'สับสวิตช์ • กลับขั้ว • จำลองหลอดขาด',
        desc: 'ใช้ปุ่มควบคุมตรงนี้เพื่อเปิดสวิตช์ ทดสอบขั้วถ่านอนุกรม และจำลองหลอดขาดในวงจรขนาน!'
      }
    ],
    house: [
      {
        selector: '.cr-meter-bar-card',
        preferSide: 'bottom',
        title: 'จับตามิเตอร์ไฟฟ้าเรียลไทม์',
        desc: 'มิเตอร์ไฟจะหมุนขึ้นเรื่อยๆ ตามจุดที่เปิดไฟทิ้งไว้หรือปลั๊กโหลดเกิน กดสลับโหมด "ช้า (ห้องเรียน)" ด้านบนได้นะ'
      },
      {
        selector: '.cr-house-grid',
        preferSide: 'top',
        title: 'แตะแก้ 6 จุดสิ้นเปลืองและจุดเสี่ยงในบ้าน',
        desc: 'สำรวจบ้านทั้ง 4 ห้องแล้วแตะแก้จุดที่กินไฟหรือเสี่ยงอันตรายให้ครบ 6 จุด ระวังอย่าแตะพลาดโดนจุดที่ปลอดภัยปกติ!'
      }
    ]
  };

  /* ตัวช่วยสังเคราะห์เสียงไฟฟ้าเฉพาะหน่วย 6 (เคารพ ScienceAudio.isEnabled() โดยไม่ต้องแก้ js/core/audio.js) */
  let localAudioCtx = null;
  function playUnitTone(freq, type, duration, delay = 0, gainVal = 0.11) {
    if (!window.ScienceAudio || !window.ScienceAudio.isEnabled()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!localAudioCtx) localAudioCtx = new AC();
      if (localAudioCtx.state === 'suspended') localAudioCtx.resume().catch(() => {});
      const now = localAudioCtx.currentTime + delay;
      const osc = localAudioCtx.createOscillator();
      const g = localAudioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(g);
      g.connect(localAudioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  }

  function playZapSfx() {
    playUnitTone(720, 'triangle', 0.055, 0, 0.09);
    playUnitTone(1040, 'sine', 0.07, 0.04, 0.08);
  }

  function playPowerUpSfx() {
    playUnitTone(440, 'triangle', 0.11, 0, 0.12);
    playUnitTone(554.37, 'triangle', 0.12, 0.07, 0.12);
    playUnitTone(659.25, 'triangle', 0.16, 0.14, 0.14);
    playUnitTone(880, 'sine', 0.22, 0.21, 0.14);
  }

  function playSparkWarnSfx() {
    playUnitTone(230, 'sawtooth', 0.12, 0, 0.08);
    playUnitTone(175, 'sawtooth', 0.16, 0.09, 0.08);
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
      if (k && typeof localStorage !== 'undefined') {
        localStorage.setItem(k, '1');
      }
    } catch (_) {}
  }

  function helpIconSvg() {
    return `<svg viewBox="0 0 24 24" class="svg-icon-xs" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.16"/><path d="M9.4 9.2a2.7 2.7 0 0 1 5.1.9c0 1.8-2.5 2.2-2.5 3.6"/><circle cx="12" cy="17.2" r="0.9" fill="currentColor" stroke="none"/></svg>`;
  }

  function checkMiniSvg() {
    return `<svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 7.3 5.5 10.3 11.5 3.7"/></svg>`;
  }

  function renderHelpButtonHtml() {
    return `
      <button
        type="button"
        id="cr-help-btn"
        class="cr-topbar-toggle cr-help-btn"
        data-action="cr-open-tour"
        title="เปิดทัวร์วิธีเล่นบนหน้าจอนี้"
        aria-label="เปิดทัวร์วิธีเล่น"
      >
        ${helpIconSvg()}
        <span>วิธีเล่น</span>
      </button>
    `;
  }

  function getData() {
    return window.SCIENCE_DATA && window.SCIENCE_DATA.circuitRescue;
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

  /* ==================== STAGE 2: CIRCUIT PHYSICS EVALUATOR ==================== */
  function evaluateCircuitMission(s) {
    const D = getData();
    const mission = D.circuitMissions[s.circuitIndex];
    const slots = s.circuitSlots || {};

    if (mission.id === 'closed_conductor') {
      const hasBat = slots.source === 'battery';
      const hasSw = slots.control === 'switch_part';
      const bridgeId = slots.bridge || null;
      const bridgePart = bridgeId ? D.circuitParts[bridgeId] : null;

      if (!hasBat || !hasSw || !bridgePart) {
        const missing = [];
        if (!hasBat) missing.push('ถ่านไฟฉาย');
        if (!hasSw) missing.push('สวิตช์ไฟ');
        if (!bridgePart) missing.push('วัสดุทดสอบบนสะพาน');
        return {
          status: 'incomplete',
          isFlowing: false,
          bulbLevel: 0,
          complete: false,
          tone: 'info',
          headline: 'วงจรยังไม่ครบองค์ประกอบ',
          detail: `ยังขาด: ${missing.join(', ')} (แตะหรือลากจากถาดด้านล่างได้เลย)`
        };
      }

      if (!bridgePart.isConductor) {
        return {
          status: 'insulator',
          isFlowing: false,
          bulbLevel: 0,
          complete: false,
          tone: 'warn',
          headline: `${bridgePart.name} เป็นฉนวนไฟฟ้า!`,
          detail: 'กระแสไฟฟ้าไหลผ่านฉนวนไม่ได้ ลองเปลี่ยนเป็นวัสดุโลหะ (ตัวนำไฟฟ้า) แทนนะ'
        };
      }

      if (!s.switchClosed) {
        return {
          status: 'switch_off',
          isFlowing: false,
          bulbLevel: 0,
          complete: false,
          tone: 'ready',
          headline: 'ต่ออุปกรณ์และตัวนำครบแล้ว!',
          detail: 'ตอนนี้วงจรยังเปิดอยู่ กดปุ่ม "สับสวิตช์ ON" เพื่อปิดวงจรให้กระแสไฟไหลเลย'
        };
      }

      return {
        status: 'lit',
        isFlowing: true,
        bulbLevel: 2,
        complete: true,
        tone: 'ok',
        headline: `วงจรปิดสมบูรณ์! ${bridgePart.name} นำไฟฟ้าได้`,
        detail: 'กระแสไฟฟ้าไหลครบวงจรจากขั้วบวกผ่านหลอดไฟและตัวนำกลับเข้าขั้วลบ หลอดไฟสว่างแล้ว!'
      };
    }

    if (mission.id === 'series_battery') {
      const b1 = slots.bat1 || null;
      const b2 = slots.bat2 || null;
      const p1 = (s.batteryPolarity && s.batteryPolarity.bat1) || 1;
      const p2 = (s.batteryPolarity && s.batteryPolarity.bat2) || 1;

      if (!b1 || !b2) {
        return {
          status: 'incomplete',
          isFlowing: false,
          bulbLevel: 0,
          brightnessPct: 0,
          complete: false,
          tone: 'info',
          headline: 'วางถ่านให้ครบทั้ง 2 ช่อง',
          detail: 'ลองใส่ถ่าน 2 ก้อนแบบอนุกรม (หรือใส่ถ่าน 1 ก้อน + สายไฟ เพื่อเทียบความสว่างได้!)'
        };
      }

      const batCount = (b1 === 'battery' ? 1 : 0) + (b2 === 'battery' ? 1 : 0);
      if (batCount === 0) {
        return {
          status: 'no_source',
          isFlowing: false,
          bulbLevel: 0,
          brightnessPct: 0,
          complete: false,
          tone: 'warn',
          headline: 'ยังไม่มีแหล่งกำเนิดไฟฟ้า!',
          detail: 'สายไฟอย่างเดียวไม่มีพลังงานไฟฟ้า ต้องใส่ถ่านไฟฉายด้วยนะ'
        };
      }

      if (batCount === 1) {
        return {
          status: 'dim',
          isFlowing: true,
          bulbLevel: 1,
          brightnessPct: 50,
          complete: false,
          tone: 'ready',
          headline: 'ถ่าน 1 ก้อน (1.5V) — ไฟสว่างเพียง 50%',
          detail: 'สังเกตแสงยังหรี่อยู่ ลองเปลี่ยนสายไฟเป็นถ่านก้อนที่ 2 ต่อแบบอนุกรมเพื่อเพิ่มแรงดันเป็น 3V!'
        };
      }

      /* ถ่านครบ 2 ก้อน -> ตรวจทิศทางขั้ว */
      if (p1 !== p2) {
        return {
          status: 'conflict',
          isFlowing: false,
          bulbLevel: 0,
          brightnessPct: 0,
          complete: false,
          tone: 'warn',
          headline: 'ขั้วถ่านหันชนกัน! แรงดันหักล้างกันไฟไม่ติด',
          detail: 'การต่ออนุกรมต้องเรียงขั้วต่างชนิดชนกัน (+ ต่อ −) กดปุ่ม "กลับขั้ว" บนช่องถ่านให้หันทิศเดียวกัน!'
        };
      }

      return {
        status: 'bright',
        isFlowing: true,
        bulbLevel: 2,
        brightnessPct: 100,
        complete: true,
        tone: 'ok',
        headline: 'ต่อถ่านอนุกรมถูกต้อง (+ ต่อ −) สว่างจ้า 100%!',
        detail: 'ถ่าน 2 ก้อนเรียงขั้วเสริมแรงดันกันเป็น 3V กระแสไฟไหลแรงขึ้น หลอดไฟสว่างจ้าเป็น 2 เท่า!'
      };
    }

    /* Mission 3: parallel_house */
    const hasLiving = slots.bulb_living === 'bulb';
    const hasBed = slots.bulb_bed === 'bulb';
    const hasBranch = slots.branch_wire === 'wire';

    const livingLit = hasLiving && !s.simulatedBurnout;
    const bedLit = hasBed && hasBranch;
    const bothWired = hasLiving && hasBed && hasBranch;

    if (!bothWired) {
      const missing = [];
      if (!hasLiving) missing.push('หลอดห้องนั่งเล่น');
      if (!hasBed) missing.push('หลอดห้องนอน');
      if (!hasBranch) missing.push('สายแยกกิ่งขนาน');
      return {
        status: 'incomplete',
        livingLit,
        bedLit,
        bothWired: false,
        complete: false,
        tone: 'info',
        headline: 'ต่อหลอดไฟ 2 ห้องแบบขนานให้ครบก่อน',
        detail: `ยังขาด: ${missing.join(', ')} (แตะหรือลากจากถาดด้านล่างลงช่องได้เลย)`
      };
    }

    if (!s.simulatedBurnout) {
      return {
        status: 'ready_burnout',
        livingLit: true,
        bedLit: true,
        bothWired: true,
        complete: false,
        tone: 'ready',
        headline: 'สว่างครบทั้ง 2 ห้องแล้ว! ถึงเวลาทดสอบจริง',
        detail: 'กดปุ่ม "จำลองหลอดขาด! (ตัดห้อง 1)" เพื่อพิสูจน์ว่าวงจรขนานช่วยให้ห้องที่ 2 ยังติดอยู่!'
      };
    }

    return {
      status: 'burnout_proven',
      livingLit: false,
      bedLit: true,
      bothWired: true,
      complete: true,
      tone: 'ok',
      headline: 'พิสูจน์สำเร็จ! หลอดห้อง 1 ขาด แต่ห้อง 2 ยังสว่างจ้า!',
      detail: 'วงจรขนานมีเส้นทางเดินกระแสไฟแยกกันแต่ละห้อง ต่างจากวงจรอนุกรมที่ถ้าขาด 1 หลอดจะดับทั้งบ้าน'
    };
  }

  /* วางอุปกรณ์ลงช่องบนบอร์ดต่อวงจร (รองรับทั้งแตะ 1 ทีและลากวาง) */
  function placePartOnCircuit(partId, targetSlotId, ctx) {
    const s = ctx.session;
    const D = getData();
    if (!s || s.phase !== 'circuit') return;
    const mission = D.circuitMissions[s.circuitIndex];
    if (!mission) return;

    let slot = null;
    if (targetSlotId) {
      slot = mission.slots.find((sl) => sl.id === targetSlotId) || null;
      if (!slot || !slot.accepts.includes(partId)) {
        window.ScienceAudio.playWrong();
        s.circuitToast = 'อุปกรณ์นี้ใส่ช่องนั้นไม่ได้ ลองวางในช่องที่ตรงชนิดนะ!';
        ctx.render();
        return;
      }
    } else {
      /* โหมดแตะ 1 ที: หาช่องว่างที่รองรับก่อน ถ้าเต็มให้แทนที่ช่องที่รองรับได้ */
      slot =
        mission.slots.find((sl) => sl.accepts.includes(partId) && !s.circuitSlots[sl.id]) ||
        mission.slots.find((sl) => sl.accepts.includes(partId) && s.circuitSlots[sl.id] !== partId) ||
        null;
      if (!slot) {
        window.ScienceAudio.playClick();
        return;
      }
    }

    const wasDone = Boolean(s.circuitDone[mission.id]);
    s.circuitSlots[slot.id] = partId;
    s.circuitToast = null;

    /* ภารกิจ 2: เมื่อใส่ถ่านก้อนที่ 2 ครั้งแรก ให้เริ่มแบบกลับขั้วเพื่อสอนเรื่องขั้ว (+ ชน +) */
    if (mission.id === 'series_battery' && slot.id === 'bat2' && partId === 'battery' && !s.bat2Initialized) {
      s.batteryPolarity.bat2 = -1;
      s.bat2Initialized = true;
    }

    /* ภารกิจ 3: ถอด/ใส่ใหม่รีเซ็ตสถานะจำลองหลอดขาด */
    if (mission.id === 'parallel_house') {
      s.simulatedBurnout = false;
    }

    const ev = evaluateCircuitMission(s);
    if (ev.status === 'insulator' || ev.status === 'conflict') {
      playSparkWarnSfx();
      s.circuitMistakes += 1;
    } else if (ev.complete && !wasDone) {
      s.circuitDone[mission.id] = true;
      s.circuitScore += 25;
      s.score = s.staticScore + s.circuitScore + s.houseScore;
      playPowerUpSfx();
    } else if (ev.isFlowing || ev.bothWired) {
      playZapSfx();
    } else {
      window.ScienceAudio.playClick();
    }

    ctx.render();
  }

  function removePartFromSlot(slotId, ctx) {
    const s = ctx.session;
    const D = getData();
    if (!s || s.phase !== 'circuit') return;
    const mission = D.circuitMissions[s.circuitIndex];
    if (!mission) return;

    /* ในภารกิจ 1 ถ้าแตะที่สวิตช์ที่วางอยู่แล้ว ให้สับสวิตช์ ON/OFF ทันที! */
    if (mission.id === 'closed_conductor' && slotId === 'control' && s.circuitSlots.control === 'switch_part') {
      toggleCircuitSwitch(ctx);
      return;
    }

    if (!s.circuitSlots[slotId]) return;
    window.ScienceAudio.playClick();
    delete s.circuitSlots[slotId];
    if (mission.id === 'parallel_house') s.simulatedBurnout = false;
    s.circuitToast = null;
    ctx.render();
  }

  function toggleCircuitSwitch(ctx) {
    const s = ctx.session;
    const D = getData();
    if (!s || s.phase !== 'circuit') return;
    const mission = D.circuitMissions[s.circuitIndex];
    if (!mission || mission.id !== 'closed_conductor' || s.circuitSlots.control !== 'switch_part') return;

    const wasDone = Boolean(s.circuitDone[mission.id]);
    s.switchClosed = !s.switchClosed;
    const ev = evaluateCircuitMission(s);

    if (ev.complete && !wasDone) {
      s.circuitDone[mission.id] = true;
      s.circuitScore += 25;
      s.score = s.staticScore + s.circuitScore + s.houseScore;
      playPowerUpSfx();
    } else if (ev.status === 'insulator') {
      playSparkWarnSfx();
      s.circuitMistakes += 1;
    } else {
      window.ScienceAudio.playClick();
    }

    ctx.render();
  }

  function flipBatteryPolarity(slotId, ctx) {
    const s = ctx.session;
    const D = getData();
    if (!s || s.phase !== 'circuit') return;
    const mission = D.circuitMissions[s.circuitIndex];
    if (!mission || mission.id !== 'series_battery' || s.circuitSlots[slotId] !== 'battery') return;

    const wasDone = Boolean(s.circuitDone[mission.id]);
    s.batteryPolarity[slotId] = (s.batteryPolarity[slotId] || 1) * -1;
    const ev = evaluateCircuitMission(s);

    if (ev.complete && !wasDone) {
      s.circuitDone[mission.id] = true;
      s.circuitScore += 25;
      s.score = s.staticScore + s.circuitScore + s.houseScore;
      playPowerUpSfx();
    } else if (ev.status === 'conflict') {
      playSparkWarnSfx();
    } else {
      playZapSfx();
    }

    ctx.render();
  }

  function triggerBurnoutTest(ctx) {
    const s = ctx.session;
    const D = getData();
    if (!s || s.phase !== 'circuit') return;
    const mission = D.circuitMissions[s.circuitIndex];
    if (!mission || mission.id !== 'parallel_house') return;

    const pre = evaluateCircuitMission(s);
    if (!pre.bothWired) return;

    const wasDone = Boolean(s.circuitDone[mission.id]);
    s.simulatedBurnout = !s.simulatedBurnout;

    if (s.simulatedBurnout) {
      if (!wasDone) {
        s.circuitDone[mission.id] = true;
        s.circuitScore += 30;
        s.score = s.staticScore + s.circuitScore + s.houseScore;
      }
      playPowerUpSfx();
    } else {
      window.ScienceAudio.playClick();
    }

    ctx.render();
  }

  function startCircuitPhase(ctx) {
    const s = ctx.session;
    if (!s) return;
    teardownActive(s);
    window.ScienceAudio.playClick();
    s.phase = 'circuit';
    s.circuitIndex = 0;
    s.circuitSlots = {};
    s.switchClosed = false;
    s.batteryPolarity = { bat1: 1, bat2: 1 };
    s.bat2Initialized = false;
    s.simulatedBurnout = false;
    s.circuitToast = null;
    s.tourStage = 'circuit';
    s.tourStep = 0;
    s.tourActive = !hasSeenTour('circuit');
    ctx.render();
  }

  function nextCircuitMission(ctx) {
    const s = ctx.session;
    const D = getData();
    if (!s || s.phase !== 'circuit') return;
    window.ScienceAudio.playClick();

    if (s.circuitIndex + 1 < D.circuitMissions.length) {
      s.circuitIndex += 1;
      s.circuitSlots = {};
      s.switchClosed = false;
      s.batteryPolarity = { bat1: 1, bat2: 1 };
      s.bat2Initialized = false;
      s.simulatedBurnout = false;
      s.circuitToast = null;
      ctx.render();
    } else {
      startHousePhase(ctx);
    }
  }

  function startHousePhase(ctx) {
    const s = ctx.session;
    const D = getData();
    if (!s) return;
    teardownActive(s);
    window.ScienceAudio.playClick();
    s.phase = 'house';
    s.houseMeter = D.houseStage.startMeter;
    s.houseFixed = {};
    s.houseEnded = false;
    s.houseOverloaded = false;
    s.houseToast = null;
    s.tourStage = 'house';
    s.tourStep = 0;
    s.tourActive = !hasSeenTour('house');
    ctx.render();
  }

  /* ค่าคงที่พิกัดแล็บไฟฟ้าสถิต (viewBox 560x270) */
  const STATIC_WOOL_CHARGES = [
    [64, 88],
    [108, 82],
    [152, 90],
    [84, 138],
    [136, 140]
  ];
  const STATIC_BALLOON_MINUS = [
    [-34, -26],
    [20, -30],
    [42, 0],
    [22, 28],
    [-34, 24]
  ];
  const STATIC_PAPER_SCRAPS = [
    { id: 0, x: 300, y: 230, ox: -34, oy: 48, rot: -14, color: '#FEF08A' },
    { id: 1, x: 344, y: 234, ox: -10, oy: 54, rot: 12, color: '#FDA4AF' },
    { id: 2, x: 388, y: 230, ox: 14, oy: 53, rot: -8, color: '#BAE6FD' },
    { id: 3, x: 432, y: 233, ox: 36, oy: 46, rot: 18, color: '#BBF7D0' }
  ];

  function clampBalloonPos(x, y) {
    return {
      x: Math.max(66, Math.min(494, x)),
      y: Math.max(58, Math.min(200, y))
    };
  }

  function isBalloonOnWool(x, y) {
    return x >= 24 && x <= 232 && y >= 38 && y <= 204;
  }

  /* อัปเดตตำแหน่งลูกโป่ง ประจุบนผ้า/ลูกโป่ง เศษกระดาษ และหลอดประจุบน DOM โดยตรงที่ 60fps */
  function syncStaticLabDom(rootEl, s) {
    if (!rootEl || !s || s.phase !== 'static' || s.staticSub !== 'rub') return;
    const D = getData();
    const goal = D.staticLab.chargeGoal;
    const bx = s.balloonPos.x;
    const by = s.balloonPos.y;
    const pct = Math.min(100, Math.round(s.rubProgress));
    const isCharged = s.rubCount >= goal;
    const onWool = isBalloonOnWool(bx, by);

    const actor = rootEl.querySelector('#cr-balloon-actor');
    if (actor) {
      actor.setAttribute('transform', `translate(${bx.toFixed(1)}, ${by.toFixed(1)})`);
      actor.classList.toggle('is-charged', isCharged);
      actor.classList.toggle('is-attracting', s.papersLifted);
    }

    const aura = rootEl.querySelector('#cr-balloon-aura');
    if (aura) aura.setAttribute('opacity', isCharged ? '0.26' : '0');

    const woolEl = rootEl.querySelector('#cr-wool-zone');
    if (woolEl) woolEl.classList.toggle('is-active-rub', Boolean(onWool && s.isDraggingBalloon && !isCharged));

    for (let i = 0; i < goal; i++) {
      const bMinus = rootEl.querySelector(`[data-balloon-minus="${i}"]`);
      if (bMinus) bMinus.setAttribute('opacity', i < s.rubCount ? '1' : '0');
      const wMinus = rootEl.querySelector(`[data-wool-minus="${i}"]`);
      if (wMinus) wMinus.setAttribute('opacity', i < s.rubCount ? '0' : '1');
    }

    STATIC_PAPER_SCRAPS.forEach((p, idx) => {
      const el = rootEl.querySelector(`[data-paper-scrap="${idx}"]`);
      if (!el) return;
      const stuck = Boolean(s.stuckScraps && s.stuckScraps[idx]);
      const tx = stuck ? bx + p.ox : p.x;
      const ty = stuck ? by + p.oy : p.y;
      el.setAttribute('transform', `translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) rotate(${p.rot})`);
      el.classList.toggle('cr-scrap-stuck', stuck);
    });

    const fill = rootEl.querySelector('#cr-charge-fill');
    if (fill) fill.style.width = `${pct}%`;
    const val = rootEl.querySelector('#cr-charge-val');
    if (val) val.textContent = `${pct}% (${s.rubCount}/${goal})`;

    const goalEl = rootEl.querySelector('#cr-static-goal-txt');
    if (goalEl) {
      goalEl.textContent = s.papersLifted
        ? 'สำเร็จ! ลูกโป่งที่มีประจุลบ (−) ดูดเศษกระดาษลอยเกาะติดขึ้นมาแล้ว ลองขยับดูได้เลย!'
        : isCharged
        ? 'ประจุลบ (−) เต็ม 100% แล้ว! ลากลูกโป่งลงมาใกล้ถาดเศษกระดาษเพื่อดูดเศษกระดาษขึ้นเลย!'
        : 'ลากลูกโป่งไปถูกับผ้าขนสัตว์ฝั่งซ้ายจนประจุลบ (−) เต็ม 100% (สังเกตผ้าจะเหลือประจุ +)';
    }
  }

  /* ประมวลผลเมื่อลูกโป่งขยับไปพิกัดใหม่ (รองรับทั้งลากเมาส์/นิ้ว และปุ่มลูกศร) */
  function moveBalloonTo(nx, ny, rootEl, ctx) {
    const s = ctx.session;
    const D = getData();
    if (!s || s.phase !== 'static' || s.staticSub !== 'rub') return { stageChanged: false };

    const goal = D.staticLab.chargeGoal;
    const prevX = s.balloonPos.x;
    const prevY = s.balloonPos.y;
    const clamped = clampBalloonPos(nx, ny);
    const dist = Math.hypot(clamped.x - prevX, clamped.y - prevY);
    s.balloonPos = clamped;

    let stageChanged = false;
    const prevCount = s.rubCount;

    /* 1. สะสมระยะถูเมื่อลูกโป่งอยู่บนโซนผ้าขนสัตว์ */
    if (s.rubCount < goal && isBalloonOnWool(clamped.x, clamped.y) && dist > 0.5) {
      s.rubDist += dist;
      s.rubProgress = Math.min(100, (s.rubDist / 300) * 100);
      const nextCount = Math.min(goal, Math.floor(s.rubProgress / 20));
      if (nextCount > prevCount) {
        s.rubCount = nextCount;
        playZapSfx();
        if (s.rubCount >= goal) {
          stageChanged = true;
        }
      }
    }

    /* 2. เมื่อประจุครบ 100% แล้วลากเข้าใกล้เศษกระดาษ -> เศษกระดาษพุ่งลอยเกาะลูกโป่งทีละชิ้น */
    if (s.rubCount >= goal) {
      let newlyStuck = 0;
      STATIC_PAPER_SCRAPS.forEach((p, idx) => {
        if (s.stuckScraps[idx]) return;
        const dScrap = Math.hypot(clamped.x - p.x, clamped.y - p.y);
        if (dScrap <= 116) {
          s.stuckScraps[idx] = true;
          newlyStuck += 1;
        }
      });

      if (newlyStuck > 0) {
        const allStuck = s.stuckScraps.every(Boolean);
        if (allStuck && !s.papersLifted) {
          s.papersLifted = true;
          s.staticScore += 20;
          s.score = s.staticScore + s.circuitScore + s.houseScore;
          playPowerUpSfx();
          stageChanged = true;
        } else {
          playZapSfx();
        }
      }
    }

    syncStaticLabDom(rootEl, s);
    return { stageChanged };
  }

  /* ==================== STAGE 1: STATIC ELECTRICITY RENDER ==================== */
  function renderChargeBadgeSvg(ch, x, y, attrs = '') {
    const isPlus = ch === '+';
    const isZero = ch === '0';
    const fill = isPlus ? '#EF4444' : isZero ? '#94A3B8' : '#0284C7';
    return `
      <g transform="translate(${x}, ${y})" ${attrs}>
        <circle r="9.5" fill="${fill}" stroke="#FFFFFF" stroke-width="2"/>
        ${
          isPlus
            ? `<path d="M-4.2 0h8.4M0 -4.2v8.4" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round"/>`
            : isZero
            ? `<circle r="3.4" fill="none" stroke="#FFFFFF" stroke-width="2"/>`
            : `<path d="M-4.2 0h8.4" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round"/>`
        }
      </g>
    `;
  }

  function renderStaticStage(s) {
    const D = getData();
    const goal = D.staticLab.chargeGoal;
    const pct = Math.min(100, Math.round(s.rubProgress));
    const isCharged = s.rubCount >= goal;

    if (s.staticSub === 'rub') {
      const bx = s.balloonPos.x;
      const by = s.balloonPos.y;

      /* ประจุบนผ้าขนสัตว์: แสดง + ตลอด และซ่อน − ทีละตัวเมื่อถูย้ายไปขึ้นลูกโป่ง */
      const woolChargesHtml = STATIC_WOOL_CHARGES.map(([wx, wy], i) => {
        const minusOpacity = i < s.rubCount ? '0' : '1';
        return `
          ${renderChargeBadgeSvg('+', wx, wy)}
          ${renderChargeBadgeSvg('-', wx + 15, wy + 5, `data-wool-minus="${i}" opacity="${minusOpacity}" class="cr-charge-fade"`)}
        `;
      }).join('');

      /* ประจุ − บนลูกโป่ง (เผยทีละตัวเมื่อถูผ้า) */
      const balloonMinusHtml = STATIC_BALLOON_MINUS.map(([mx, my], i) => {
        const opacity = i < s.rubCount ? '1' : '0';
        return renderChargeBadgeSvg('-', mx, my, `data-balloon-minus="${i}" opacity="${opacity}" class="cr-charge-fade"`);
      }).join('');

      const scrapsHtml = STATIC_PAPER_SCRAPS.map((p, idx) => {
        const stuck = Boolean(s.stuckScraps && s.stuckScraps[idx]);
        const tx = stuck ? bx + p.ox : p.x;
        const ty = stuck ? by + p.oy : p.y;
        return `
          <g
            data-paper-scrap="${idx}"
            class="cr-paper-scrap ${stuck ? 'cr-scrap-stuck' : ''}"
            transform="translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) rotate(${p.rot})"
          >
            <rect x="-12" y="-7" width="24" height="14" rx="3" fill="${p.color}" stroke="#64748B" stroke-width="1.8"/>
            <path d="M-5 0h10" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/>
          </g>
        `;
      }).join('');

      const stageHtml = `
        <div class="cr-static-wrap">
          <div class="cr-mission-banner tone-sky">
            <span class="cr-step-pill">ช่วง 1/3 • ขั้นตอน 1.1</span>
            <h2 class="cr-mission-title">ลากลูกโป่งไปถูผ้าขนสัตว์เพื่อสร้างแรงไฟฟ้าสถิต</h2>
            <p id="cr-static-goal-txt" class="cr-mission-goal">
              ${
                s.papersLifted
                  ? 'สำเร็จ! ลูกโป่งที่มีประจุลบ (−) ดูดเศษกระดาษลอยเกาะติดขึ้นมาแล้ว ลองขยับดูได้เลย!'
                  : isCharged
                  ? 'ประจุลบ (−) เต็ม 100% แล้ว! ลากลูกโป่งลงมาใกล้ถาดเศษกระดาษเพื่อดูดเศษกระดาษขึ้นเลย!'
                  : 'ลากลูกโป่งไปถูกับผ้าขนสัตว์ฝั่งซ้ายจนประจุลบ (−) เต็ม 100% (สังเกตผ้าจะเหลือประจุ +)'
              }
            </p>
          </div>

          <div id="cr-static-stage" class="cr-static-canvas-card">
            <svg id="cr-static-svg" viewBox="0 0 560 270" class="cr-static-svg" role="img" aria-label="ฉากทดลองลากลูกโป่งอิสระถูกับผ้าขนสัตว์และดูดเศษกระดาษ">
              <defs>
                <radialGradient id="crBalloonGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stop-color="#BAE6FD"/>
                  <stop offset="60%" stop-color="#38BDF8"/>
                  <stop offset="100%" stop-color="#0284C7"/>
                </radialGradient>
              </defs>

              <!-- โต๊ะทดลอง -->
              <rect x="20" y="210" width="520" height="44" rx="14" fill="#F3E4CE" stroke="#D6C2A3" stroke-width="2.5"/>

              <!-- โซนผ้าขนสัตว์ (ซ้าย — เป็นกลางเริ่มแรก +/− เท่ากัน แล้วเสียประจุ − ให้ลูกโป่ง) -->
              <g id="cr-wool-zone" class="cr-wool-zone">
                <rect x="38" y="56" width="146" height="118" rx="24" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>
                <path d="M54 84c18-8 36 8 54 0s36 8 54 0M54 114c18-8 36 8 54 0s36 8 54 0M54 144c18-8 36 8 54 0s36 8 54 0" fill="none" stroke="#D97706" stroke-width="2.4" stroke-linecap="round" opacity="0.45"/>
                ${woolChargesHtml}
                <text x="111" y="194" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400E" font-family="Prompt,sans-serif">ผ้าขนสัตว์ (ลากมาถูตรงนี้!)</text>
              </g>

              <!-- ถาดเศษกระดาษ (ขวาล่าง) -->
              <rect x="270" y="218" width="192" height="28" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.2"/>
              <text x="366" y="264" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569" font-family="Prompt,sans-serif">ถาดเศษกระดาษ (ลากลูกโป่งเข้ามาใกล้เพื่อดูด)</text>

              <!-- ลูกโป่งแบบลากขยับได้อิสระ -->
              <g
                id="cr-balloon-actor"
                data-draggable-balloon="1"
                class="cr-balloon-actor cr-balloon-draggable ${isCharged ? 'is-charged' : ''} ${s.papersLifted ? 'is-attracting' : ''}"
                transform="translate(${bx.toFixed(1)}, ${by.toFixed(1)})"
              >
                <ellipse id="cr-balloon-aura" cx="0" cy="0" rx="68" ry="60" fill="#38BDF8" opacity="${isCharged ? '0.26' : '0'}"/>
                <ellipse cx="0" cy="0" rx="54" ry="46" fill="url(#crBalloonGrad)" stroke="#0369A1" stroke-width="3"/>
                <ellipse cx="-18" cy="-18" rx="13" ry="7.5" transform="rotate(-24 -18 -18)" fill="#FFFFFF" opacity="0.45"/>
                <polygon points="52,0 64,-7 64,7" fill="#0284C7"/>
                <path d="M64 0c22 6 34 24 38 52" fill="none" stroke="#94A3B8" stroke-width="2.4" stroke-linecap="round"/>
                ${balloonMinusHtml}
              </g>

              <!-- เศษกระดาษ (วางอยู่เหนือลูกโป่งเพื่อให้เห็นชัดเมื่อพุ่งลอยมาเกาะ) -->
              ${scrapsHtml}
            </svg>

            <div class="cr-charge-meter">
              <span class="cr-charge-lbl">ประจุไฟฟ้าลบ (−) บนลูกโป่ง</span>
              <div class="cr-charge-track">
                <div id="cr-charge-fill" class="cr-charge-fill" style="width:${pct}%;"></div>
              </div>
              <strong id="cr-charge-val" class="cr-charge-val">${pct}% (${s.rubCount}/${goal})</strong>
            </div>
          </div>
        </div>
      `;

      const trayHtml = `
        <div class="cr-static-controls">
          ${
            !isCharged
              ? `
              <button type="button" id="cr-rub-btn" class="tactile-btn btn-gold cr-big-cta" data-action="cr-rub-balloon">
                ${Art.icon('bolt_circuit', 'svg-icon-sm')}
                <span>ถูลูกโป่ง! (ตัวช่วย • ${s.rubCount}/${goal})</span>
              </button>
            `
              : !s.papersLifted
              ? `
              <button type="button" id="cr-attract-btn" class="tactile-btn btn-green cr-big-cta is-pulse-cta" data-action="cr-attract-papers">
                ${Art.icon('sparkle_all', 'svg-icon-sm')}
                <span>ดูดเศษกระดาษเลย! (หรือลากลูกโป่งลงไปใกล้ถาด)</span>
              </button>
            `
              : `
              <button type="button" id="cr-to-pairs-btn" class="tactile-btn btn-gold cr-big-cta is-pulse-cta" data-action="cr-start-pairs">
                ${Art.icon('play_arrow', 'svg-icon-sm')}
                <span>ลุยต่อ: ทดสอบแรงดูด-แรงผลักประจุ</span>
                ${Art.icon('chevron_right', 'svg-icon-sm')}
              </button>
            `
          }
        </div>
      `;

      return {
        shellType: 'interactive',
        unitNumber: 6,
        title: 'แล็บแรงไฟฟ้า',
        theme: 'sky',
        headerMetaHtml: `
          ${renderHelpButtonHtml()}
          <span class="cr-hud-chip">${Art.icon('bolt_circuit', 'svg-icon-xs')} <span>ช่วง 1/3</span></span>
          <span class="cr-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score} คะแนน</span></span>
        `,
        stageHtml,
        trayHtml,
        speakPayload: 'ลากลูกโป่งไปถูกับผ้าขนสัตว์ฝั่งซ้ายจนประจุลบเต็ม แล้วลากลูกโป่งลงมาใกล้เศษกระดาษเลย'
      };
    }

    /* Subphase 1.2: Attract vs Repel (2 รอบ) */
    const pair = s.staticPairs[s.staticPairIndex];
    const resolved = Boolean(s.pairResult);
    const animClass = resolved ? (pair.answer === 'attract' ? 'is-anim-attract' : 'is-anim-repel') : '';
    const isLastPair = s.staticPairIndex + 1 >= s.staticPairs.length;

    const rightObjSvg =
      pair.rightShape === 'paper'
        ? `
        <g class="cr-pair-right ${animClass}">
          <line x1="370" y1="20" x2="370" y2="96" stroke="#94A3B8" stroke-width="2.5"/>
          <rect x="330" y="96" width="80" height="58" rx="12" fill="${pair.rightColor}" stroke="#B45309" stroke-width="3"/>
          <path d="M344 114h52M344 128h36M344 142h44" stroke="#D97706" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
          ${renderChargeBadgeSvg('0', 370, 96)}
        </g>
      `
        : `
        <g class="cr-pair-right ${animClass}">
          <line x1="370" y1="20" x2="370" y2="74" stroke="#94A3B8" stroke-width="2.5"/>
          <ellipse cx="370" cy="124" rx="50" ry="52" fill="${pair.rightColor}" stroke="#0F172A" stroke-opacity="0.25" stroke-width="3"/>
          <ellipse cx="354" cy="102" rx="11" ry="7" transform="rotate(-24 354 102)" fill="#FFFFFF" opacity="0.4"/>
          ${renderChargeBadgeSvg(pair.rightCharge, 370, 124)}
        </g>
      `;

    const forceArrowsSvg = resolved
      ? pair.answer === 'attract'
        ? `<g stroke="#16A34A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
             <path d="M236 124h34M260 114l10 10-10 10"/>
             <path d="M324 124h-34M300 114l-10 10 10 10"/>
           </g>`
        : `<g stroke="#E11D48" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
             <path d="M250 124h-36M224 114l-10 10 10 10"/>
             <path d="M310 124h36M336 114l10 10-10 10"/>
           </g>`
      : '';

    const stageHtml = `
      <div class="cr-static-wrap">
        <div class="cr-mission-banner tone-sky">
          <span class="cr-step-pill">ช่วง 1/3 • ทายแรงไฟฟ้า (${s.staticPairIndex + 1}/${s.staticPairs.length})</span>
          <h2 class="cr-mission-title">คู่นี้จะ "ดูดเข้าหากัน" หรือ "ผลักออกจากกัน"?</h2>
          <p class="cr-mission-goal">${pair.leftLabel} พบกับ ${pair.rightLabel}</p>
        </div>

        <div id="cr-static-stage" class="cr-static-canvas-card">
          <svg viewBox="0 0 560 220" class="cr-static-svg" role="img" aria-label="คู่ประจุไฟฟ้าสำหรับทดสอบแรงดูดและแรงผลัก">
            <rect x="70" y="14" width="420" height="12" rx="6" fill="#CBD5E1"/>

            <g class="cr-pair-left ${animClass}">
              <line x1="190" y1="20" x2="190" y2="74" stroke="#94A3B8" stroke-width="2.5"/>
              <ellipse cx="190" cy="124" rx="50" ry="52" fill="${pair.leftColor}" stroke="#0F172A" stroke-opacity="0.25" stroke-width="3"/>
              <ellipse cx="174" cy="102" rx="11" ry="7" transform="rotate(-24 174 102)" fill="#FFFFFF" opacity="0.4"/>
              ${renderChargeBadgeSvg(pair.leftCharge, 190, 124)}
            </g>

            ${rightObjSvg}
            ${forceArrowsSvg}

            <text x="190" y="204" text-anchor="middle" font-size="13" font-weight="700" fill="#334155" font-family="Prompt,sans-serif">${pair.leftLabel}</text>
            <text x="370" y="204" text-anchor="middle" font-size="13" font-weight="700" fill="#334155" font-family="Prompt,sans-serif">${pair.rightLabel}</text>
          </svg>

          ${
            resolved
              ? `
              <div class="cr-feedback-strip ${s.pairResult.correct ? 'is-ok' : 'is-warn'}" role="status">
                ${s.pairResult.correct ? Art.icon('check_circle', 'svg-icon-sm') : Art.icon('bulb_hint', 'svg-icon-sm')}
                <div>
                  <strong>${s.pairResult.correct ? 'ถูกต้องเป๊ะเลย! +15 คะแนน' : 'ลองจำหลักนี้ไว้นะ!'}</strong>
                  <span>${pair.fact}</span>
                </div>
              </div>
            `
              : ''
          }
        </div>
      </div>
    `;

    const trayHtml = `
      <div class="cr-static-controls">
        ${
          !resolved
            ? `
            <button type="button" id="cr-guess-attract" class="tactile-btn btn-green cr-choice-btn" data-action="cr-static-guess" data-guess="attract">
              ${Art.icon('magnet', 'svg-icon-sm')}
              <span>ดูดเข้าหากัน</span>
            </button>
            <button type="button" id="cr-guess-repel" class="tactile-btn btn-gold cr-choice-btn" data-action="cr-static-guess" data-guess="repel">
              ${Art.icon('bolt_circuit', 'svg-icon-sm')}
              <span>ผลักออกจากกัน</span>
            </button>
          `
            : `
            <button type="button" id="cr-pair-next-btn" class="tactile-btn btn-gold cr-big-cta" data-action="cr-pair-next">
              ${Art.icon(isLastPair ? 'lightbulb' : 'play_arrow', 'svg-icon-sm')}
              <span>${isLastPair ? 'ลุยช่วงที่ 2: บอร์ดต่อวงจรไฟฟ้า!' : 'ข้อถัดไป'}</span>
              ${Art.icon('chevron_right', 'svg-icon-sm')}
            </button>
          `
        }
      </div>
    `;

    return {
      shellType: 'interactive',
      unitNumber: 6,
      title: 'แล็บแรงไฟฟ้า',
      theme: 'sky',
      headerMetaHtml: `
        ${renderHelpButtonHtml()}
        <span class="cr-hud-chip">${Art.icon('bolt_circuit', 'svg-icon-xs')} <span>ช่วง 1/3</span></span>
        <span class="cr-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score} คะแนน</span></span>
      `,
      stageHtml,
      trayHtml,
      speakPayload: `${pair.leftLabel} พบกับ ${pair.rightLabel} จะดูดเข้าหากันหรือผลักออกจากกัน`
    };
  }

  /* ==================== STAGE 2: CIRCUIT BLUEPRINT BOARD RENDER ==================== */
  function renderCircuitSlotOverlay(slot, s, mission, ev) {
    const D = getData();
    const placedId = s.circuitSlots[slot.id] || null;
    const part = placedId ? D.circuitParts[placedId] : null;
    const leftPct = ((slot.x / 640) * 100).toFixed(2);
    const topPct = ((slot.y / 320) * 100).toFixed(2);

    let svgHtml = '';
    if (placedId) {
      if (placedId === 'battery') {
        const rev = (s.batteryPolarity && s.batteryPolarity[slot.id]) === -1;
        svgHtml = D.renderComponentSvg('battery', { reversed: rev });
      } else if (placedId === 'switch_part') {
        svgHtml = D.renderComponentSvg('switch_part', { closed: s.switchClosed });
      } else if (placedId === 'bulb') {
        let lvl = 0;
        if (mission.id === 'parallel_house') {
          if (slot.id === 'bulb_living') lvl = s.simulatedBurnout ? 'broken' : ev.livingLit ? 2 : 0;
          else if (slot.id === 'bulb_bed') lvl = ev.bedLit ? 2 : 0;
        }
        svgHtml = D.renderComponentSvg('bulb', { level: lvl });
      } else {
        svgHtml = D.renderComponentSvg(placedId);
      }
    }

    const canFlip = mission.id === 'series_battery' && placedId === 'battery';
    const isInsulatorBad =
      mission.id === 'closed_conductor' && slot.id === 'bridge' && part && !part.isConductor;
    const isPolarityBad = mission.id === 'series_battery' && ev.status === 'conflict' && placedId === 'battery';

    return `
      <div
        class="cr-slot-wrap ${placedId ? 'is-filled' : 'is-empty'} ${isInsulatorBad || isPolarityBad ? 'is-error-slot' : ''}"
        style="left:${leftPct}%; top:${topPct}%;"
        data-drop-zone="${slot.id}"
      >
        <button
          type="button"
          class="cr-slot-btn"
          data-action="cr-slot-tap"
          data-slot-id="${slot.id}"
          title="${UI.escapeAttr(placedId ? `${part.name} (แตะเพื่อ${placedId === 'switch_part' ? 'สับสวิตช์' : 'ถอดออก'})` : slot.label)}"
        >
          ${
            placedId
              ? `${svgHtml}<span class="cr-slot-caption">${part.shortName}</span>`
              : `<span class="cr-slot-plus">+</span><span class="cr-slot-caption">${slot.label}</span>`
          }
        </button>
        ${
          canFlip
            ? `
            <button
              type="button"
              class="cr-flip-btn ${isPolarityBad ? 'is-pulse-warn' : ''}"
              data-action="cr-flip-battery"
              data-slot-id="${slot.id}"
              title="กลับขั้วถ่าน (+/−)"
            >
              ${Art.icon('refresh', 'svg-icon-xs')}
              <span>กลับขั้ว</span>
            </button>
          `
            : ''
        }
      </div>
    `;
  }

  function renderCircuitSvgBoard(mission, s, ev) {
    const D = getData();

    if (mission.id === 'closed_conductor') {
      const flowCls = ev.isFlowing ? 'cr-wire-flow is-flowing' : 'cr-wire-flow';
      const loopD = 'M 100 82 H 540 V 245 H 100 Z';
      return `
        <svg viewBox="0 0 640 320" class="cr-board-svg" role="img" aria-label="บอร์ดต่อวงจรปิดและทดสอบตัวนำไฟฟ้า">
          <!-- ลายตารางแผ่นวงจร -->
          <defs>
            <pattern id="crGridPat" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="640" height="320" rx="20" fill="#0F2942"/>
          <rect width="640" height="320" rx="20" fill="url(#crGridPat)"/>

          <!-- เส้นสายไฟทองแดง -->
          <path d="${loopD}" fill="none" stroke="#334155" stroke-width="14" stroke-linejoin="round"/>
          <path d="${loopD}" fill="none" stroke="${ev.isFlowing ? '#F59E0B' : '#64748B'}" stroke-width="6" stroke-linejoin="round"/>
          <path d="${loopD}" fill="none" class="${flowCls}" stroke="#FEF08A" stroke-width="5" stroke-dasharray="10 14" stroke-linecap="round"/>

          <!-- หลอดไฟติดประจำบอร์ด (บนซ้าย) -->
          <g transform="translate(133, 46)">
            ${
              ev.bulbLevel >= 1
                ? `<circle cx="32" cy="28" r="44" fill="#FDE047" opacity="0.28"/>`
                : ''
            }
            <svg x="0" y="0" width="64" height="64" viewBox="0 0 64 64">${D.renderComponentSvg('bulb', { level: ev.bulbLevel })}</svg>
          </g>
          <text x="165" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#E2E8F0" font-family="Prompt,sans-serif">หลอดไฟ</text>
        </svg>
      `;
    }

    if (mission.id === 'series_battery') {
      const flowCls = ev.isFlowing
        ? ev.bulbLevel === 2
          ? 'cr-wire-flow is-flowing is-fast'
          : 'cr-wire-flow is-flowing'
        : 'cr-wire-flow';
      const loopD = 'M 100 84 H 540 V 245 H 100 Z';
      return `
        <svg viewBox="0 0 640 320" class="cr-board-svg" role="img" aria-label="บอร์ดต่อถ่านไฟฉายแบบอนุกรม">
          <defs>
            <pattern id="crGridPat2" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="640" height="320" rx="20" fill="#0F2942"/>
          <rect width="640" height="320" rx="20" fill="url(#crGridPat2)"/>

          <path d="${loopD}" fill="none" stroke="#334155" stroke-width="14" stroke-linejoin="round"/>
          <path d="${loopD}" fill="none" stroke="${ev.isFlowing ? '#F59E0B' : '#64748B'}" stroke-width="6" stroke-linejoin="round"/>
          <path d="${loopD}" fill="none" class="${flowCls}" stroke="#FEF08A" stroke-width="5" stroke-dasharray="10 14" stroke-linecap="round"/>

          <!-- หลอดไฟหลักตรงกลางด้านบน -->
          <g transform="translate(288, 44)">
            ${
              ev.bulbLevel === 2
                ? `<circle cx="32" cy="28" r="54" fill="#FDE047" opacity="0.38"/>`
                : ev.bulbLevel === 1
                ? `<circle cx="32" cy="28" r="34" fill="#FDE68A" opacity="0.22"/>`
                : ''
            }
            <svg x="0" y="0" width="64" height="64" viewBox="0 0 64 64">${D.renderComponentSvg('bulb', { level: ev.bulbLevel })}</svg>
          </g>

          <!-- มาตรวัดความสว่าง -->
          <g transform="translate(432, 34)">
            <rect x="0" y="0" width="166" height="46" rx="12" fill="rgba(15,23,42,0.75)" stroke="#38BDF8" stroke-width="2"/>
            <text x="83" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#BAE6FD" font-family="Prompt,sans-serif">ความสว่างของหลอดไฟ</text>
            <rect x="14" y="26" width="138" height="10" rx="5" fill="#334155"/>
            <rect x="14" y="26" width="${Math.round((ev.brightnessPct || 0) * 1.38)}" height="10" rx="5" fill="${ev.brightnessPct === 100 ? '#FDE047' : '#F59E0B'}"/>
          </g>

          <text x="320" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#FEF08A" font-family="Prompt,sans-serif">
            ${ev.brightnessPct === 100 ? 'สว่างจ้า 100% (3V)' : ev.brightnessPct === 50 ? 'สว่างหรี่ 50% (1.5V)' : 'หลอดไฟดับ (0%)'}
          </text>
        </svg>
      `;
    }

    /* Mission 3: parallel_house (วงจรขนาน 2 กิ่ง) */
    const branchTopD = 'M 108 248 V 74 H 510 V 248 H 108';
    const branchBotD = 'M 108 248 V 168 H 510 V 248 H 108';
    const livingCls = ev.livingLit ? 'cr-wire-flow is-flowing is-fast' : 'cr-wire-flow';
    const bedCls = ev.bedLit ? 'cr-wire-flow is-flowing is-fast' : 'cr-wire-flow';

    return `
      <svg viewBox="0 0 640 320" class="cr-board-svg" role="img" aria-label="บอร์ดต่อหลอดไฟแบบขนาน 2 ห้อง">
        <defs>
          <pattern id="crGridPat3" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="640" height="320" rx="20" fill="#0F2942"/>
        <rect width="640" height="320" rx="20" fill="url(#crGridPat3)"/>

        <!-- ป้ายแบ่งห้อง -->
        <rect x="172" y="28" width="296" height="84" rx="14" fill="${ev.livingLit ? 'rgba(253,224,71,0.14)' : 'rgba(255,255,255,0.04)'}" stroke="${ev.livingLit ? '#FDE047' : 'rgba(148,163,184,0.28)'}" stroke-width="2" stroke-dasharray="5 5"/>
        <text x="186" y="48" font-size="12" font-weight="700" fill="${ev.livingLit ? '#FEF08A' : '#94A3B8'}" font-family="Prompt,sans-serif">ห้องที่ 1: ห้องนั่งเล่น (กิ่งขนานบน)</text>

        <rect x="172" y="122" width="296" height="84" rx="14" fill="${ev.bedLit ? 'rgba(253,224,71,0.14)' : 'rgba(255,255,255,0.04)'}" stroke="${ev.bedLit ? '#FDE047' : 'rgba(148,163,184,0.28)'}" stroke-width="2" stroke-dasharray="5 5"/>
        <text x="186" y="142" font-size="12" font-weight="700" fill="${ev.bedLit ? '#FEF08A' : '#94A3B8'}" font-family="Prompt,sans-serif">ห้องที่ 2: ห้องนอน (กิ่งขนานล่าง)</text>

        <!-- เส้นสายไฟกิ่งบน -->
        <path d="${branchTopD}" fill="none" stroke="#334155" stroke-width="12" stroke-linejoin="round"/>
        <path d="${branchTopD}" fill="none" stroke="${ev.livingLit ? '#F59E0B' : '#64748B'}" stroke-width="5" stroke-linejoin="round"/>
        <path d="${branchTopD}" fill="none" class="${livingCls}" stroke="#FEF08A" stroke-width="4.5" stroke-dasharray="10 14" stroke-linecap="round"/>

        <!-- เส้นสายไฟกิ่งล่าง -->
        <path d="${branchBotD}" fill="none" stroke="#334155" stroke-width="12" stroke-linejoin="round"/>
        <path d="${branchBotD}" fill="none" stroke="${ev.bedLit ? '#F59E0B' : '#64748B'}" stroke-width="5" stroke-linejoin="round"/>
        <path d="${branchBotD}" fill="none" class="${bedCls}" stroke="#FEF08A" stroke-width="4.5" stroke-dasharray="10 14" stroke-linecap="round"/>

        <!-- แหล่งจ่ายไฟ 3V ด้านล่าง -->
        <g transform="translate(272, 224)">
          <svg x="0" y="0" width="96" height="48" viewBox="0 0 88 46">${D.renderComponentSvg('battery', { reversed: false })}</svg>
        </g>
        <text x="320" y="294" text-anchor="middle" font-size="12" font-weight="700" fill="#BAE6FD" font-family="Prompt,sans-serif">แหล่งจ่ายไฟบ้าน (3V)</text>
      </svg>
    `;
  }

  function renderCircuitStage(s) {
    const D = getData();
    const mission = D.circuitMissions[s.circuitIndex];
    const ev = evaluateCircuitMission(s);
    const isLastMission = s.circuitIndex + 1 >= D.circuitMissions.length;

    const slotsHtml = mission.slots.map((slot) => renderCircuitSlotOverlay(slot, s, mission, ev)).join('');

    const partsTrayHtml = mission.tray
      .map((partId) => {
        const part = D.circuitParts[partId];
        return `
          <button
            type="button"
            class="cr-part-card tone-${part.tone}"
            data-drag-item="${partId}"
            aria-label="วาง ${UI.escapeAttr(part.name)} ลงบนบอร์ด"
          >
            ${D.renderComponentSvg(partId)}
            <strong class="cr-part-name">${part.shortName}</strong>
            <span class="cr-part-tag">${part.tag}</span>
          </button>
        `;
      })
      .join('');

    let actionBtnsHtml = '';
    if (mission.id === 'closed_conductor') {
      const hasSwitch = s.circuitSlots.control === 'switch_part';
      actionBtnsHtml = `
        <button
          type="button"
          id="cr-switch-btn"
          class="tactile-btn ${s.switchClosed ? 'btn-green' : 'btn-gold'} cr-action-btn"
          data-action="cr-toggle-switch"
          ${hasSwitch ? '' : 'disabled'}
        >
          ${Art.icon('toggle_switch', 'svg-icon-sm')}
          <span>${s.switchClosed ? 'สวิตช์: เปิด (ON)' : 'สับสวิตช์เปิด (ON)'}</span>
        </button>
      `;
    } else if (mission.id === 'parallel_house') {
      actionBtnsHtml = `
        <button
          type="button"
          id="cr-burnout-btn"
          class="tactile-btn ${s.simulatedBurnout ? 'btn-green' : 'btn-gold'} cr-action-btn ${ev.status === 'ready_burnout' ? 'is-pulse-cta' : ''}"
          data-action="cr-simulate-burnout"
          ${ev.bothWired ? '' : 'disabled'}
        >
          ${Art.icon('bolt_circuit', 'svg-icon-sm')}
          <span>${s.simulatedBurnout ? 'ซ่อมหลอดห้อง 1 กลับคืน' : 'จำลองหลอดขาด! (ตัดห้อง 1)'}</span>
        </button>
      `;
    }

    const nextBtnHtml = ev.complete
      ? `
        <button
          type="button"
          id="cr-next-mission-btn"
          class="tactile-btn btn-green cr-action-btn is-pulse-cta"
          data-action="cr-next-mission"
        >
          ${Art.icon(isLastMission ? 'house_energy' : 'play_arrow', 'svg-icon-sm')}
          <span>${isLastMission ? 'ลุยช่วงที่ 3: บ้านนักสืบค่าไฟ!' : `ไปภารกิจถัดไป (${s.circuitIndex + 2}/${D.circuitMissions.length})`}</span>
          ${Art.icon('chevron_right', 'svg-icon-sm')}
        </button>
      `
      : '';

    const stageHtml = `
      <div class="cr-circuit-layout">
        <div class="cr-mission-banner tone-sky">
          <div class="cr-mission-top">
            <span class="cr-step-pill">ช่วง 2/3 • ${mission.stepLabel}</span>
            <span class="cr-hint-chip">${Art.icon('bulb_hint', 'svg-icon-xs')} <span>${mission.hint}</span></span>
          </div>
          <h2 class="cr-mission-title">${mission.title}</h2>
          <p class="cr-mission-goal">${mission.goal}</p>
        </div>

        <div class="cr-board-shell">
          <div class="cr-board-stage">
            ${renderCircuitSvgBoard(mission, s, ev)}
            <div class="cr-slots-layer">${slotsHtml}</div>
          </div>

          <div class="cr-board-footer">
            <div class="cr-status-box is-${ev.tone}" role="status">
              ${ev.tone === 'ok' ? Art.icon('check_circle', 'svg-icon-sm') : Art.icon('bulb_hint', 'svg-icon-sm')}
              <div>
                <strong>${s.circuitToast || ev.headline}</strong>
                <span>${ev.detail}</span>
              </div>
            </div>

            <div class="cr-board-actions">
              <button type="button" class="cr-mini-btn" data-action="cr-clear-board">
                ${Art.icon('refresh', 'svg-icon-xs')}
                <span>ล้างบอร์ด</span>
              </button>
              ${actionBtnsHtml}
              ${nextBtnHtml}
            </div>
          </div>
        </div>
      </div>
    `;

    const trayHtml = `
      <div class="cr-parts-tray">
        <div class="cr-tray-head">
          <span>กล่องอุปกรณ์ไฟฟ้า (แตะ 1 ที หรือลากวางลงช่อง)</span>
        </div>
        <div class="cr-parts-grid">${partsTrayHtml}</div>
      </div>
    `;

    return {
      shellType: 'interactive',
      unitNumber: 6,
      title: 'บอร์ดต่อวงจรไฟฟ้า',
      theme: 'sky',
      headerMetaHtml: `
        ${renderHelpButtonHtml()}
        <span class="cr-hud-chip">${Art.icon('lightbulb', 'svg-icon-xs')} <span>ช่วง 2/3 • ${mission.stepLabel}</span></span>
        <span class="cr-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score} คะแนน</span></span>
      `,
      stageHtml,
      trayHtml,
      speakPayload: `${mission.title} ${mission.goal}`
    };
  }

  /* ==================== STAGE 3: HOME ENERGY DETECTIVE RENDER ==================== */
  function countFixedIssues(s) {
    const D = getData();
    return D.houseStage.hotspots.filter((h) => h.isIssue && s.houseFixed[h.id]).length;
  }

  function totalIssueCount() {
    const D = getData();
    return D.houseStage.hotspots.filter((h) => h.isIssue).length;
  }

  function getMeterTone(val) {
    if (val >= 78) return 'danger';
    if (val >= 52) return 'warn';
    return 'safe';
  }

  function syncHouseMeterDom(rootEl, s) {
    if (!rootEl || !s || s.phase !== 'house') return;
    const pct = Math.min(100, Math.max(0, Math.round(s.houseMeter)));
    const tone = getMeterTone(pct);
    const fill = rootEl.querySelector('#cr-meter-fill');
    const num = rootEl.querySelector('#cr-meter-num');
    const card = rootEl.querySelector('.cr-meter-bar-card');
    if (fill) {
      fill.style.width = `${pct}%`;
      fill.className = `cr-meter-fill is-${tone}`;
    }
    if (num) num.textContent = `${pct}%`;
    if (card) {
      card.classList.remove('is-safe', 'is-warn', 'is-danger');
      card.classList.add(`is-${tone}`);
    }
  }

  function renderHouseStage(s) {
    const D = getData();
    const totalIssues = totalIssueCount();
    const fixedCount = countFixedIssues(s);
    const pct = Math.min(100, Math.max(0, Math.round(s.houseMeter)));
    const tone = getMeterTone(pct);
    const isSlow = s.houseSpeed === 'slow';

    const roomsHtml = D.houseStage.rooms
      .map((room) => {
        const items = D.houseStage.hotspots.filter((h) => h.room === room.id);
        const cardsHtml = items
          .map((h) => {
            const isFixed = Boolean(s.houseFixed[h.id]);
            const isSafeDecoy = !h.isIssue;
            const kindClass = isFixed ? 'is-fixed' : h.kind === 'hazard' ? 'is-hazard' : h.kind === 'waste' ? 'is-waste' : 'is-normal';
            const badgeText = isFixed
              ? h.statusFixed
              : isSafeDecoy
              ? h.statusBad
              : h.statusBad;

            return `
              <button
                type="button"
                id="cr-hs-${h.id}"
                class="cr-hs-card ${kindClass}"
                data-action="cr-tap-hotspot"
                data-hs-id="${h.id}"
                ${isFixed || s.houseEnded ? 'disabled' : ''}
                aria-label="${UI.escapeAttr(`${h.name} (${room.name})`)}"
              >
                ${
                  isFixed
                    ? `<span class="cr-hs-done-badge" aria-hidden="true">${checkMiniSvg()}</span>`
                    : ''
                }
                ${D.renderHotspotSvg(h.id, isFixed)}
                <strong class="cr-hs-name">${h.name}</strong>
                <span class="cr-hs-pill ${isFixed ? 'is-fixed' : h.kind === 'hazard' ? 'is-hazard' : h.kind === 'waste' ? 'is-waste' : 'is-normal'}">${badgeText}</span>
              </button>
            `;
          })
          .join('');

        return `
          <div class="cr-room-card tone-${room.tone}">
            <div class="cr-room-head">
              <span class="cr-room-name">${room.name}</span>
            </div>
            <div class="cr-room-items">${cardsHtml}</div>
          </div>
        `;
      })
      .join('');

    const stageHtml = `
      <div class="cr-house-wrap">
        <div class="cr-meter-bar-card is-${tone}">
          <div class="cr-meter-top">
            <div class="cr-meter-title">
              ${Art.icon('house_energy', 'svg-icon-sm')}
              <strong>มิเตอร์ไฟฟ้าบ้าน 4 ห้อง</strong>
              <span class="cr-meter-fixed-pill">แก้แล้ว ${fixedCount}/${totalIssues} จุด</span>
            </div>
            <strong id="cr-meter-num" class="cr-meter-num">${pct}%</strong>
          </div>
          <div class="cr-meter-track">
            <div id="cr-meter-fill" class="cr-meter-fill is-${tone}" style="width:${pct}%;"></div>
          </div>
          ${
            s.houseToast
              ? `
              <div class="cr-house-toast is-${s.houseToast.tone}" role="status">
                ${s.houseToast.tone === 'ok' ? Art.icon('check_circle', 'svg-icon-sm') : Art.icon('shield_alert', 'svg-icon-sm')}
                <div>
                  <strong>${s.houseToast.title}</strong>
                  <span>${s.houseToast.detail}</span>
                </div>
              </div>
            `
              : `
              <p class="cr-meter-sub">แตะปิดเครื่องใช้ไฟฟ้าที่เปิดทิ้งไว้ และแก้จุดเสี่ยงไฟฟ้าอันตรายให้ครบ ${totalIssues} จุดก่อนมิเตอร์พุ่งเต็ม 100%!</p>
            `
          }
        </div>

        <div class="cr-house-shell">
          <div class="cr-house-roof" aria-hidden="true">
            <span class="cr-roof-sign">บ้านนักสืบค่าไฟ • ช่วง 3/3</span>
          </div>
          <div class="cr-house-grid">${roomsHtml}</div>
        </div>
      </div>
    `;

    const trayHtml = s.houseEnded
      ? `
        <div class="cr-static-controls">
          <button type="button" id="cr-finish-unit-btn" class="tactile-btn btn-gold cr-big-cta is-pulse-cta" data-action="cr-finish-unit">
            ${Art.icon('trophy', 'svg-icon-sm')}
            <span>${s.houseOverloaded ? `มิเตอร์เต็มแล้ว! ดูสรุปผล (แก้ได้ ${fixedCount}/${totalIssues} จุด)` : 'กู้บ้านปลอดภัยครบ 6 จุด! ดูสรุปดาวเลย'}</span>
            ${Art.icon('chevron_right', 'svg-icon-sm')}
          </button>
        </div>
      `
      : '';

    return {
      shellType: 'interactive',
      unitNumber: 6,
      title: 'บ้านนักสืบค่าไฟ',
      theme: 'sky',
      headerMetaHtml: `
        ${renderHelpButtonHtml()}
        <button
          type="button"
          id="cr-speed-toggle"
          class="cr-topbar-toggle ${isSlow ? 'is-slow' : ''}"
          data-action="cr-toggle-speed"
          aria-pressed="${isSlow ? 'true' : 'false'}"
          title="สลับความเร็วการหมุนของมิเตอร์ไฟฟ้า"
        >
          ${Art.icon('clock_timer', 'svg-icon-xs')}
          <span>${isSlow ? 'ช้า (ห้องเรียน)' : 'ความเร็ว: ปกติ'}</span>
        </button>
        <span class="cr-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score} คะแนน</span></span>
      `,
      stageHtml,
      trayHtml,
      speakPayload: 'สำรวจบ้านทั้ง 4 ห้อง แตะแก้จุดสิ้นเปลืองไฟและจุดเสี่ยงอันตรายให้ครบ 6 จุดก่อนมิเตอร์เต็มนะ'
    };
  }

  /* ==================== IN-GAME SPOTLIGHT TOUR (REAL UI COACH MARKS) ==================== */
  function getActiveTourSteps(s) {
    return TOUR_STEPS[s.tourStage] || TOUR_STEPS.static;
  }

  function renderSpotlightTour(s) {
    const steps = getActiveTourSteps(s);
    const idx = Math.max(0, Math.min(steps.length - 1, s.tourStep || 0));
    const cur = steps[idx];
    const isLast = idx === steps.length - 1;
    const doneLabel = s.tourStage === 'house' ? 'เริ่มจับเวลา!' : 'เริ่มเล่นเลย!';
    const dotsHtml = steps
      .map((_, i) => `<span class="cr-tour-dot ${i === idx ? 'active' : ''}"></span>`)
      .join('');

    return `
      <div class="cr-tour-layer" role="dialog" aria-modal="true" aria-label="ทัวร์วิธีเล่นหน่วยที่ 6 บนหน้าจอจริง">
        <div id="cr-tour-spotlight" class="cr-tour-spotlight" aria-hidden="true"></div>
        <div id="cr-tour-popover" class="cr-tour-popover">
          <div class="cr-tour-head">
            <span class="cr-step-pill">วิธีเล่น ${idx + 1}/${steps.length}</span>
            <button
              type="button"
              id="cr-tour-skip-btn"
              class="cr-tour-skip-btn"
              data-action="cr-tour-close"
            >
              ข้าม
            </button>
          </div>
          <h3 class="cr-tour-title">${cur.title}</h3>
          <p class="cr-tour-desc">${cur.desc}</p>
          <div class="cr-tour-footer">
            <div class="cr-tour-dots" aria-hidden="true">${dotsHtml}</div>
            <div class="cr-tour-actions">
              ${
                idx > 0
                  ? `<button type="button" id="cr-tour-prev-btn" class="cr-mini-btn" data-action="cr-tour-prev">${Art.icon('back_arrow', 'svg-icon-xs')} <span>ย้อนกลับ</span></button>`
                  : ''
              }
              ${
                isLast
                  ? `<button type="button" id="cr-tour-done-btn" class="tactile-btn btn-green cr-tour-cta" data-action="cr-tour-close">${Art.icon('play_arrow', 'svg-icon-xs')} <span>${doneLabel}</span></button>`
                  : `<button type="button" id="cr-tour-next-btn" class="tactile-btn btn-gold cr-tour-cta" data-action="cr-tour-next"><span>ถัดไป</span> ${Art.icon('chevron_right', 'svg-icon-xs')}</button>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function positionTourSpotlight(root, s, allowScroll) {
    if (!root || !s || !s.tourActive) return;
    const steps = getActiveTourSteps(s);
    const cur = steps[Math.max(0, Math.min(steps.length - 1, s.tourStep || 0))];
    if (!cur) return;

    const spotEl = root.querySelector('#cr-tour-spotlight');
    const popEl = root.querySelector('#cr-tour-popover');
    const targetEl =
      root.querySelector(cur.selector) || (typeof document !== 'undefined' && document.querySelector(cur.selector));
    if (!spotEl || !popEl || !targetEl || typeof targetEl.getBoundingClientRect !== 'function') return;

    let rect = targetEl.getBoundingClientRect();
    const vw = window.innerWidth || 1024;
    const vh = window.innerHeight || 768;

    if (allowScroll && (rect.top < 14 || rect.bottom > vh - 14) && typeof targetEl.scrollIntoView === 'function') {
      targetEl.scrollIntoView({ behavior: 'auto', block: 'center' });
      rect = targetEl.getBoundingClientRect();
    }

    const pad = 6;
    const spotLeft = Math.max(4, rect.left - pad);
    const spotTop = Math.max(4, rect.top - pad);
    const spotW = Math.min(vw - 8, rect.width + pad * 2);
    const spotH = Math.min(vh - 8, rect.height + pad * 2);

    spotEl.style.left = `${spotLeft}px`;
    spotEl.style.top = `${spotTop}px`;
    spotEl.style.width = `${spotW}px`;
    spotEl.style.height = `${spotH}px`;

    const pw = popEl.offsetWidth || 320;
    const ph = popEl.offsetHeight || 185;
    const gap = 14;
    const margin = 12;

    const spaces = {
      right: vw - (spotLeft + spotW) - margin,
      left: spotLeft - margin,
      bottom: vh - (spotTop + spotH) - margin,
      top: spotTop - margin
    };

    const order =
      vw >= 820 ? [cur.preferSide || 'top', 'top', 'bottom', 'right', 'left'] : ['bottom', 'top', 'right', 'left'];

    let chosenSide = order.find((side) => {
      if (side === 'right' || side === 'left') return spaces[side] >= pw + gap;
      return spaces[side] >= ph + gap;
    });
    if (!chosenSide) {
      chosenSide = spaces.bottom >= spaces.top ? 'bottom' : 'top';
    }

    let popLeft = spotLeft + (spotW - pw) / 2;
    let popTop = spotTop + spotH + gap;

    if (chosenSide === 'right') {
      popLeft = spotLeft + spotW + gap;
      popTop = spotTop + (spotH - ph) / 2;
    } else if (chosenSide === 'left') {
      popLeft = spotLeft - pw - gap;
      popTop = spotTop + (spotH - ph) / 2;
    } else if (chosenSide === 'top') {
      popLeft = spotLeft + (spotW - pw) / 2;
      popTop = spotTop - ph - gap;
    }

    popLeft = Math.max(margin, Math.min(vw - pw - margin, popLeft));
    popTop = Math.max(margin, Math.min(vh - ph - margin, popTop));

    popEl.style.left = `${popLeft}px`;
    popEl.style.top = `${popTop}px`;
  }

  /* ==================== REGISTER UNIT 6 MODULE ==================== */
  window.ScienceGames.register({
    id: 'circuit-rescue',
    title: 'ช่างไฟจิ๋ว กู้เมืองมืด',
    artKey: 'lightbulb',
    uiIcon: 'lightbulb',
    accentTheme: 'sky',

    createSession() {
      const D = getData();
      const repels = UI.shuffle(D.staticLab.pairs.filter((p) => p.answer === 'repel'));
      const attracts = UI.shuffle(D.staticLab.pairs.filter((p) => p.answer === 'attract'));
      const pickedPairs = UI.shuffle([repels[0], attracts[0]]);

      return {
        phase: 'static', // 'static' | 'circuit' | 'house'
        tourActive: !hasSeenTour('static'),
        tourStage: 'static',
        tourStep: 0,

        /* Stage 1: Static Electricity */
        staticSub: 'rub', // 'rub' | 'pairs'
        balloonPos: { x: 356, y: 108 },
        isDraggingBalloon: false,
        rubDist: 0,
        rubProgress: 0,
        rubCount: 0,
        rubPulse: false,
        stuckScraps: [false, false, false, false],
        papersLifted: false,
        staticPairs: pickedPairs,
        staticPairIndex: 0,
        staticPairsCorrect: 0,
        pairResult: null,
        staticScore: 0,

        /* Stage 2: Circuit Builder */
        circuitIndex: 0,
        circuitSlots: {},
        switchClosed: false,
        batteryPolarity: { bat1: 1, bat2: 1 },
        bat2Initialized: false,
        simulatedBurnout: false,
        circuitDone: {},
        circuitMistakes: 0,
        circuitToast: null,
        circuitScore: 0,

        /* Stage 3: Home Energy Detective */
        houseMeter: D.houseStage.startMeter,
        houseSpeed: 'normal', // 'normal' | 'slow'
        houseFixed: {},
        houseMistakes: 0,
        houseEnded: false,
        houseOverloaded: false,
        houseToast: null,
        houseScore: 0,

        score: 0,
        teamScores: [0, 0],
        turnTeam: 0,
        _teardown: null
      };
    },

    render(ctx) {
      const s = ctx.session;
      let out;
      if (s.phase === 'static') out = renderStaticStage(s);
      else if (s.phase === 'circuit') out = renderCircuitStage(s);
      else out = renderHouseStage(s);

      if (s.tourActive) {
        out.stageHtml = `${out.stageHtml}${renderSpotlightTour(s)}`;
      }
      return out;
    },

    onMount(root, ctx) {
      const s = ctx.session;
      if (!s) return;

      /* ป้องกัน listener/RAF ซ้อนเมื่อ hub.js เรียก onMount ทุกครั้งที่ re-render */
      teardownActive(s);

      if (s.tourActive) {
        const steps = getActiveTourSteps(s);
        const onReposition = () => positionTourSpotlight(root, s, false);

        function handleTourKey(e) {
          if (!s.tourActive) return;
          if (e.key === 'Escape') {
            e.preventDefault();
            markTourSeen(s.tourStage);
            s.tourActive = false;
            ctx.render();
          } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
            e.preventDefault();
            if (s.tourStep + 1 < steps.length) {
              s.tourStep += 1;
              ctx.render();
            } else {
              markTourSeen(s.tourStage);
              s.tourActive = false;
              ctx.render();
            }
          } else if (e.key === 'ArrowLeft' && s.tourStep > 0) {
            e.preventDefault();
            s.tourStep -= 1;
            ctx.render();
          }
        }

        const rafPos = requestAnimationFrame(() => positionTourSpotlight(root, s, true));
        window.addEventListener('resize', onReposition);
        window.addEventListener('scroll', onReposition, { passive: true });
        window.addEventListener('keydown', handleTourKey);

        s._teardown = () => {
          cancelAnimationFrame(rafPos);
          window.removeEventListener('resize', onReposition);
          window.removeEventListener('scroll', onReposition);
          window.removeEventListener('keydown', handleTourKey);
        };
        ctx.registerCleanup(() => teardownActive(s));
        return;
      }

      if (s.phase === 'static' && s.staticSub === 'rub') {
        const svgEl = root.querySelector('#cr-static-svg');
        let activePointerId = null;
        let offsetX = 0;
        let offsetY = 0;
        let needsRenderOnRelease = false;

        function clientToSvg(clientX, clientY) {
          if (!svgEl || typeof svgEl.getBoundingClientRect !== 'function') {
            return { x: clientX, y: clientY };
          }
          const rect = svgEl.getBoundingClientRect();
          const w = rect.width || 560;
          const h = rect.height || 270;
          return {
            x: ((clientX - rect.left) / w) * 560,
            y: ((clientY - rect.top) / h) * 270
          };
        }

        function handlePointerDown(e) {
          const target = e.target && typeof e.target.closest === 'function' ? e.target.closest('[data-draggable-balloon]') : null;
          if (!target) return;
          e.preventDefault();
          const pt = clientToSvg(e.clientX, e.clientY);
          activePointerId = e.pointerId != null ? e.pointerId : 1;
          offsetX = s.balloonPos.x - pt.x;
          offsetY = s.balloonPos.y - pt.y;
          s.isDraggingBalloon = true;
          needsRenderOnRelease = false;
          if (svgEl && typeof svgEl.setPointerCapture === 'function' && e.pointerId != null) {
            try {
              svgEl.setPointerCapture(e.pointerId);
            } catch (_) {}
          }
          syncStaticLabDom(root, s);
        }

        function handlePointerMove(e) {
          if (!s.isDraggingBalloon) return;
          if (e.pointerId != null && activePointerId !== null && e.pointerId !== activePointerId) return;
          const pt = clientToSvg(e.clientX, e.clientY);
          const res = moveBalloonTo(pt.x + offsetX, pt.y + offsetY, root, ctx);
          if (res.stageChanged) {
            needsRenderOnRelease = true;
          }
        }

        function handlePointerUp(e) {
          if (!s.isDraggingBalloon) return;
          if (e.pointerId != null && activePointerId !== null && e.pointerId !== activePointerId) return;
          s.isDraggingBalloon = false;
          activePointerId = null;
          if (svgEl && typeof svgEl.releasePointerCapture === 'function' && e.pointerId != null) {
            try {
              svgEl.releasePointerCapture(e.pointerId);
            } catch (_) {}
          }
          syncStaticLabDom(root, s);
          if (needsRenderOnRelease) {
            needsRenderOnRelease = false;
            ctx.render();
          }
        }

        function handleBalloonKey(e) {
          if (s.phase !== 'static' || s.staticSub !== 'rub' || s.tourActive) return;
          let dx = 0;
          let dy = 0;
          if (e.key === 'ArrowLeft') dx = -24;
          else if (e.key === 'ArrowRight') dx = 24;
          else if (e.key === 'ArrowUp') dy = -24;
          else if (e.key === 'ArrowDown') dy = 24;
          else return;
          e.preventDefault();
          const res = moveBalloonTo(s.balloonPos.x + dx, s.balloonPos.y + dy, root, ctx);
          if (res.stageChanged) ctx.render();
        }

        if (svgEl) {
          svgEl.addEventListener('pointerdown', handlePointerDown);
        }
        window.addEventListener('pointermove', handlePointerMove);
        window.addEventListener('pointerup', handlePointerUp);
        window.addEventListener('pointercancel', handlePointerUp);
        window.addEventListener('keydown', handleBalloonKey);

        s._teardown = () => {
          if (svgEl) svgEl.removeEventListener('pointerdown', handlePointerDown);
          window.removeEventListener('pointermove', handlePointerMove);
          window.removeEventListener('pointerup', handlePointerUp);
          window.removeEventListener('pointercancel', handlePointerUp);
          window.removeEventListener('keydown', handleBalloonKey);
        };
        ctx.registerCleanup(() => teardownActive(s));
        return;
      }

      if (s.phase === 'circuit') {
        const dragCtrl = UI.createDragTapController(root, {
          itemSelector: '[data-drag-item]',
          zoneSelector: '[data-drop-zone]',
          /* แตะ 1 ที (<= 8px) -> วางลงช่องที่ตรงชนิดทันที */
          onSelect(itemId) {
            placePartOnCircuit(itemId, null, ctx);
          },
          /* ลากวาง (> 8px) -> วางลงช่องเป้าหมายที่ปล่อย */
          onDrop(itemId, zoneId) {
            placePartOnCircuit(itemId, zoneId, ctx);
          }
        });

        function handlePartKeyDown(e) {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          const card = e.target.closest('[data-drag-item]');
          if (!card || !root.contains(card)) return;
          e.preventDefault();
          placePartOnCircuit(card.getAttribute('data-drag-item'), null, ctx);
        }

        root.addEventListener('keydown', handlePartKeyDown);
        s._teardown = () => {
          dragCtrl.destroy();
          root.removeEventListener('keydown', handlePartKeyDown);
        };
        ctx.registerCleanup(() => teardownActive(s));
        return;
      }

      if (s.phase === 'house' && !s.houseEnded) {
        const D = getData();
        let rafId = null;
        let lastTs = performance.now();
        let warnTick = 0;

        function tick(now) {
          if (!ctx.isStillPlaying('circuit-rescue') || s.phase !== 'house' || s.houseEnded || s.tourActive) {
            return;
          }
          const dtSec = Math.min(0.1, Math.max(0, (now - lastTs) / 1000));
          lastTs = now;

          const activeLoad = D.houseStage.hotspots
            .filter((h) => h.isIssue && !s.houseFixed[h.id])
            .reduce((sum, h) => sum + h.load, 0);

          const speedMul = D.houseStage.speeds[s.houseSpeed] || 1.0;
          /* เมื่อยังไม่แก้เลย (load รวม 16.7): ใช้ ~42 วิในโหมดปกติ และ ~76 วิในโหมดช้า */
          s.houseMeter += activeLoad * 0.125 * speedMul * dtSec;

          if (s.houseMeter >= 80) {
            warnTick += dtSec;
            if (warnTick >= 1.2) {
              warnTick = 0;
              if (window.ScienceAudio && typeof window.ScienceAudio.playTickWarn === 'function') {
                window.ScienceAudio.playTickWarn();
              }
            }
          }

          if (s.houseMeter >= D.houseStage.maxMeter) {
            s.houseMeter = D.houseStage.maxMeter;
            s.houseEnded = true;
            s.houseOverloaded = true;
            s.houseToast = {
              tone: 'warn',
              title: 'มิเตอร์ไฟฟ้าพุ่งเต็ม 100% แล้ว!',
              detail: 'คราวหน้าลองกดโหมด "ช้า (ห้องเรียน)" หรือรีบปิดจุดที่กินไฟและอันตรายให้ไวขึ้นนะ!'
            };
            playSparkWarnSfx();
            syncHouseMeterDom(root, s);
            teardownActive(s);
            ctx.render();
            return;
          }

          syncHouseMeterDom(root, s);
          rafId = requestAnimationFrame(tick);
        }

        syncHouseMeterDom(root, s);
        rafId = requestAnimationFrame(tick);

        s._teardown = () => {
          if (rafId !== null) cancelAnimationFrame(rafId);
        };
        ctx.registerCleanup(() => teardownActive(s));
      }
    },

    handleAction(action, btn, ctx) {
      const s = ctx.session;
      const D = getData();
      if (!s) return false;

      /* ===== SPOTLIGHT TOUR ACTIONS ===== */
      if (action === 'cr-open-tour') {
        window.ScienceAudio.playClick();
        s.tourStage = s.phase;
        s.tourStep = 0;
        s.tourActive = true;
        ctx.render();
        return true;
      }

      if (action === 'cr-tour-next') {
        window.ScienceAudio.playClick();
        const steps = getActiveTourSteps(s);
        if (s.tourStep + 1 < steps.length) {
          s.tourStep += 1;
        } else {
          markTourSeen(s.tourStage);
          s.tourActive = false;
        }
        ctx.render();
        return true;
      }

      if (action === 'cr-tour-prev') {
        window.ScienceAudio.playClick();
        s.tourStep = Math.max(0, s.tourStep - 1);
        ctx.render();
        return true;
      }

      if (action === 'cr-tour-close') {
        window.ScienceAudio.playClick();
        markTourSeen(s.tourStage);
        s.tourActive = false;
        ctx.render();
        return true;
      }

      /* ===== STAGE 1: STATIC ELECTRICITY ACTIONS ===== */
      if (action === 'cr-rub-balloon') {
        if (s.phase !== 'static' || s.staticSub !== 'rub' || s.rubCount >= D.staticLab.chargeGoal) return true;
        s.rubCount += 1;
        s.rubProgress = Math.min(100, s.rubCount * 20);
        s.rubDist = Math.max(s.rubDist, (s.rubProgress / 100) * 300);
        s.rubPulse = !s.rubPulse;
        /* ขยับลูกโป่งมาถูสลับซ้าย-ขวาบนผ้าขนสัตว์ให้เห็นการถูจริง */
        s.balloonPos = { x: s.rubPulse ? 124 : 158, y: s.rubPulse ? 104 : 122 };
        playZapSfx();
        ctx.render();
        return true;
      }

      if (action === 'cr-attract-papers') {
        if (s.phase !== 'static' || s.staticSub !== 'rub' || s.rubCount < D.staticLab.chargeGoal || s.papersLifted) {
          return true;
        }
        s.balloonPos = { x: 366, y: 152 };
        s.stuckScraps = [true, true, true, true];
        s.papersLifted = true;
        s.staticScore += 20;
        s.score = s.staticScore + s.circuitScore + s.houseScore;
        playPowerUpSfx();
        ctx.render();
        return true;
      }

      if (action === 'cr-start-pairs') {
        if (s.phase !== 'static') return true;
        window.ScienceAudio.playClick();
        s.staticSub = 'pairs';
        s.staticPairIndex = 0;
        s.pairResult = null;
        ctx.render();
        return true;
      }

      if (action === 'cr-static-guess') {
        if (s.phase !== 'static' || s.staticSub !== 'pairs' || s.pairResult) return true;
        const guess = btn.getAttribute('data-guess');
        const pair = s.staticPairs[s.staticPairIndex];
        const correct = guess === pair.answer;
        s.pairResult = { guess, correct };
        if (correct) {
          s.staticPairsCorrect += 1;
          s.staticScore += 15;
          s.score = s.staticScore + s.circuitScore + s.houseScore;
          window.ScienceAudio.playCorrect();
        } else {
          window.ScienceAudio.playWrong();
        }
        ctx.render();
        return true;
      }

      if (action === 'cr-pair-next') {
        if (s.phase !== 'static' || s.staticSub !== 'pairs') return true;
        if (s.staticPairIndex + 1 < s.staticPairs.length) {
          window.ScienceAudio.playClick();
          s.staticPairIndex += 1;
          s.pairResult = null;
          ctx.render();
        } else {
          startCircuitPhase(ctx);
        }
        return true;
      }

      /* ===== STAGE 2: CIRCUIT BOARD ACTIONS ===== */
      if (action === 'cr-slot-tap') {
        removePartFromSlot(btn.getAttribute('data-slot-id'), ctx);
        return true;
      }

      if (action === 'cr-toggle-switch') {
        toggleCircuitSwitch(ctx);
        return true;
      }

      if (action === 'cr-flip-battery') {
        flipBatteryPolarity(btn.getAttribute('data-slot-id'), ctx);
        return true;
      }

      if (action === 'cr-simulate-burnout') {
        triggerBurnoutTest(ctx);
        return true;
      }

      if (action === 'cr-clear-board') {
        if (s.phase !== 'circuit') return true;
        window.ScienceAudio.playClick();
        s.circuitSlots = {};
        s.switchClosed = false;
        s.batteryPolarity = { bat1: 1, bat2: 1 };
        s.bat2Initialized = false;
        s.simulatedBurnout = false;
        s.circuitToast = null;
        ctx.render();
        return true;
      }

      if (action === 'cr-next-mission') {
        nextCircuitMission(ctx);
        return true;
      }

      /* ===== STAGE 3: HOME ENERGY DETECTIVE ACTIONS ===== */
      if (action === 'cr-toggle-speed') {
        window.ScienceAudio.playClick();
        s.houseSpeed = s.houseSpeed === 'slow' ? 'normal' : 'slow';
        const isSlow = s.houseSpeed === 'slow';
        btn.classList.toggle('is-slow', isSlow);
        btn.setAttribute('aria-pressed', isSlow ? 'true' : 'false');
        const lbl = btn.querySelector('span');
        if (lbl) lbl.textContent = isSlow ? 'ช้า (ห้องเรียน)' : 'ความเร็ว: ปกติ';
        return true;
      }

      if (action === 'cr-tap-hotspot') {
        if (s.phase !== 'house' || s.houseEnded) return true;
        const hsId = btn.getAttribute('data-hs-id');
        const hs = D.houseStage.hotspots.find((h) => h.id === hsId);
        if (!hs || s.houseFixed[hsId]) return true;

        if (!hs.isIssue) {
          /* กดโดนจุดปลอดภัยปกติ (ตัวหลอก) */
          s.houseMistakes += 1;
          s.houseToast = {
            tone: 'warn',
            title: `${hs.name} — ใช้งานปลอดภัยอยู่แล้ว!`,
            detail: hs.safeTip
          };
          window.ScienceAudio.playWrong();
          ctx.render();
          return true;
        }

        /* แก้จุดสิ้นเปลือง / อันตรายสำเร็จ */
        s.houseFixed[hsId] = true;
        s.houseMeter = Math.max(8, s.houseMeter - D.houseStage.fixDrop);
        s.houseScore += 15;
        s.score = s.staticScore + s.circuitScore + s.houseScore;
        s.houseToast = {
          tone: 'ok',
          title: `${hs.fixTitle} (+15 คะแนน)`,
          detail: hs.fixTip
        };

        const fixedCount = countFixedIssues(s);
        const totalIssues = totalIssueCount();
        if (fixedCount >= totalIssues) {
          s.houseEnded = true;
          s.houseOverloaded = false;
          s.houseScore += 10; // โบนัสกู้บ้านปลอดภัยครบ 100%
          s.score = s.staticScore + s.circuitScore + s.houseScore;
          playPowerUpSfx();
          teardownActive(s);
        } else {
          window.ScienceAudio.playCorrect();
        }

        ctx.render();
        return true;
      }

      if (action === 'cr-finish-unit') {
        teardownActive(s);
        ctx.finishGame();
        return true;
      }

      return false;
    },

    getSummary(session) {
      const D = getData();
      const staticAcc =
        ((session.papersLifted ? 1 : 0) + session.staticPairsCorrect) / (1 + session.staticPairs.length);

      const completedMissions = D.circuitMissions.filter((m) => session.circuitDone[m.id]).length;
      const circuitAcc = completedMissions / D.circuitMissions.length;

      const totalIssues = totalIssueCount();
      const fixedIssues = countFixedIssues(session);
      const housePenalty = Math.min(0.25, session.houseMistakes * 0.08);
      const houseAcc = Math.max(0, fixedIssues / totalIssues - housePenalty);

      const accuracy = Math.max(0, Math.min(1, staticAcc * 0.25 + circuitAcc * 0.4 + houseAcc * 0.35));

      return {
        accuracy,
        summaryText: `แรงไฟฟ้า ${session.staticPairsCorrect}/${session.staticPairs.length} • ต่อวงจร ${completedMissions}/${D.circuitMissions.length} ภารกิจ • แก้จุดไฟในบ้าน ${fixedIssues}/${totalIssues} จุด`
      };
    }
  });
})();
