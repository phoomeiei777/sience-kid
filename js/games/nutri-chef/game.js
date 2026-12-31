/* เกม ป.6 หน่วยที่ 1: เชฟโภชนาการ & ตะลุยทางเดินอาหาร (nutri-chef)
 * ช่วงที่ 1: สุ่มลูกค้า 1 วัย -> ประกอบจานจากวัตถุดิบแยกชนิด (Dual-Input Drag + Tap) -> กดเสิร์ฟครั้งเดียวตรวจ X/7 ช่อง
 * ช่วงที่ 2: แผนภาพ SVG ทางเดินอาหาร (ปาก -> กระเพาะอาหาร -> ลำไส้เล็ก) -> กดปล่อยน้ำย่อย 3 ชนิดให้ถูกอวัยวะและจังหวะ (6 ก้อน)
 */
(function () {
  const Art = window.ScienceArt;
  const UI = window.ScienceUI;
  const INTRO_DURATION_MS = 10000;
  let lastCustomerId = null;
  const TOUR_KEYS = {
    plate: 'nc_tour_plate_seen_v1',
    digest: 'nc_tour_digest_seen_v1'
  };

  /* ขั้นตอนทัวร์ไฮไลต์บนหน้าจอเกมจริง (ด่าน 1: 4 จุด / ด่าน 2: 2 จุด) */
  const TOUR_STEPS = {
    plate: [
      {
        selector: '.nc-dining-backdrop',
        preferSide: 'right',
        title: 'ดูลูกค้าและเป้าพลังงาน',
        desc: 'สังเกตวัยและช่วงพลังงานที่ลูกค้าต้องการ สีหน้าน้องจะเปลี่ยนตามอาหารที่เราจัดลงจานด้วยนะ!'
      },
      {
        selector: '.nc-picker-panel',
        preferSide: 'left',
        title: 'เลือกวัตถุดิบใส่จาน',
        desc: 'แตะ 1 ที (หรือลาก) เพื่อใส่วัตถุดิบลงจานทันที และกดแถบด้านบนเพื่อกรองหมวดหมู่ได้'
      },
      {
        selector: '.nc-gauges-panel',
        preferSide: 'top',
        title: 'ปรับหลอดให้เข้าโซนสีเขียว',
        desc: 'จัดอาหารให้หลอดพลังงานและสารอาหารทั้ง 6 หมู่เข้าอยู่ในช่วงสีเขียว ระวังอย่าให้ไขมันหรือพลังงานเกิน!'
      },
      {
        selector: '.nc-table-surface',
        preferSide: 'right',
        title: 'จัดจานแล้วกด "เสิร์ฟ!"',
        desc: 'แตะอาหารบนจานเพื่อเอาออกได้ พอมั่นใจแล้วกดปุ่ม "เสิร์ฟ!" เพื่อตรวจคะแนนและลุยต่อด่านที่ 2'
      }
    ],
    digest: [
      {
        selector: '.nc-body-col',
        preferSide: 'right',
        title: 'สังเกตทางเดินอาหารคนจริง',
        desc: 'ก้อนอาหารจากจานจะไหลลง ปาก → กระเพาะอาหาร → ลำไส้เล็ก รอจนอวัยวะเรืองแสงแล้วค่อยกด!'
      },
      {
        selector: '.nc-enzyme-bar',
        preferSide: 'top',
        title: 'กดปล่อยน้ำย่อยให้ตรงอวัยวะ',
        desc: 'กดปุ่มน้ำย่อย (หรือคีย์ 1/2/3): อะไมเลส = ปาก/ลำไส้เล็ก • เปปซิน = กระเพาะ/ลำไส้เล็ก • ลิเปส/น้ำดี = ลำไส้เล็ก'
      }
    ]
  };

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

  function renderHelpButtonHtml() {
    return `
      <button
        type="button"
        id="nc-help-btn"
        class="nc-topbar-toggle nc-help-btn"
        data-action="nc-open-tour"
        title="เปิดทัวร์วิธีเล่นบนหน้าจอนี้"
        aria-label="เปิดทัวร์วิธีเล่น"
      >
        ${helpIconSvg()}
        <span>วิธีเล่น</span>
      </button>
    `;
  }

  function getData() {
    return window.SCIENCE_DATA && window.SCIENCE_DATA.nutriChef;
  }

  function findIngredient(id) {
    const D = getData();
    return (D && D.ingredients.find((item) => item.id === id)) || null;
  }

  /* คำนวณสารอาหารรวมบนจานปัจจุบัน */
  function computeTotals(plateIds) {
    const totals = { kcal: 0, carb: 0, protein: 0, fat: 0, vitamin: 0, mineral: 0, water: 0 };
    plateIds.forEach((id) => {
      const item = findIngredient(id);
      if (!item) return;
      Object.keys(totals).forEach((k) => {
        totals[k] += Number(item.values[k]) || 0;
      });
    });
    return totals;
  }

  /* ประเมินสถานะแต่ละหลอด (low | ok | high) */
  function evaluateGauges(plateIds, customer) {
    const D = getData();
    const totals = computeTotals(plateIds);
    const items = D.nutrients.map((n) => {
      const val = totals[n.key] || 0;
      const [min, max] = customer.targets[n.key];
      let status = 'ok';
      if (val < min) status = 'low';
      else if (val > max) status = 'high';
      return {
        ...n,
        val,
        min,
        max,
        status,
        pct: Math.min(100, Math.round((val / n.scaleMax) * 100)),
        minPct: Math.min(100, Math.round((min / n.scaleMax) * 100)),
        maxPct: Math.min(100, Math.round((max / n.scaleMax) * 100))
      };
    });
    const matched = items.filter((g) => g.status === 'ok').length;
    return { totals, items, matched, totalCount: items.length };
  }

  /* แปลงเวลา t [0..1] เป็นสัดส่วนระยะทาง u [0..1] บนเส้นทางสรีระจริง */
  function mapTimeToPathFraction(t) {
    const map = getData().digestive.timeToPathMap;
    const clamped = Math.max(0, Math.min(1, t));
    for (let i = 0; i < map.length - 1; i++) {
      const a = map[i];
      const b = map[i + 1];
      if (clamped >= a.t && clamped <= b.t) {
        const span = b.t - a.t || 1;
        const local = (clamped - a.t) / span;
        return a.u + (b.u - a.u) * local;
      }
    }
    return clamped;
  }

  /* หาตำแหน่ง (x, y) บนเส้นทาง SVG จริงด้วย getPointAtLength() (พร้อม fallback เมื่อไม่มี DOM) */
  function sampleTrackPoint(t, pathEl) {
    const clamped = Math.max(0, Math.min(1, t));
    if (pathEl && typeof pathEl.getTotalLength === 'function') {
      const len = pathEl.getTotalLength();
      if (len > 0) {
        const u = mapTimeToPathFraction(clamped);
        const pt = pathEl.getPointAtLength(u * len);
        return { x: pt.x, y: pt.y };
      }
    }
    const pts = getData().digestive.trackPoints;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      if (clamped >= a.t && clamped <= b.t) {
        const span = b.t - a.t || 1;
        const local = (clamped - a.t) / span;
        return {
          x: a.x + (b.x - a.x) * local,
          y: a.y + (b.y - a.y) * local
        };
      }
    }
    const last = pts[pts.length - 1];
    return { x: last.x, y: last.y };
  }

  /* ตรวจสอบว่า t อยู่ในโซนอวัยวะใด */
  function getOrganAtProgress(t) {
    const organs = getData().digestive.organs;
    return organs.find((o) => t >= o.tMin && t <= o.tMax) || null;
  }

  /* ล้างทรัพยากรทั้งหมดของรอบปัจจุบันอย่างปลอดภัย (กัน listener รั่วจาก hub.js re-render) */
  function teardownActive(session) {
    if (!session) return;
    if (typeof session._teardown === 'function') {
      try {
        session._teardown();
      } catch (_) {}
      session._teardown = null;
    }
  }

  /* เพิ่มวัตถุดิบลงจาน (รองรับทั้งกด 1 ทีเข้าจานทันที และลากวาง) */
  function addIngredientToPlate(itemId, ctx) {
    const s = ctx.session;
    const D = getData();
    if (!s || s.phase !== 'plate') return;
    if (!findIngredient(itemId)) return;

    if (s.plate.length >= D.MAX_PLATE_ITEMS) {
      window.ScienceAudio.playWrong();
      s.lastAddedSlot = -1;
      s.plateFullPulse = true;
      ctx.render();
      return;
    }

    window.ScienceAudio.playClick();
    s.plate.push(itemId);
    s.lastAddedSlot = s.plate.length - 1;
    s.plateFullPulse = false;
    ctx.render();
  }

  function removeIngredientAt(idx, ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'plate') return;
    if (idx < 0 || idx >= s.plate.length) return;
    window.ScienceAudio.playClick();
    s.plate.splice(idx, 1);
    s.lastAddedSlot = -1;
    s.plateFullPulse = false;
    ctx.render();
  }

  /* ส่งจานครั้งเดียวต่อรอบ ประเมิน X/7 ช่องทันที */
  function servePlate(ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'plate' || s.plate.length === 0) return;

    const evalRes = evaluateGauges(s.plate, s.customer);
    s.plateEval = evalRes;
    s.plateMatched = evalRes.matched;
    s.plateScore = evalRes.matched * 10;
    s.score = s.plateScore;
    s.phase = 'plate-review';

    if (evalRes.matched >= 5) {
      window.ScienceAudio.playCorrect();
    } else {
      window.ScienceAudio.playClick();
    }

    ctx.render();
  }

  /* ดึงข้อมูลชื่อสารอาหารหลักและสารอาหารรองของก้อนอาหารสำหรับแสดงชัดๆ ในด่าน 2 */
  function getNutrientDisplay(key) {
    const D = getData();
    const found = D && D.nutrients.find((n) => n.key === key);
    return {
      key,
      label: found ? found.label : key,
      shortLabel: found ? found.shortLabel : key
    };
  }

  function getBolusNutrientBreakdown(bolus) {
    const primaryKey = bolus.primaryNutrient || bolus.nutrient;
    const rawSecondary = Array.isArray(bolus.secondaryNutrients) ? bolus.secondaryNutrients : [];
    const secondaryKeys = rawSecondary.filter((k) => k && k !== primaryKey);

    /* หากสารอาหารเป้าหมายที่กำลังย่อยเป็นสารอาหารรอง ให้ย้ายมาอยู่ตัวแรกของกลุ่มรองเพื่อให้เด็กเห็นชัดทันที */
    if (bolus.nutrient && bolus.nutrient !== primaryKey) {
      const idx = secondaryKeys.indexOf(bolus.nutrient);
      if (idx > 0) {
        secondaryKeys.splice(idx, 1);
        secondaryKeys.unshift(bolus.nutrient);
      } else if (idx === -1) {
        secondaryKeys.unshift(bolus.nutrient);
      }
    }

    return {
      primary: getNutrientDisplay(primaryKey),
      secondary: secondaryKeys.map(getNutrientDisplay),
      targetKey: bolus.nutrient,
      targetRole: primaryKey === bolus.nutrient ? 'primary' : 'secondary'
    };
  }

  function renderNutrientBreakdownHtml(bolus, opts = {}) {
    const compact = Boolean(opts.compact);
    const info = getBolusNutrientBreakdown(bolus);
    const maxSecondary = compact ? 3 : 4;
    const visibleSecondary = info.secondary.slice(0, maxSecondary);
    const extraCount = Math.max(0, info.secondary.length - visibleSecondary.length);

    const primaryIsTarget = info.primary.key === info.targetKey;
    const primaryChipHtml = `
      <span class="nc-nutri-tag tone-${info.primary.key} ${primaryIsTarget ? 'is-digest-target' : ''}">
        ${info.primary.label}
      </span>
    `;

    const secondaryChipsHtml = visibleSecondary.length
      ? visibleSecondary
          .map((item) => {
            const isTarget = item.key === info.targetKey;
            return `<span class="nc-nutri-tag tone-${item.key} ${isTarget ? 'is-digest-target' : ''}">${item.label}</span>`;
          })
          .join('') + (extraCount > 0 ? `<span class="nc-nutri-tag is-more">+${extraCount}</span>` : '')
      : `<span class="nc-nutri-tag is-none">ไม่มี</span>`;

    return `
      <div class="nc-nutri-breakdown ${compact ? 'is-compact' : ''}">
        <div class="nc-nutri-breakdown-row">
          <span class="nc-nutri-role-lbl is-primary">${compact ? 'หลัก:' : 'สารอาหารหลัก'}</span>
          <div class="nc-nutri-tags">${primaryChipHtml}</div>
        </div>
        <div class="nc-nutri-breakdown-row">
          <span class="nc-nutri-role-lbl is-secondary">${compact ? 'รอง:' : 'สารอาหารรอง'}</span>
          <div class="nc-nutri-tags">${secondaryChipsHtml}</div>
        </div>
      </div>
    `;
  }

  /* สร้างก้อนสารอาหาร 6 ก้อน (คาร์บ 2 / โปรตีน 2 / ไขมัน 2) จากวัตถุดิบที่เด็กเลือกจริงในด่าน 1 */
  function buildBolusesFromPlate(plateIds) {
    const D = getData();
    const defaults = D.digestive.boluses || [];
    const thresholds = {
      carb: { primary: 3, secondary: 1 },
      protein: { primary: 3, secondary: 1 },
      fat: { primary: 2, secondary: 1 }
    };

    const usedSlots = new Set();
    const result = [];

    ['carb', 'protein', 'fat'].forEach((nutrientKey) => {
      const templates = defaults.filter((b) => b.nutrient === nutrientKey);
      const th = thresholds[nutrientKey];

      const candidates = (plateIds || [])
        .map((id, idx) => ({ plateIdx: idx, item: findIngredient(id) }))
        .filter((entry) => entry.item && (entry.item.values[nutrientKey] || 0) >= th.secondary);

      templates.forEach((tpl, slotOrder) => {
        const sorted = [...candidates].sort((a, b) => {
          const aPrim = (a.item.values[nutrientKey] || 0) >= th.primary ? 1 : 0;
          const bPrim = (b.item.values[nutrientKey] || 0) >= th.primary ? 1 : 0;
          if (bPrim !== aPrim) return bPrim - aPrim;

          const aUnused = usedSlots.has(a.plateIdx) ? 0 : 1;
          const bUnused = usedSlots.has(b.plateIdx) ? 0 : 1;
          if (bUnused !== aUnused) return bUnused - aUnused;

          return (b.item.values[nutrientKey] || 0) - (a.item.values[nutrientKey] || 0);
        });

        const picked = sorted[0] || null;
        if (picked) {
          usedSlots.add(picked.plateIdx);
          result.push({
            ...tpl,
            id: `${tpl.id}_p${picked.plateIdx}_${slotOrder}`,
            sampleName: picked.item.name,
            primaryNutrient: picked.item.primaryNutrient || nutrientKey,
            secondaryNutrients: Array.isArray(picked.item.secondaryNutrients)
              ? [...picked.item.secondaryNutrients]
              : [],
            sourcePlateIdx: picked.plateIdx,
            sourceFoodId: picked.item.id,
            sourceFoodName: picked.item.name,
            sourceFoodSvg: picked.item.svg
          });
        } else {
          result.push({
            ...tpl,
            primaryNutrient: tpl.primaryNutrient || nutrientKey,
            secondaryNutrients: Array.isArray(tpl.secondaryNutrients) ? [...tpl.secondaryNutrients] : [],
            sourcePlateIdx: -1,
            sourceFoodId: null,
            sourceFoodName: null,
            sourceFoodSvg: null
          });
        }
      });
    });

    return UI.shuffle(result);
  }

  /* เริ่มช่วงที่ 2: ตะลุยทางเดินอาหาร */
  function startDigestPhase(ctx) {
    const s = ctx.session;
    if (!s) return;
    teardownActive(s);
    window.ScienceAudio.playClick();
    s.phase = 'digest';
    s.boluses = buildBolusesFromPlate(s.plate);
    s.digestedPlateIdxs = {};
    s.bolusIndex = 0;
    s.bolusProgress = 0;
    s.lastBolusPt = null;
    s.bolusState = 'intro'; // 'intro' (10s spotlight) | 'moving' | 'resolved'
    s.digestFeedback = null;
    s.tourStage = 'digest';
    s.tourStep = 0;
    s.tourActive = !hasSeenTour('digest');
    ctx.render();
  }

  /* ปล่อยก้อนอาหารปัจจุบันให้เริ่มไหลออกจากช่วงหยุดโชว์ก่อนเริ่ม */
  function releaseCurrentBolus(ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'digest' || s.bolusState !== 'intro') return;
    teardownActive(s);
    window.ScienceAudio.playClick();
    s.bolusState = 'moving';
    s.bolusProgress = 0;
    ctx.render();
  }

  /* อัปเดตตำแหน่งก้อนอาหารและไฮไลต์อวัยวะบน DOM โดยตรง (60fps ไม่เรียก ctx.render) */
  function syncDigestDom(rootEl, s) {
    if (!rootEl || !s || s.phase !== 'digest') return;
    const pathEl = rootEl.querySelector('#nc-digest-path');
    const bolusGroup = rootEl.querySelector('#nc-bolus-group');
    const pt = sampleTrackPoint(s.bolusProgress, pathEl);
    s.lastBolusPt = pt;
    if (bolusGroup) {
      bolusGroup.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
    }

    const activeOrgan = getOrganAtProgress(s.bolusProgress);
    const activeId = activeOrgan ? activeOrgan.id : '';

    rootEl.querySelectorAll('[data-organ-zone]').forEach((el) => {
      el.classList.toggle('is-zone-active', el.getAttribute('data-organ-zone') === activeId);
    });

    const locBadge = rootEl.querySelector('#nc-organ-live-label');
    if (locBadge) {
      locBadge.textContent = activeOrgan ? `กำลังผ่าน: ${activeOrgan.label}` : 'กำลังไหลผ่านหลอดอาหาร...';
      locBadge.classList.toggle('is-in-zone', Boolean(activeOrgan));
    }
  }

  /* ประเมินการกดปุ่มน้ำย่อย หรือกรณีปล่อยก้อนหลุดปลายท่อ */
  function resolveBolus(enzymeId, ctx, rootEl) {
    const s = ctx.session;
    if (!s || s.phase !== 'digest' || s.bolusState !== 'moving') return;

    const bolus = s.boluses[s.bolusIndex];
    const activeOrgan = getOrganAtProgress(s.bolusProgress);
    const D = getData();
    const enzyme = D.digestive.enzymes.find((e) => e.id === enzymeId);
    const pathEl = rootEl ? rootEl.querySelector('#nc-digest-path') : null;
    const hitPt = sampleTrackPoint(s.bolusProgress, pathEl);
    s.lastBolusPt = hitPt;

    s.bolusState = 'resolved';

    let isCorrect = false;
    let headline = '';
    let detail = '';
    let gainedPts = 0;

    if (!enzymeId) {
      s.digestCombo = 0;
      window.ScienceAudio.playWrong();
      headline = 'เลยลำไส้เล็กไปแล้ว!';
      detail = bolus.missTip;
    } else if (
      enzyme &&
      enzyme.id === bolus.nutrient &&
      activeOrgan &&
      bolus.validOrgans.includes(activeOrgan.id)
    ) {
      isCorrect = true;
      s.digestCorrect += 1;
      s.digestCombo += 1;
      s.maxCombo = Math.max(s.maxCombo, s.digestCombo);
      if (bolus.sourcePlateIdx >= 0) {
        s.digestedPlateIdxs = s.digestedPlateIdxs || {};
        s.digestedPlateIdxs[bolus.sourcePlateIdx] = true;
      }
      gainedPts = 15 + Math.min(15, (s.digestCombo - 1) * 5);
      s.lastHitPoints = gainedPts;
      s.digestScore += gainedPts;
      s.score = s.plateScore + s.digestScore;
      window.ScienceAudio.playCorrect();
      headline = `ย่อย${bolus.label}ที่${activeOrgan.label}สำเร็จ!`;
      detail = bolus.okByOrgan[activeOrgan.id] || 'ปล่อยน้ำย่อยตรงอวัยวะและจังหวะพอดี!';
    } else {
      s.digestCombo = 0;
      window.ScienceAudio.playWrong();
      if (!activeOrgan) {
        headline = 'ยังไม่เข้าเขตอวัยวะย่อยอาหาร!';
        detail = 'รอให้ก้อนอาหารไหลเข้าปาก กระเพาะอาหาร หรือลำไส้เล็กก่อนกดนะ';
      } else if (enzyme && enzyme.id !== bolus.nutrient) {
        headline = `น้ำย่อยไม่ตรงชนิด! (ก้อนนี้คือ${bolus.label})`;
        detail = bolus.missTip;
      } else {
        headline = `${bolus.label}ยังไม่ย่อยที่${activeOrgan.label}!`;
        detail = bolus.missTip;
      }
    }

    s.digestFeedback = {
      isCorrect,
      headline,
      detail,
      gainedPts,
      organId: activeOrgan ? activeOrgan.id : '',
      hitPt
    };

    const delayMs = isCorrect ? 1200 : 1500;
    const stepIndex = s.bolusIndex;

    /* อัปเดตผลลัพธ์ขึ้นจอแล้วหน่วงก่อนปล่อยก้อนถัดไป */
    teardownActive(s);
    ctx.render();

    const timer = setTimeout(() => {
      if (!ctx.isStillPlaying('nutri-chef') || s.phase !== 'digest') return;
      if (s.bolusIndex !== stepIndex) return;

      if (s.bolusIndex + 1 >= s.boluses.length) {
        teardownActive(s);
        ctx.finishGame();
        return;
      }

      s.bolusIndex += 1;
      s.bolusProgress = 0;
      s.lastBolusPt = null;
      s.bolusState = 'intro';
      s.digestFeedback = null;
      ctx.render();
    }, delayMs);

    s._teardown = () => clearTimeout(timer);
    ctx.registerCleanup(() => teardownActive(s));
  }

  /* ==================== RENDER STAGE 1: PLATE BUILDER ==================== */
  function renderGaugeItem(g, isEnergy) {
    const stateLabel = g.status === 'ok' ? 'พอดี!' : g.status === 'low' ? 'ยังน้อย' : 'เกินเป้า';
    const rangeText = g.key === 'kcal' ? `${g.min}–${g.max} kcal` : `${g.min}–${g.max}`;
    const zoneWidth = Math.max(8, g.maxPct - g.minPct);

    return `
      <div class="nc-gauge-row is-${g.status} ${isEnergy ? 'nc-gauge-energy' : ''}">
        <div class="nc-gauge-head">
          <span class="nc-gauge-label">${g.label}</span>
          <span class="nc-gauge-nums">
            <strong>${g.val}</strong>
            <small>(${rangeText})</small>
            <span class="nc-gauge-pill is-${g.status}">${stateLabel}</span>
          </span>
        </div>
        <div class="nc-gauge-track">
          <div class="nc-gauge-zone" style="left:${g.minPct}%; width:${zoneWidth}%;" title="โซนเป้าหมายสีเขียว"></div>
          <div class="nc-gauge-fill is-${g.status}" style="width:${g.pct}%; --bar-color:${g.color};"></div>
        </div>
      </div>
    `;
  }

  /* คำนวณสีหน้าของลูกค้าแบบเรียลไทม์ตามสถานะจาน */
  function getCustomerMood(plateLen, evalRes) {
    if (evalRes.matched === evalRes.totalCount) return 'starry';
    if (evalRes.items.some((g) => g.status === 'high')) return 'worried';
    if (plateLen === 0) return 'waiting';
    return 'happy';
  }

  function renderPlateStage(s) {
    const D = getData();
    const evalRes = evaluateGauges(s.plate, s.customer);
    const mood = getCustomerMood(s.plate.length, evalRes);
    const [kcalMin, kcalMax] = s.customer.targets.kcal;

    const focusIconsHtml = (s.customer.focusKeys || [])
      .map((key) => {
        const meta = D.nutrients.find((n) => n.key === key);
        if (!meta) return '';
        return `
          <span class="nc-speech-focus-chip" title="${UI.escapeAttr(meta.label)}">
            ${meta.iconSvg || ''}
            <span>${meta.shortLabel}</span>
          </span>
        `;
      })
      .join('');

    /* นับจำนวนวัตถุดิบแต่ละชนิดที่อยู่บนจานเพื่อแสดงป้าย ×1, ×2 */
    const plateCounts = {};
    s.plate.forEach((id) => {
      plateCounts[id] = (plateCounts[id] || 0) + 1;
    });

    const plateSlotsHtml = Array.from({ length: D.MAX_PLATE_ITEMS }, (_, idx) => {
      const itemId = s.plate[idx];
      if (!itemId) {
        return `<div class="nc-plate-slot is-empty" aria-hidden="true"><span>+</span></div>`;
      }
      const item = findIngredient(itemId);
      const popCls = idx === s.lastAddedSlot ? 'is-just-added' : '';
      return `
        <button
          type="button"
          class="nc-plate-slot is-filled ${popCls}"
          data-action="nc-remove-item"
          data-slot-idx="${idx}"
          title="แตะเพื่อเอา ${UI.escapeAttr(item.name)} ออกจากจาน"
          aria-label="เอา ${UI.escapeAttr(item.name)} ออกจากจาน"
        >
          <span class="nc-slot-remove" aria-hidden="true">×</span>
          ${item.svg}
          <span class="nc-slot-name">${item.name}</span>
        </button>
      `;
    }).join('');

    const visibleIngredients =
      s.activeCategory === 'all'
        ? D.ingredients
        : D.ingredients.filter((item) => item.category === s.activeCategory);

    const filterPillsHtml = (D.ingredientCategories || [])
      .map(
        (cat) => `
        <button
          type="button"
          class="nc-filter-pill ${s.activeCategory === cat.id ? 'active' : ''}"
          data-action="nc-filter-cat"
          data-cat="${cat.id}"
          aria-pressed="${s.activeCategory === cat.id ? 'true' : 'false'}"
        >
          ${cat.label}
        </button>
      `
      )
      .join('');

    const ingredientsHtml = visibleIngredients
      .map((item) => {
        const count = plateCounts[item.id] || 0;
        const boostHtml = (item.boostTags || [])
          .slice(0, 2)
          .map((tag) => `<span class="nc-boost-chip tone-${item.groupTheme}">${tag}</span>`)
          .join('');
        return `
          <button
            type="button"
            class="nc-food-card tone-${item.groupTheme} ${count > 0 ? 'has-on-plate' : ''}"
            data-drag-item="${item.id}"
            aria-label="ใส่ ${UI.escapeAttr(item.name)} ลงจาน (${item.values.kcal} kcal)"
          >
            ${count > 0 ? `<span class="nc-count-badge" aria-label="อยู่บนจาน ${count} ชิ้น">×${count}</span>` : ''}
            ${item.svg}
            <strong class="nc-food-name">${item.name}</strong>
            <div class="nc-boost-row">${boostHtml}</div>
            <span class="nc-food-kcal">${item.values.kcal} kcal</span>
          </button>
        `;
      })
      .join('');

    const energyGauge = evalRes.items.find((g) => g.key === 'kcal');
    const nutrientGauges = evalRes.items.filter((g) => g.key !== 'kcal');
    const isPerfectPlate = evalRes.matched === 7;

    const stageHtml = `
      <div class="nc-plate-layout">
        <div class="nc-plate-col">
          <div class="nc-dining-card tone-${s.customer.theme}">
            <div class="nc-dining-backdrop">
              <div class="nc-character-stage">
                <div class="nc-char-frame">
                  ${D.renderCustomerSvg(s.customer.id, mood)}
                </div>
                <div class="nc-speech-bubble">
                  <div class="nc-speech-head">
                    <span class="nc-role-chip tone-${s.customer.theme}">${s.customer.role}</span>
                    <strong class="nc-speech-name">${s.customer.name}</strong>
                  </div>
                  <div class="nc-speech-kcal">เป้า ${kcalMin}–${kcalMax} kcal</div>
                  <div class="nc-speech-icons">${focusIconsHtml}</div>
                </div>
              </div>
            </div>

            <div
              class="nc-table-surface ${s.plateFullPulse ? 'is-plate-full' : ''}"
              data-drop-zone="plate"
              aria-label="จานอาหารบนโต๊ะสำหรับวางวัตถุดิบ"
            >
              <div class="nc-table-plate-row">
                <svg viewBox="0 0 24 88" class="nc-cutlery-svg" aria-hidden="true">
                  <path d="M8 8v22a4 4 0 0 0 8 0V8M12 8v72" fill="none" stroke="#94A3B8" stroke-width="2.6" stroke-linecap="round"/>
                </svg>
                <div class="nc-plate-ring">
                  <div class="nc-plate-grid">${plateSlotsHtml}</div>
                </div>
                <svg viewBox="0 0 24 88" class="nc-cutlery-svg" aria-hidden="true">
                  <path d="M14 8c-5 2-6 12-6 26h6v46" fill="none" stroke="#94A3B8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>

              <div class="nc-plate-meta">
                <span class="nc-plate-count-pill ${s.plate.length >= D.MAX_PLATE_ITEMS ? 'is-full' : ''}">
                  บนจาน <strong>${s.plate.length}/${D.MAX_PLATE_ITEMS}</strong>
                </span>
                <span class="nc-plate-tap-hint">แตะอาหารบนจานเพื่อเอาออก</span>
              </div>

              <div class="nc-plate-actions">
                <button
                  type="button"
                  class="nc-mini-btn"
                  data-action="nc-clear-plate"
                  ${s.plate.length === 0 ? 'disabled' : ''}
                >
                  ${Art.icon('refresh', 'svg-icon-xs')}
                  <span>ล้างจาน</span>
                </button>
                <button
                  type="button"
                  id="nc-serve-btn"
                  class="tactile-btn btn-green nc-serve-btn ${isPerfectPlate ? 'is-ready-perfect' : ''}"
                  data-action="nc-serve"
                  ${s.plate.length === 0 ? 'disabled' : ''}
                >
                  ${Art.icon('check_circle', 'svg-icon-sm')}
                  <span>เสิร์ฟ! (${evalRes.matched}/7)</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="nc-picker-panel">
          <div class="nc-picker-head">
            <div class="nc-filter-bar" role="tablist" aria-label="กรองหมวดวัตถุดิบ">
              ${filterPillsHtml}
            </div>
          </div>
          <div class="nc-ingredients-grid">
            ${ingredientsHtml}
          </div>
        </div>
      </div>
    `;

    const trayHtml = `
      <div class="nc-gauges-panel nc-gauges-bottom">
        <div class="nc-gauges-title">
          <span>หลอดพลังงาน & สารอาหาร 6 หมู่</span>
          <span class="nc-matched-pill ${isPerfectPlate ? 'is-perfect' : ''}">เข้าโซนเขียว ${evalRes.matched}/7</span>
        </div>
        ${energyGauge ? renderGaugeItem(energyGauge, true) : ''}
        <div class="nc-nutrients-grid">
          ${nutrientGauges.map((g) => renderGaugeItem(g, false)).join('')}
        </div>
      </div>
    `;

    return {
      shellType: 'interactive',
      unitNumber: 1,
      title: 'เชฟโภชนาการ',
      theme: 'coral',
      headerMetaHtml: `
        ${renderHelpButtonHtml()}
        <span class="nc-hud-chip">${Art.icon('utensils', 'svg-icon-xs')} <span>ช่วง 1/2</span></span>
        <span class="nc-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${evalRes.matched}/7 ช่อง</span></span>
      `,
      stageHtml,
      trayHtml,
      speakPayload: s.customer.speechHint
    };
  }

  /* ==================== RENDER STAGE 1 REVIEW (TEXT-LESS CARDS) ==================== */
  function renderPlateReviewStage(s) {
    const ev = s.plateEval || evaluateGauges(s.plate, s.customer);
    const energy = ev.items.find((g) => g.key === 'kcal');
    const sixNutrients = ev.items.filter((g) => g.key !== 'kcal');

    function statusMeta(g) {
      if (g.status === 'ok') {
        return { pill: 'พอดี', tip: g.shortOk || 'พอดีแล้ว!', icon: Art.icon('check_circle', 'svg-icon-xs') };
      }
      if (g.status === 'low') {
        return { pill: 'ขาด', tip: g.shortLow || 'เพิ่มอีกนิด', icon: Art.icon('bulb_hint', 'svg-icon-xs') };
      }
      return { pill: 'เกิน', tip: g.shortHigh || 'ลดลงหน่อย', icon: Art.icon('cross_shield', 'svg-icon-xs') };
    }

    const energyMeta = energy ? statusMeta(energy) : null;
    const energyCardHtml = energy
      ? `
      <div class="nc-review-energy-card is-${energy.status}">
        <div class="nc-review-energy-left">
          <span class="nc-review-icon-box">${energy.iconSvg || ''}</span>
          <div>
            <strong class="nc-review-card-name">${energy.label}</strong>
            <span class="nc-review-card-val">${energy.val} <small>/ ${energy.min}–${energy.max} kcal</small></span>
          </div>
        </div>
        <div class="nc-review-energy-right">
          <span class="nc-review-status-pill is-${energy.status}">${energyMeta.icon} <span>${energyMeta.pill}</span></span>
          <span class="nc-review-short-tip is-${energy.status}">${energyMeta.tip}</span>
        </div>
      </div>
    `
      : '';

    const nutrientCardsHtml = sixNutrients
      .map((g) => {
        const m = statusMeta(g);
        return `
          <div class="nc-review-nutri-card is-${g.status}">
            <div class="nc-review-card-top">
              <span class="nc-review-icon-box">${g.iconSvg || ''}</span>
              <span class="nc-review-status-pill is-${g.status}">${m.icon} <span>${m.pill}</span></span>
            </div>
            <strong class="nc-review-card-name">${g.label}</strong>
            <span class="nc-review-card-val">${g.val} <small>/ ${g.min}–${g.max}</small></span>
            <span class="nc-review-short-tip is-${g.status}">${m.tip}</span>
          </div>
        `;
      })
      .join('');

    const stageHtml = `
      <div class="nc-review-card">
        <div class="nc-review-hero-minimal">
          <div class="nc-review-who">
            <div class="nc-review-avatar-box">
              ${getData().renderCustomerSvg(s.customer.id, ev.matched >= 6 ? 'starry' : ev.matched >= 4 ? 'happy' : 'worried')}
            </div>
            <div>
              <span class="nc-role-chip tone-${s.customer.theme}">${s.customer.role}</span>
              <h2 class="nc-review-name">${s.customer.name}</h2>
            </div>
          </div>

          <div class="nc-review-score-badges">
            <span class="nc-score-badge ${ev.matched === 7 ? 'is-perfect' : ''}">
              ${Art.icon('check_circle', 'svg-icon-sm')}
              <span>${ev.matched}/7 ช่อง</span>
            </span>
            <span class="nc-score-badge is-pts">
              ${Art.icon('star_gold', 'svg-icon-sm')}
              <span>+${s.plateScore} คะแนน</span>
            </span>
          </div>
        </div>

        ${energyCardHtml}

        <div class="nc-review-cards-grid">
          ${nutrientCardsHtml}
        </div>

        <div class="nc-review-next">
          <button type="button" id="nc-next-digest-btn" class="tactile-btn btn-gold" data-action="nc-start-digest">
            ${Art.icon('stomach', 'svg-icon-sm')}
            <span>ลุยต่อ: ตะลุยทางเดินอาหาร</span>
            ${Art.icon('chevron_right', 'svg-icon-sm')}
          </button>
        </div>
      </div>
    `;

    return {
      shellType: 'interactive',
      unitNumber: 1,
      title: 'สรุปผลจัดจาน',
      theme: 'coral',
      headerMetaHtml: `
        <span class="nc-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score} คะแนน</span></span>
      `,
      stageHtml,
      trayHtml: '',
      speakPayload: `จัดจานเข้าเป้า ${ev.matched} จาก 7 ช่อง ได้ ${s.plateScore} คะแนน ต่อไปลุยทางเดินอาหารกันเลย`
    };
  }

  /* ==================== RENDER STAGE 2: ANATOMICAL DIGESTIVE TRACK ==================== */
  function renderDigestStage(s) {
    const D = getData();
    const bolus = s.boluses[s.bolusIndex];
    const pt = s.lastBolusPt && s.bolusState === 'resolved' ? s.lastBolusPt : sampleTrackPoint(s.bolusProgress, null);
    const activeOrgan = getOrganAtProgress(s.bolusProgress);
    const isSlow = s.digestSpeed === 'slow';
    const isPerfect = Boolean(s.digestFeedback && s.digestFeedback.isCorrect);
    const hitOrganId = isPerfect ? s.digestFeedback.organId : '';
    const bolusSvgInner = D.digestive.bolusArt[bolus.nutrient] || D.digestive.bolusArt.carb;

    const calloutsHtml = D.digestive.organs
      .map((org) => {
        const isActive = activeOrgan && activeOrgan.id === org.id;
        const isHit = hitOrganId === org.id;
        const showHint = s.showDigestHints || isHit;
        return `
          <div
            class="nc-callout-card organ-${org.id} ${isActive ? 'is-zone-active' : ''} ${isHit ? 'is-hit-glow' : ''} ${showHint ? 'is-hint-open' : ''}"
            data-organ-zone="${org.id}"
          >
            <div class="nc-callout-text">
              <strong class="nc-callout-title">${org.num}. ${org.label}</strong>
              <span class="nc-callout-en">(${org.enLabel})</span>
              <span class="nc-callout-hint">${org.hintText}</span>
            </div>
            <span class="nc-callout-badge tone-${org.badgeTheme}">${org.iconSvg}</span>
          </div>
        `;
      })
      .join('');

    const perfectBurstHtml = isPerfect
      ? `
        <g id="nc-perfect-burst" class="nc-perfect-burst" transform="translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})">
          <circle r="34" fill="#FDE047" opacity="0.32"/>
          <path d="M0 -38 L6 -16 L28 -24 L14 -6 L36 0 L14 6 L28 24 L6 16 L0 38 L-6 16 L-28 24 L-14 6 L-36 0 L-14 -6 L-28 -24 L-6 -16 Z" fill="#FDE047" stroke="#FFFFFF" stroke-width="2"/>
          <text y="-28" text-anchor="middle" class="nc-perfect-svg-txt">PERFECT!</text>
        </g>
      `
      : '';

    const incomingSvgHtml = bolus.sourceFoodSvg
      ? bolus.sourceFoodSvg
      : `<svg viewBox="-22 -22 44 44" class="nc-bolus-mini-svg" aria-hidden="true">${bolusSvgInner}</svg>`;

    const mealChipsHtml = (s.plate || [])
      .map((itemId, idx) => {
        const item = findIngredient(itemId);
        if (!item) return '';
        const isCurrent = bolus.sourcePlateIdx === idx;
        const isDone = Boolean(s.digestedPlateIdxs && s.digestedPlateIdxs[idx]);
        const isDirectAbsorb =
          (item.values.carb || 0) === 0 &&
          (item.values.protein || 0) === 0 &&
          (item.values.fat || 0) === 0;
        const stateTitle = isCurrent
          ? `${item.name} (กำลังไหลเข้าสู่ทางเดินอาหาร)`
          : isDone
          ? `${item.name} (ย่อยแล้ว)`
          : isDirectAbsorb
          ? `${item.name} (ดูดซึมได้เลยไม่ต้องย่อย)`
          : item.name;

        return `
          <div
            class="nc-meal-chip ${isCurrent ? 'is-active-food' : ''} ${isDone ? 'is-done-food' : ''} ${isDirectAbsorb ? 'is-absorb-food' : ''}"
            title="${UI.escapeAttr(stateTitle)}"
          >
            ${isDone ? `<span class="nc-meal-done-dot" aria-hidden="true"><svg viewBox="0 0 12 12" width="9" height="9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.2 6.2 4.8 8.8 9.8 3.2"/></svg></span>` : ''}
            ${item.svg}
            <span class="nc-meal-chip-name">${item.name}</span>
          </div>
        `;
      })
      .join('');

    const breakdown = getBolusNutrientBreakdown(bolus);
    const targetRoleThai = breakdown.targetRole === 'primary' ? 'สารอาหารหลัก' : 'สารอาหารรอง';

    const comboPanelHtml = `
      <div class="nc-combo-col">
        <div class="nc-combo-box ${s.digestCombo >= 2 ? 'is-hot' : ''} ${isPerfect ? 'is-pop' : ''}">
          <span class="nc-combo-label">COMBO</span>
          <strong class="nc-combo-num">x${s.digestCombo}</strong>
          ${
            isPerfect && s.digestFeedback.gainedPts
              ? `<span class="nc-combo-pts">+${s.digestFeedback.gainedPts} PTS</span>`
              : `<span class="nc-combo-pts is-muted">ก้อน ${s.bolusIndex + 1}/${s.boluses.length}</span>`
          }
        </div>

        <div class="nc-incoming-card tone-${bolus.nutrient}">
          <div class="nc-incoming-top">
            <div class="nc-incoming-icon">${incomingSvgHtml}</div>
            <div class="nc-incoming-info">
              <span class="nc-incoming-kicker">กำลังมา • ก้อน ${s.bolusIndex + 1}/${s.boluses.length}</span>
              <strong class="nc-incoming-food">${bolus.sourceFoodName || bolus.sampleName}</strong>
              <span class="nc-incoming-target tone-${bolus.nutrient}">ก้อนนี้ย่อย: ${bolus.label}</span>
            </div>
          </div>
          ${renderNutrientBreakdownHtml(bolus, { compact: true })}
        </div>

        ${
          s.plate && s.plate.length
            ? `
            <div class="nc-meal-queue-card">
              <div class="nc-meal-queue-head">
                <span>อาหารจากด่าน 1</span>
                <small>${s.plate.length} ชิ้น</small>
              </div>
              <div class="nc-meal-queue-grid">${mealChipsHtml}</div>
            </div>
          `
            : ''
        }

        ${
          s.digestFeedback
            ? `
            <div class="nc-result-bubble ${isPerfect ? 'is-ok' : 'is-oops'}" role="status">
              <div class="nc-result-bubble-head">
                ${isPerfect ? Art.icon('check_circle', 'svg-icon-sm') : Art.icon('bulb_hint', 'svg-icon-sm')}
                <strong>${s.digestFeedback.headline}</strong>
              </div>
              <p>${s.digestFeedback.detail}</p>
            </div>
          `
            : `
            <div class="nc-result-bubble is-live">
              <span id="nc-organ-live-label" class="nc-organ-live-pill ${activeOrgan ? 'is-in-zone' : ''}">
                ${activeOrgan ? `กำลังผ่าน: ${activeOrgan.label}` : 'กำลังไหลผ่านหลอดอาหาร...'}
              </span>
              <p>ปล่อยน้ำย่อยให้ตรงอวัยวะเมื่อก้อน <strong>${bolus.label}</strong> ผ่านจุดเรืองแสง!</p>
            </div>
          `
        }
      </div>
    `;

    const introOverlayHtml =
      s.bolusState === 'intro' && !s.tourActive
        ? `
        <div class="nc-intro-overlay" role="dialog" aria-label="เตรียมตัวรับก้อนอาหารที่กำลังมา">
          <div class="nc-intro-card tone-${bolus.nutrient}">
            <div class="nc-intro-head">
              <span class="nc-phase-chip">เตรียมตัว! ก้อนที่ ${s.bolusIndex + 1}/${s.boluses.length}</span>
              <span class="nc-intro-countdown" aria-live="polite">
                <span id="nc-intro-num">${Math.ceil(INTRO_DURATION_MS / 1000)}</span>
              </span>
            </div>

            <div class="nc-intro-icon">${incomingSvgHtml}</div>

            <div class="nc-intro-copy">
              <h3 class="nc-intro-food-title">${bolus.sourceFoodName || bolus.sampleName}</h3>
              <span class="nc-intro-nutrient-pill tone-${bolus.nutrient}">ก้อนนี้ย่อย: ${bolus.label} (${targetRoleThai})</span>
            </div>

            ${renderNutrientBreakdownHtml(bolus, { compact: false })}

            <div class="nc-intro-bar-track" aria-hidden="true">
              <div id="nc-intro-bar-fill" class="nc-intro-bar-fill tone-${bolus.nutrient}" style="width:100%;"></div>
            </div>

            <button
              type="button"
              id="nc-skip-intro-btn"
              class="tactile-btn btn-gold nc-intro-skip-btn"
              data-action="nc-skip-intro"
            >
              ${Art.icon('play_arrow', 'svg-icon-xs')}
              <span>ปล่อยเลย!</span>
            </button>
          </div>
        </div>
      `
        : '';

    const stageHtml = `
      <div class="nc-anatomy-stage ${s.showDigestHints ? 'hints-visible' : ''}">
        ${introOverlayHtml}
        <div class="nc-callouts-col">
          ${calloutsHtml}
        </div>

        <div class="nc-body-col">
          <svg viewBox="0 0 360 440" class="nc-anatomy-svg" role="img" aria-label="แผนภาพสรีระทางเดินอาหารมนุษย์ ปาก หลอดอาหาร กระเพาะอาหาร ตับ และลำไส้เล็ก">
            <defs>
              <linearGradient id="ncSkinGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FCE0CA"/>
                <stop offset="55%" stop-color="#F5C0A0"/>
                <stop offset="100%" stop-color="#E5A280"/>
              </linearGradient>
              <linearGradient id="ncStomachGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FDA4AF"/>
                <stop offset="100%" stop-color="#F47280"/>
              </linearGradient>
              <linearGradient id="ncColonGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#E6A1A8"/>
                <stop offset="100%" stop-color="#C97B84"/>
              </linearGradient>
              <radialGradient id="ncOrganGlowGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#FDE047" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="#FDE047" stop-opacity="0"/>
              </radialGradient>
            </defs>

            <!-- ประกายดาวพื้นหลัง -->
            <g class="nc-bg-sparkles" fill="#FDE68A" opacity="0.55">
              <circle cx="34" cy="48" r="2.2"/><circle cx="326" cy="64" r="2.8"/>
              <circle cx="310" cy="184" r="2"/><circle cx="40" cy="276" r="2.5"/>
              <circle cx="332" cy="340" r="2.4"/><circle cx="52" cy="396" r="1.8"/>
            </g>

            <!-- หุ่นร่างกายมนุษย์ (ศีรษะหันข้างซ้าย + ลำตัวหันหน้าตรง) -->
            <g class="nc-human-silhouette">
              <!-- แขนและลำตัว -->
              <path
                d="M 152 122 L 152 146 C 118 150 76 164 64 196 L 52 436 L 94 436 L 106 254 L 106 436 L 254 436 L 254 254 L 266 436 L 308 436 L 296 196 C 284 164 242 150 208 146 L 208 122 Z"
                fill="url(#ncSkinGrad)"
                stroke="#B57557"
                stroke-width="2.5"
                stroke-linejoin="round"
              />
              <!-- เงาข้างลำตัวเพิ่มมิติ -->
              <path d="M 106 254 L 106 436 M 254 254 L 254 436" stroke="#C8886A" stroke-width="2" opacity="0.55"/>

              <!-- ศีรษะหันข้างซ้ายเห็นช่องปาก -->
              <path
                d="M 152 126 C 134 124 122 118 118 106 C 114 102 112 96 116 92 C 110 88 109 82 116 79 C 110 76 105 71 107 65 C 109 59 116 56 117 48 C 119 26 144 14 176 14 C 212 14 234 38 232 74 C 231 98 220 116 208 124 L 208 134 L 152 134 Z"
                fill="url(#ncSkinGrad)"
                stroke="#B57557"
                stroke-width="2.5"
                stroke-linejoin="round"
              />
              <!-- ผมการ์ตูนอบอุ่น -->
              <path
                d="M 118 46 C 122 22 148 12 180 13 C 215 14 236 38 234 74 C 232 88 224 98 214 104 C 214 86 206 72 198 68 C 194 56 184 44 166 40 C 148 36 130 40 118 46 Z"
                fill="#6B3E26"
                stroke="#4A2816"
                stroke-width="2"
              />
              <!-- ตาและหูด้านข้าง -->
              <circle cx="136" cy="58" r="2.8" fill="#3B2314"/>
              <path d="M 192 66 C 200 64 202 78 193 80" fill="none" stroke="#C8886A" stroke-width="2.2" stroke-linecap="round"/>
            </g>

            <!-- อวัยวะที่ 1: ช่องปาก + หลอดอาหาร -->
            <g class="nc-organ-svg" data-organ-zone="mouth">
              <circle class="nc-organ-glow" cx="144" cy="86" r="34" fill="url(#ncOrganGlowGrad)"/>
              <path
                d="M 115 80 C 132 76 158 76 174 84 C 186 90 186 106 186 128 L 186 186 L 174 186 L 174 126 C 174 106 172 96 158 94 C 142 92 126 95 115 92 Z"
                fill="#F48A95"
                stroke="#A8384A"
                stroke-width="2"
                stroke-linejoin="round"
              />
              <path d="M 122 86 C 138 83 154 84 166 88" fill="none" stroke="#FFE4E6" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>
            </g>

            <!-- ตับและถุงน้ำดี (ซ้ายของภาพ / ขวาของร่างกาย) -->
            <g class="nc-liver-svg">
              <path
                d="M 116 184 C 122 168 156 164 176 174 C 180 186 168 206 146 214 C 126 220 112 204 116 184 Z"
                fill="#B85642"
                stroke="#7F2F21"
                stroke-width="2"
              />
              <ellipse cx="152" cy="215" rx="7" ry="10" transform="rotate(-18 152 215)" fill="#10B981" stroke="#065F46" stroke-width="1.8"/>
              <path d="M 156 224 C 160 238 164 252 168 264" fill="none" stroke="#34D399" stroke-width="3.5" stroke-dasharray="4 4" stroke-linecap="round"/>
            </g>

            <!-- อวัยวะที่ 2: กระเพาะอาหารรูปตัว J -->
            <g class="nc-organ-svg" data-organ-zone="stomach">
              <circle class="nc-organ-glow" cx="204" cy="222" r="46" fill="url(#ncOrganGlowGrad)"/>
              <path
                d="M 176 182 C 182 174 210 172 228 190 C 248 210 245 246 216 258 C 194 266 166 256 162 246 C 158 238 168 230 178 232 C 192 234 205 224 204 210 C 203 198 190 192 176 194 Z"
                fill="url(#ncStomachGrad)"
                stroke="#A8384A"
                stroke-width="2.2"
                stroke-linejoin="round"
              />
              <!-- รอยจีบด้านในกระเพาะอาหาร -->
              <path d="M 212 198 C 224 208 224 230 206 242 M 198 206 C 208 214 208 228 194 238" fill="none" stroke="#FFF1F2" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
            </g>

            <!-- กรอบลำไส้ใหญ่ล้อมรอบช่องท้อง -->
            <g class="nc-colon-svg">
              <path
                d="M 122 390 C 110 384 110 364 116 352 C 108 338 110 318 118 308 C 110 294 114 272 132 270 C 148 264 170 266 182 270 C 198 264 220 266 232 272 C 250 274 254 294 246 310 C 254 322 254 342 246 354 C 254 368 250 388 236 394 C 222 404 202 404 190 412 L 182 426"
                fill="none"
                stroke="url(#ncColonGrad)"
                stroke-width="22"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M 122 390 C 110 384 110 364 116 352 C 108 338 110 318 118 308 C 110 294 114 272 132 270 C 148 264 170 266 182 270 C 198 264 220 266 232 272 C 250 274 254 294 246 310 C 254 322 254 342 246 354 C 254 368 250 388 236 394 C 222 404 202 404 190 412"
                fill="none"
                stroke="#9F4A56"
                stroke-width="1.8"
                stroke-dasharray="5 9"
                stroke-linecap="round"
                opacity="0.55"
              />
            </g>

            <!-- อวัยวะที่ 3: ลำไส้เล็กขดด้านใน -->
            <g class="nc-organ-svg" data-organ-zone="small_intestine">
              <circle class="nc-organ-glow" cx="182" cy="336" r="64" fill="url(#ncOrganGlowGrad)"/>
              <path
                d="M 164 260 C 162 274 174 282 198 290 C 222 296 226 308 214 316 C 198 326 142 316 138 332 C 134 348 220 340 220 356 C 220 372 146 364 148 380 C 150 392 184 394 208 390"
                fill="none"
                stroke="#A8384A"
                stroke-width="20"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M 164 260 C 162 274 174 282 198 290 C 222 296 226 308 214 316 C 198 326 142 316 138 332 C 134 348 220 340 220 356 C 220 372 146 364 148 380 C 150 392 184 394 208 390"
                fill="none"
                stroke="#F9A8B4"
                stroke-width="15"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M 164 260 C 162 274 174 282 198 290 C 222 296 226 308 214 316 C 198 326 142 316 138 332 C 134 348 220 340 220 356 C 220 372 146 364 148 380 C 150 392 184 394 208 390"
                fill="none"
                stroke="#FFE4E6"
                stroke-width="3"
                stroke-linecap="round"
                opacity="0.65"
              />
            </g>

            <!-- เส้นประนำทางจริงสำหรับ getPointAtLength() -->
            <path
              id="nc-digest-path"
              d="${D.digestive.svgPathD}"
              fill="none"
              stroke="#FEF08A"
              stroke-width="2.6"
              stroke-dasharray="5 6"
              stroke-linecap="round"
              opacity="0.72"
            />

            <!-- จุดชี้เชื่อมต่อจากการ์ดอวัยวะด้านซ้าย -->
            <g class="nc-leader-lines" stroke="#FFFFFF" stroke-width="2" opacity="0.82">
              <line x1="6" y1="86" x2="112" y2="86" stroke-dasharray="4 4"/>
              <circle cx="112" cy="86" r="4.5" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>

              <line x1="6" y1="220" x2="174" y2="220" stroke-dasharray="4 4"/>
              <circle cx="174" cy="220" r="4.5" fill="#FB7185" stroke="#FFFFFF" stroke-width="2"/>

              <line x1="6" y1="336" x2="144" y2="336" stroke-dasharray="4 4"/>
              <circle cx="144" cy="336" r="4.5" fill="#FACC15" stroke="#FFFFFF" stroke-width="2"/>
            </g>

            <!-- ก้อนอาหารที่กำลังไหลจริงตามสรีระ -->
            <g id="nc-bolus-group" transform="translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})">
              <circle r="22" fill="#FDE047" opacity="0.32"/>
              ${bolusSvgInner}
            </g>

            <!-- เอฟเฟกต์ PERFECT! เด้งขึ้นตรงจุดย่อยสำเร็จ -->
            ${perfectBurstHtml}
          </svg>
        </div>

        ${comboPanelHtml}
      </div>
    `;

    const disabledAttr = s.bolusState !== 'moving' ? 'disabled' : '';
    const trayHtml = `
      <div class="nc-enzyme-bar">
        ${D.digestive.enzymes
          .map(
            (e) => `
            <button
              type="button"
              id="nc-enzyme-${e.id}"
              class="nc-enzyme-btn tone-${e.theme}"
              data-action="nc-release-enzyme"
              data-enzyme="${e.id}"
              ${disabledAttr}
            >
              <span class="nc-enzyme-icon">${Art.icon('droplet_enzyme', 'svg-icon-md')}</span>
              <span class="nc-enzyme-copy">
                <strong>${e.label}</strong>
                <small>(${e.subLabel})</small>
              </span>
              <span class="nc-key-cap" aria-hidden="true">${e.keyHint}</span>
            </button>
          `
          )
          .join('')}
      </div>
    `;

    return {
      shellType: 'interactive',
      unitNumber: 1,
      title: 'ตะลุยทางเดินอาหาร',
      theme: 'coral',
      headerMetaHtml: `
        ${renderHelpButtonHtml()}
        <button
          type="button"
          id="nc-hint-toggle"
          class="nc-topbar-toggle ${s.showDigestHints ? 'is-hint-on' : ''}"
          data-action="nc-toggle-hint"
          aria-pressed="${s.showDigestHints ? 'true' : 'false'}"
          title="เปิดหรือปิดคำใบ้หน้าที่ของแต่ละอวัยวะ"
        >
          ${Art.icon('bulb_hint', 'svg-icon-xs')}
          <span>คำใบ้: ${s.showDigestHints ? 'เปิด' : 'ปิด'}</span>
        </button>
        <button
          type="button"
          id="nc-speed-toggle"
          class="nc-topbar-toggle ${isSlow ? 'is-slow' : ''}"
          data-action="nc-toggle-speed"
          aria-pressed="${isSlow ? 'true' : 'false'}"
          title="สลับความเร็วการไหลของก้อนอาหาร"
        >
          ${Art.icon('clock_timer', 'svg-icon-xs')}
          <span>${isSlow ? 'ช้า (ห้องเรียน)' : 'ความเร็ว: ปกติ'}</span>
        </button>
        <span class="nc-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score}</span></span>
      `,
      stageHtml,
      trayHtml,
      speakPayload: `ก้อน${bolus.label} กำลังไหลผ่านทางเดินอาหาร กดปล่อยน้ำย่อยให้ตรงอวัยวะเลย`
    };
  }

  /* ==================== IN-GAME SPOTLIGHT TOUR (REAL UI COACH MARKS) ==================== */
  function getActiveTourSteps(s) {
    return TOUR_STEPS[s.tourStage] || TOUR_STEPS.plate;
  }

  function renderSpotlightTour(s) {
    const steps = getActiveTourSteps(s);
    const idx = Math.max(0, Math.min(steps.length - 1, s.tourStep || 0));
    const cur = steps[idx];
    const isLast = idx === steps.length - 1;
    const doneLabel = s.tourStage === 'digest' ? 'เริ่มด่าน 2!' : 'เริ่มเล่นเลย!';

    const dotsHtml = steps
      .map((_, i) => `<span class="nc-tour-dot ${i === idx ? 'active' : ''}"></span>`)
      .join('');

    return `
      <div class="nc-tour-layer" role="dialog" aria-modal="true" aria-label="ทัวร์วิธีเล่นบนหน้าจอเกมจริง">
        <div id="nc-tour-spotlight" class="nc-tour-spotlight" aria-hidden="true"></div>
        <div id="nc-tour-popover" class="nc-tour-popover">
          <div class="nc-tour-head">
            <span class="nc-phase-chip">วิธีเล่น ${idx + 1}/${steps.length}</span>
            <button
              type="button"
              id="nc-tour-skip-btn"
              class="nc-tour-skip-btn"
              data-action="nc-tour-close"
            >
              ข้าม
            </button>
          </div>
          <h3 class="nc-tour-title">${cur.title}</h3>
          <p class="nc-tour-desc">${cur.desc}</p>
          <div class="nc-tour-footer">
            <div class="nc-tour-dots" aria-hidden="true">${dotsHtml}</div>
            <div class="nc-tour-actions">
              ${
                idx > 0
                  ? `<button type="button" id="nc-tour-prev-btn" class="nc-mini-btn" data-action="nc-tour-prev">${Art.icon('back_arrow', 'svg-icon-xs')} <span>ย้อนกลับ</span></button>`
                  : ''
              }
              ${
                isLast
                  ? `<button type="button" id="nc-tour-done-btn" class="tactile-btn btn-green nc-tour-cta" data-action="nc-tour-close">${Art.icon('play_arrow', 'svg-icon-xs')} <span>${doneLabel}</span></button>`
                  : `<button type="button" id="nc-tour-next-btn" class="tactile-btn btn-gold nc-tour-cta" data-action="nc-tour-next"><span>ถัดไป</span> ${Art.icon('chevron_right', 'svg-icon-xs')}</button>`
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* คำนวณตำแหน่งกรอบเจาะแสงและกล่องคำอธิบายให้เกาะ element จริงโดยไม่ตกขอบจอ */
  function positionTourSpotlight(root, s, allowScroll) {
    if (!root || !s || !s.tourActive) return;
    const steps = getActiveTourSteps(s);
    const cur = steps[Math.max(0, Math.min(steps.length - 1, s.tourStep || 0))];
    if (!cur) return;

    const spotEl = root.querySelector('#nc-tour-spotlight');
    const popEl = root.querySelector('#nc-tour-popover');
    const targetEl = root.querySelector(cur.selector) || (typeof document !== 'undefined' && document.querySelector(cur.selector));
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
      vw >= 820
        ? [cur.preferSide || 'right', 'right', 'left', 'top', 'bottom']
        : ['bottom', 'top', 'right', 'left'];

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

  /* ==================== REGISTER UNIT 1 MODULE ==================== */
  window.ScienceGames.register({
    id: 'nutri-chef',
    title: 'เชฟโภชนาการ & ตะลุยทางเดินอาหาร',
    artKey: 'apple',
    uiIcon: 'utensils',
    accentTheme: 'coral',

    createSession() {
      const D = getData();
      const pool =
        D.customers.length > 1 && lastCustomerId
          ? D.customers.filter((c) => c.id !== lastCustomerId)
          : D.customers;
      const customer = UI.shuffle(pool)[0];
      lastCustomerId = customer.id;
      const boluses = UI.shuffle(D.digestive.boluses);

      return {
        phase: 'plate', // 'plate' | 'plate-review' | 'digest'
        tourActive: !hasSeenTour('plate'),
        tourStage: 'plate', // 'plate' | 'digest'
        tourStep: 0,
        customer,
        plate: [],
        activeCategory: 'all',
        lastAddedSlot: -1,
        plateFullPulse: false,
        plateEval: null,
        plateMatched: 0,
        plateScore: 0,
        boluses,
        digestedPlateIdxs: {},
        bolusIndex: 0,
        bolusProgress: 0,
        bolusState: 'moving',
        digestSpeed: 'normal', // 'normal' | 'slow'
        showDigestHints: false,
        digestCombo: 0,
        maxCombo: 0,
        lastHitPoints: 0,
        lastBolusPt: null,
        digestCorrect: 0,
        digestScore: 0,
        digestFeedback: null,
        score: 0,
        teamScores: [0, 0],
        turnTeam: 0,
        _teardown: null
      };
    },

    render(ctx) {
      const s = ctx.session;
      let out;
      if (s.phase === 'plate') out = renderPlateStage(s);
      else if (s.phase === 'plate-review') out = renderPlateReviewStage(s);
      else out = renderDigestStage(s);

      if (s.tourActive) {
        out.stageHtml = `${out.stageHtml}${renderSpotlightTour(s)}`;
      }
      return out;
    },

    onMount(root, ctx) {
      const s = ctx.session;
      if (!s) return;

      /* ล้าง controller/RAF/listener รอบเก่าทุกครั้งก่อนผูกใหม่ เพื่อป้องกัน listener ซ้อนเมื่อ re-render */
      teardownActive(s);

      /* เมื่อเปิด Spotlight Tour อยู่ ให้หยุดเกมชั่วคราว เจาะแสงครอบ element จริง และรองรับ Esc/ลูกศร */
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

      if (s.phase === 'plate') {
        const dragCtrl = UI.createDragTapController(root, {
          itemSelector: '[data-drag-item]',
          zoneSelector: '[data-drop-zone="plate"]',
          /* แตะสั้น 1 ที (<= 8px) -> ใส่ลงจานทันที! */
          onSelect(itemId) {
            addIngredientToPlate(itemId, ctx);
          },
          /* ลากวัตถุดิบ (> 8px) ไปปล่อยบนจาน -> ใส่ลงจานเช่นกัน */
          onDrop(itemId) {
            addIngredientToPlate(itemId, ctx);
          }
        });

        /* รองรับการกด Enter / Space ด้วยคีย์บอร์ดบนการ์ดวัตถุดิบ */
        function handleFoodKeyDown(e) {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          const card = e.target.closest('[data-drag-item]');
          if (!card || !root.contains(card)) return;
          e.preventDefault();
          addIngredientToPlate(card.getAttribute('data-drag-item'), ctx);
        }

        root.addEventListener('keydown', handleFoodKeyDown);

        s._teardown = () => {
          dragCtrl.destroy();
          root.removeEventListener('keydown', handleFoodKeyDown);
        };
        ctx.registerCleanup(() => teardownActive(s));
        return;
      }

      if (s.phase === 'digest' && s.bolusState === 'intro') {
        let rafId = null;
        const startTs = performance.now();

        function handleIntroKeyDown(e) {
          if (s.phase !== 'digest' || s.bolusState !== 'intro') return;
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            releaseCurrentBolus(ctx);
          }
        }

        function introTick(now) {
          if (!ctx.isStillPlaying('nutri-chef') || s.phase !== 'digest' || s.bolusState !== 'intro') {
            return;
          }
          const elapsed = Math.max(0, now - startTs);
          const remaining = Math.max(0, INTRO_DURATION_MS - elapsed);

          const fillEl = root.querySelector('#nc-intro-bar-fill');
          if (fillEl) {
            fillEl.style.width = `${((remaining / INTRO_DURATION_MS) * 100).toFixed(1)}%`;
          }
          const numEl = root.querySelector('#nc-intro-num');
          if (numEl) {
            numEl.textContent = String(Math.max(1, Math.ceil(remaining / 1000)));
          }

          if (remaining <= 0) {
            releaseCurrentBolus(ctx);
            return;
          }

          rafId = requestAnimationFrame(introTick);
        }

        window.addEventListener('keydown', handleIntroKeyDown);
        syncDigestDom(root, s);
        rafId = requestAnimationFrame(introTick);

        s._teardown = () => {
          if (rafId !== null) cancelAnimationFrame(rafId);
          window.removeEventListener('keydown', handleIntroKeyDown);
        };
        ctx.registerCleanup(() => teardownActive(s));
        return;
      }

      if (s.phase === 'digest' && s.bolusState === 'moving') {
        const D = getData();
        let rafId = null;
        let lastTs = performance.now();

        function handleKeyDown(e) {
          if (s.phase !== 'digest' || s.bolusState !== 'moving') return;
          if (e.key === '1') resolveBolus('carb', ctx, root);
          else if (e.key === '2') resolveBolus('protein', ctx, root);
          else if (e.key === '3') resolveBolus('fat', ctx, root);
        }

        function tick(now) {
          if (!ctx.isStillPlaying('nutri-chef') || s.phase !== 'digest' || s.bolusState !== 'moving') {
            return;
          }
          const dt = Math.min(80, Math.max(0, now - lastTs));
          lastTs = now;
          const duration = D.digestive.speeds[s.digestSpeed] || D.digestive.speeds.normal;
          s.bolusProgress += dt / duration;

          if (s.bolusProgress >= 1) {
            s.bolusProgress = 1;
            syncDigestDom(root, s);
            resolveBolus(null, ctx, root);
            return;
          }

          syncDigestDom(root, s);
          rafId = requestAnimationFrame(tick);
        }

        window.addEventListener('keydown', handleKeyDown);
        syncDigestDom(root, s);
        rafId = requestAnimationFrame(tick);

        s._teardown = () => {
          if (rafId !== null) cancelAnimationFrame(rafId);
          window.removeEventListener('keydown', handleKeyDown);
        };
        ctx.registerCleanup(() => teardownActive(s));
      }
    },

    handleAction(action, btn, ctx) {
      const s = ctx.session;
      if (!s) return false;

      if (action === 'nc-open-tour') {
        window.ScienceAudio.playClick();
        s.tourStage = s.phase === 'digest' ? 'digest' : 'plate';
        s.tourStep = 0;
        s.tourActive = true;
        ctx.render();
        return true;
      }

      if (action === 'nc-tour-next') {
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

      if (action === 'nc-tour-prev') {
        window.ScienceAudio.playClick();
        s.tourStep = Math.max(0, s.tourStep - 1);
        ctx.render();
        return true;
      }

      if (action === 'nc-tour-close') {
        window.ScienceAudio.playClick();
        markTourSeen(s.tourStage);
        s.tourActive = false;
        ctx.render();
        return true;
      }

      if (action === 'nc-filter-cat') {
        const cat = btn.getAttribute('data-cat') || 'all';
        if (s.activeCategory !== cat) {
          window.ScienceAudio.playClick();
          s.activeCategory = cat;
          s.lastAddedSlot = -1;
          s.plateFullPulse = false;
          ctx.render();
        }
        return true;
      }

      if (action === 'nc-remove-item') {
        removeIngredientAt(Number(btn.getAttribute('data-slot-idx')), ctx);
        return true;
      }

      if (action === 'nc-clear-plate') {
        if (s.phase === 'plate' && s.plate.length > 0) {
          window.ScienceAudio.playClick();
          s.plate = [];
          s.lastAddedSlot = -1;
          s.plateFullPulse = false;
          ctx.render();
        }
        return true;
      }

      if (action === 'nc-serve') {
        servePlate(ctx);
        return true;
      }

      if (action === 'nc-start-digest') {
        startDigestPhase(ctx);
        return true;
      }

      if (action === 'nc-skip-intro') {
        releaseCurrentBolus(ctx);
        return true;
      }

      if (action === 'nc-toggle-hint') {
        window.ScienceAudio.playClick();
        s.showDigestHints = !s.showDigestHints;
        btn.classList.toggle('is-hint-on', s.showDigestHints);
        btn.setAttribute('aria-pressed', s.showDigestHints ? 'true' : 'false');
        const labelEl = btn.querySelector('span');
        if (labelEl) {
          labelEl.textContent = `คำใบ้: ${s.showDigestHints ? 'เปิด' : 'ปิด'}`;
        }
        const stageEl = document.querySelector('.nc-anatomy-stage');
        if (stageEl) {
          stageEl.classList.toggle('hints-visible', s.showDigestHints);
          stageEl.querySelectorAll('.nc-callout-card').forEach((card) => {
            const isHit = card.classList.contains('is-hit-glow');
            card.classList.toggle('is-hint-open', s.showDigestHints || isHit);
          });
        }
        return true;
      }

      if (action === 'nc-toggle-speed') {
        window.ScienceAudio.playClick();
        s.digestSpeed = s.digestSpeed === 'slow' ? 'normal' : 'slow';
        const isSlow = s.digestSpeed === 'slow';
        btn.classList.toggle('is-slow', isSlow);
        btn.setAttribute('aria-pressed', isSlow ? 'true' : 'false');
        const labelEl = btn.querySelector('span');
        if (labelEl) {
          labelEl.textContent = isSlow ? 'ช้า (ห้องเรียน)' : 'ความเร็ว: ปกติ';
        }
        return true;
      }

      if (action === 'nc-release-enzyme') {
        const enzymeId = btn.getAttribute('data-enzyme');
        const root = document.getElementById('app-root');
        resolveBolus(enzymeId, ctx, root);
        return true;
      }

      return false;
    },

    getSummary(session) {
      const stage1Acc = session.plateMatched / 7;
      const stage2Acc = session.boluses.length ? session.digestCorrect / session.boluses.length : 0;
      const accuracy = stage1Acc * 0.5 + stage2Acc * 0.5;
      return {
        accuracy,
        summaryText: `จัดจานให้${session.customer.name}เข้าเป้า ${session.plateMatched}/7 ช่อง • ย่อยอาหารถูกต้อง ${session.digestCorrect}/${session.boluses.length} ก้อน`
      };
    }
  });
})();
