/* เกม ป.6 หน่วยที่ 5: ผู้กำกับสุริยุปราคา (eclipse-director)
 * ช่วงที่ 1: ซิมูเลเตอร์วงโคจรอุปราคา คำนวณเงามืด (Umbra) / เงามัว (Penumbra) เรียลไทม์ + จอ "ภาพจากโลก" (4 ภารกิจ)
 * ช่วงที่ 2: ศูนย์ปล่อยดาวเทียมอวกาศ 4 ประเภท (ลากปล่อยสู่วงโคจร / แตะปล่อย / คีย์ 1–4) (4 ภารกิจ)
 */
(function () {
  const Art = window.ScienceArt;
  const UI = window.ScienceUI;

  const TOUR_KEYS = {
    orbit: 'ed_tour_orbit_v1',
    satellite: 'ed_tour_sat_v1'
  };

  const TOUR_STEPS = {
    orbit: [
      {
        selector: '.ed-orbit-stage-card',
        preferSide: 'bottom',
        title: 'ลากดวงจันทร์และดูกรวยเงามืด–เงามัว',
        desc: 'ลากดวงจันทร์หมุนรอบโลกได้ 360° (หรือใช้แถบปรับด้านล่าง) แล้วดูจอ "ภาพที่เห็นจากโลก" เปลี่ยนแบบเรียลไทม์!'
      },
      {
        selector: '.ed-controls-bar',
        preferSide: 'top',
        title: 'ปรับระยะใกล้–ไกล แล้วกดถ่ายภาพ!',
        desc: 'ระยะใกล้โลกกับไกลโลกทำให้ปลายเงามืดสั้น–ยาวต่างกัน เมื่อจัดได้ตรงโจทย์แล้วกด "ถ่ายภาพอุปราคา!" ได้เลย'
      }
    ],
    satellite: [
      {
        selector: '.ed-sat-frame',
        preferSide: 'bottom',
        title: 'สังเกตเหตุการณ์บนโลกจากอวกาศ',
        desc: 'อ่านภารกิจและดูเหตุการณ์ที่กำลังเกิดขึ้นบนโลก เพื่อวิเคราะห์ว่าต้องใช้ดาวเทียมประเภทใด'
      },
      {
        selector: '.ed-sat-dock',
        preferSide: 'top',
        title: 'ปล่อยดาวเทียมขึ้นสู่วงโคจร',
        desc: 'ลากการ์ดดาวเทียมขึ้นไปวางบนโลก แตะ 1 ที หรือกดคีย์ 1–4 เพื่อยิงจรวดปล่อยดาวเทียม!'
      }
    ]
  };

  function getData() {
    return window.SCIENCE_DATA && window.SCIENCE_DATA.eclipseDirector;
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

  /* สร้าง 4 ภารกิจอุปราคา: สุริยุปราคาเต็มดวง + สุริยุปราคาวงแหวน + จันทรุปราคาเต็มดวง + สุ่มแบบบางส่วน 1 ข้อ */
  function buildOrbitQueue() {
    const D = getData();
    const partialPick = Math.random() > 0.5 ? 'solar_partial' : 'lunar_partial';
    const ids = UI.shuffle(['solar_total', 'solar_annular', 'lunar_total', partialPick]);
    return ids.map((id) => D.eclipseCatalog[id]);
  }

  function buildSatQueue() {
    const D = getData();
    return UI.shuffle(D.satelliteMissions);
  }

  /* รีเซ็ตมุมเริ่มต้นให้อยู่นอกโซนคำตอบ เพื่อไม่ให้เริ่มมาแล้วถูกเลย */
  function resetMoonPositionForMission(s, idx) {
    const startAngles = [75, 285, 115, 245];
    s.orbitIndex = idx;
    s.moonAngle = startAngles[idx % startAngles.length];
    s.moonDist = 50;
    s.orbitSolved = false;
    s.orbitAttempts = 0;
    s.showClue = false;
    s.shutterFlash = false;
    s.orbitFeedback = null;
  }

  /* อัปเดตตำแหน่งดวงจันทร์ เงามืด/เงามัว และจอภาพจากโลก 60fps โดยไม่เรียก ctx.render() */
  function syncOrbitDom(rootEl, s) {
    if (!rootEl || !s || s.phase !== 'orbit') return;
    const D = getData();
    const g = D.computeOrbitGeometry(s.moonAngle, s.moonDist);

    const orbitRing = rootEl.querySelector('#ed-orbit-ring');
    if (orbitRing) orbitRing.setAttribute('r', g.orbitR.toFixed(1));

    const moonGroup = rootEl.querySelector('#ed-moon-group');
    if (moonGroup) {
      moonGroup.setAttribute('transform', `translate(${g.moonX.toFixed(1)}, ${g.moonY.toFixed(1)})`);
      moonGroup.classList.toggle('is-blood-moon', g.classification.id === 'lunar_total');
    }

    const moonUmbra = rootEl.querySelector('#ed-moon-umbra');
    const moonPen = rootEl.querySelector('#ed-moon-penumbra');
    if (moonUmbra) {
      moonUmbra.setAttribute('points', g.moonUmbraPoints);
      moonUmbra.style.opacity = g.isMoonInEarthShadow ? '0' : '0.84';
    }
    if (moonPen) {
      moonPen.setAttribute('points', g.moonPenPoints);
      moonPen.style.opacity = g.isMoonInEarthShadow ? '0' : '0.28';
    }

    const scopeSlot = rootEl.querySelector('#ed-scope-slot');
    if (scopeSlot) {
      scopeSlot.innerHTML = D.renderTelescopeSvg(s.moonAngle, s.moonDist);
    }

    const distBadge = rootEl.querySelector('#ed-dist-label');
    if (distBadge) {
      distBadge.textContent = s.moonDist <= 38 ? 'ใกล้โลก' : s.moonDist >= 64 ? 'ไกลโลก' : 'ระยะปานกลาง';
    }

    const distSlider = rootEl.querySelector('#ed-dist-slider');
    if (distSlider && Number(distSlider.value) !== Math.round(s.moonDist)) {
      distSlider.value = String(Math.round(s.moonDist));
    }
  }

  /* ประเมินเมื่อผู้เล่นกด "ถ่ายภาพอุปราคา!" */
  function captureEclipse(ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'orbit' || s.orbitSolved || s.tourActive) return;
    const D = getData();
    const target = s.orbitQueue[s.orbitIndex];
    if (!target) return;

    s.orbitAttempts += 1;
    s.orbitTotalTries += 1;
    const cls = D.classifyOrbit(s.moonAngle, s.moonDist);

    if (cls.id === target.id) {
      s.orbitSolved = true;
      s.orbitSolvedCount += 1;
      if (s.orbitAttempts === 1) s.orbitFirstTry += 1;
      const pts = Math.max(20, 40 - (s.orbitAttempts - 1) * 8);
      s.orbitScore += pts;
      s.score = s.orbitScore + s.satScore;
      s.shutterFlash = true;
      s.orbitFeedback = {
        type: 'solved',
        headline: `ถ่ายภาพ "${target.name}" สำเร็จ! (+${pts})`,
        detail: target.explain
      };
      if (window.ScienceAudio.playShutterSnap) window.ScienceAudio.playShutterSnap();
      window.ScienceAudio.playCorrect();
      ctx.render();
      return;
    }

    // สร้างคำใบ้เชิงฟิสิกส์เฉพาะจุดที่คลาดเคลื่อน (ไม่เฉลยตัวเลข แต่ช่วยสอนหลักเงา)
    let hint = 'ดวงอาทิตย์ โลก และดวงจันทร์ยังไม่เรียงตัวใกล้แนวเส้นตรงเดียวกัน ลองลากดวงจันทร์เข้าใกล้แนวกลางแล้วดูจอ "ภาพจากโลก" ประกอบนะ!';
    if (target.kind === 'solar' && (cls.id === 'lunar_total' || cls.id === 'lunar_partial')) {
      hint = 'ตอนนี้โลกอยู่ตรงกลาง จึงเกิด "จันทรุปราคา"! สำหรับสุริยุปราคาต้องย้ายดวงจันทร์มาอยู่ฝั่งซ้าย (ระหว่างดวงอาทิตย์กับโลก) นะ';
    } else if (target.kind === 'lunar' && cls.id.startsWith('solar_')) {
      hint = 'ตอนนี้ดวงจันทร์อยู่หน้าโลก จึงเกิด "สุริยุปราคา"! สำหรับจันทรุปราคาต้องย้ายดวงจันทร์ไปฝั่งขวา (ด้านหลังโลกในเงาโลก) นะ';
    } else if (target.id === 'solar_total' && cls.id === 'solar_annular') {
      hint = 'แนวตรงเป๊ะแล้ว! แต่ปลายกรวยเงามืดยังสั้นไปไม่ถึงผิวโลก ลองเลื่อนสไลเดอร์ให้ดวงจันทร์ "ใกล้โลก" มากขึ้น!';
    } else if (target.id === 'solar_annular' && cls.id === 'solar_total') {
      hint = 'แนวตรงเป๊ะแล้ว! แต่ดวงจันทร์อยู่ใกล้โลกเกินไปจนบังมิดทั้งดวง ลองปรับระยะให้ดวงจันทร์ "ไกลโลก" ขึ้นเพื่อให้เห็นวงแหวนไฟ!';
    } else if (target.id === 'solar_partial' && (cls.id === 'solar_total' || cls.id === 'solar_annular')) {
      hint = 'ตอนนี้ดวงจันทร์ตรงแนวกลางเงามืดพอดี! ลองขยับดวงจันทร์เยื้องขึ้นหรือลงเล็กน้อยเพื่อให้เงามัวทาบบนโลกนะ';
    } else if (target.id === 'lunar_partial' && cls.id === 'lunar_total') {
      hint = 'ตอนนี้ดวงจันทร์เข้าเงามืดทั้งดวง! ลองขยับดวงจันทร์เยื้องขึ้นหรือลงไปที่ขอบเงามืดเพื่อให้เกิดจันทรุปราคาบางส่วนนะ';
    } else if ((target.id === 'solar_total' || target.id === 'solar_annular') && cls.id === 'solar_partial') {
      hint = 'ใกล้มากแล้ว! ขยับดวงจันทร์ให้ตรงแนวเส้นตรงกลางระหว่างดวงอาทิตย์กับโลกอีกนิดเดียว';
    } else if (target.id === 'lunar_total' && cls.id === 'lunar_partial') {
      hint = 'ใกล้มากแล้ว! ขยับดวงจันทร์เข้าไปอยู่ตรงกลางกรวยเงามืดของโลกให้เต็มดวงเลย';
    }

    s.orbitWrongTries += 1;
    s.orbitFeedback = {
      type: 'wrong',
      headline: `ภาพตอนนี้คือ "${cls.label}" (ยังไม่ตรงโจทย์ "${target.name}")`,
      detail: hint
    };
    window.ScienceAudio.playWrong();
    ctx.render();
  }

  function nextOrbitMission(ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'orbit') return;
    window.ScienceAudio.playClick();
    if (s.orbitIndex + 1 >= s.orbitQueue.length) {
      teardownActive(s);
      s.phase = 'satellite';
      s.satIndex = 0;
      s.satSolved = false;
      s.satAttempts = 0;
      s.launchedSatId = null;
      s.satFeedback = null;
      s.tourStage = 'satellite';
      s.tourStep = 0;
      s.tourActive = !hasSeenTour('satellite');
      ctx.render();
      return;
    }
    resetMoonPositionForMission(s, s.orbitIndex + 1);
    ctx.render();
  }

  /* ==================== STAGE 2 LOGIC: SATELLITE LAUNCH ==================== */
  function launchSatellite(satId, ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'satellite' || s.satSolved || s.tourActive) return;
    const D = getData();
    const mission = s.satQueue[s.satIndex];
    if (!mission) return;
    const picked = D.satellites.find((x) => x.id === satId);
    if (!picked) return;

    s.satAttempts += 1;
    s.satTotalTries += 1;

    if (satId === mission.targetSat) {
      s.satSolved = true;
      s.satSolvedCount += 1;
      if (s.satAttempts === 1) s.satFirstTry += 1;
      const pts = s.satAttempts === 1 ? 40 : 25;
      s.satScore += pts;
      s.score = s.orbitScore + s.satScore;
      s.launchedSatId = satId;
      s.satFeedback = {
        type: 'solved',
        headline: `ปล่อย "${picked.name}" สู่วงโคจรสำเร็จ! (+${pts})`,
        detail: mission.explain
      };
      if (window.ScienceAudio.playRocketLaunch) window.ScienceAudio.playRocketLaunch();
      if (window.ScienceAudio.playRadarPing) {
        setTimeout(() => {
          if (ctx.isStillPlaying('eclipse-director')) window.ScienceAudio.playRadarPing();
        }, 280);
      }
      ctx.render();
      return;
    }

    s.satWrongTries += 1;
    s.satFeedback = {
      type: 'wrong',
      headline: `"${picked.name}" ยังไม่ตรงกับภารกิจนี้!`,
      detail: `${picked.name} ใช้สำหรับ${picked.shortHint} ลองอ่านสถานการณ์บนโลกแล้วเลือกดาวเทียมที่ตรงหน้าที่นะ`
    };
    window.ScienceAudio.playWrong();
    ctx.render();
  }

  function nextSatelliteMission(ctx) {
    const s = ctx.session;
    if (!s || s.phase !== 'satellite') return;
    window.ScienceAudio.playClick();
    if (s.satIndex + 1 >= s.satQueue.length) {
      teardownActive(s);
      ctx.finishGame();
      return;
    }
    s.satIndex += 1;
    s.satSolved = false;
    s.satAttempts = 0;
    s.launchedSatId = null;
    s.satFeedback = null;
    ctx.render();
  }

  /* ==================== SPOTLIGHT TOUR ==================== */
  function getActiveTourSteps(s) {
    return TOUR_STEPS[s.tourStage] || TOUR_STEPS.orbit;
  }

  function positionTourOverlay(rootEl, s) {
    if (!rootEl || !s || !s.tourActive) return;
    const steps = getActiveTourSteps(s);
    const step = steps[s.tourStep];
    if (!step) return;
    const target = rootEl.querySelector(step.selector);
    const hole = rootEl.querySelector('#ed-tour-hole');
    const card = rootEl.querySelector('#ed-tour-card');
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
    const ch = card.offsetHeight || 170;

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
      <div class="sf-tour-backdrop" role="dialog" aria-modal="true" aria-label="วิธีเล่นหน่วยที่ 5">
        <div id="ed-tour-hole" class="sf-tour-hole"></div>
        <div id="ed-tour-card" class="sf-tour-card">
          <div class="sf-tour-head">
            <span class="sf-tour-step-pill">ขั้นตอน ${s.tourStep + 1}/${steps.length}</span>
            <button type="button" class="sf-tour-skip" data-action="ed-tour-close">ข้าม</button>
          </div>
          <h3 class="sf-tour-title">${step.title}</h3>
          <p class="sf-tour-desc">${step.desc}</p>
          <div class="sf-tour-actions">
            ${
              s.tourStep > 0
                ? `<button type="button" class="sf-tour-btn is-ghost" data-action="ed-tour-prev">ย้อนกลับ</button>`
                : `<span></span>`
            }
            <button type="button" class="tactile-btn btn-gold sf-tour-btn" data-action="ed-tour-next">
              <span>${isLast ? 'เริ่มเลย!' : 'ถัดไป'}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /* ==================== RENDER STAGE 1: ORBITAL ECLIPSE SIMULATOR ==================== */
  function renderOrbitStage(s) {
    const D = getData();
    const target = s.orbitQueue[s.orbitIndex];
    const g = D.computeOrbitGeometry(s.moonAngle, s.moonDist);
    const distLabel = s.moonDist <= 38 ? 'ใกล้โลก' : s.moonDist >= 64 ? 'ไกลโลก' : 'ระยะปานกลาง';

    const feedbackHtml = s.orbitFeedback
      ? `
        <div class="ed-feedback-bar is-${s.orbitFeedback.type}" role="status" aria-live="polite">
          <span class="ed-fb-icon">
            ${s.orbitFeedback.type === 'solved' ? Art.icon('check_circle', 'svg-icon-sm') : Art.icon('eclipse_sun', 'svg-icon-sm')}
          </span>
          <div class="ed-fb-copy">
            <strong>${s.orbitFeedback.headline}</strong>
            <span>${s.orbitFeedback.detail}</span>
          </div>
          ${
            s.orbitSolved
              ? `<button type="button" id="ed-next-orbit-btn" class="tactile-btn btn-green ed-next-btn" data-action="ed-next-orbit"><span>${s.orbitIndex + 1 >= s.orbitQueue.length ? 'ลุยช่วง 2: ดาวเทียม!' : 'ภารกิจถัดไป'}</span></button>`
              : ''
          }
        </div>
      `
      : '';

    const stageHtml = `
      <div class="ed-stage-stack">
        <!-- ป้ายโจทย์อุปราคาขนาดใหญ่ -->
        <div class="ed-order-card">
          <div class="ed-order-top">
            <span class="ed-phase-pill">ช่วง 1/2 • ภารกิจ ${s.orbitIndex + 1}/${s.orbitQueue.length}</span>
            <span class="ed-tag-pill">${target.tag}</span>
            <button type="button" class="ed-clue-btn ${s.showClue ? 'is-open' : ''}" data-action="ed-toggle-clue">
              ${helpIconSvg()}
              <span>${s.showClue ? 'ซ่อนคำใบ้' : 'ดูคำใบ้'}</span>
            </button>
          </div>
          <h2 class="ed-order-title">จัดฉากให้เกิด: <span class="ed-target-hl">${target.name}</span></h2>
          <p class="ed-order-prompt">${target.prompt}</p>
          ${s.showClue ? `<div class="ed-clue-box">${target.clue}</div>` : ''}
        </div>

        <!-- เวทีซิมูเลเตอร์วงโคจร + จอมุมมองจากโลก -->
        <div class="ed-sim-grid">
          <div class="ed-orbit-stage-card ${s.shutterFlash ? 'is-flash' : ''}">
            <div class="ed-stage-legend" aria-hidden="true">
              <span><i class="is-umbra"></i> เงามืด (Umbra)</span>
              <span><i class="is-penumbra"></i> เงามัว (Penumbra)</span>
            </div>

            <svg id="ed-orbit-svg" viewBox="0 0 600 280" class="ed-orbit-svg" role="img" aria-label="แบบจำลองวงโคจร ดวงอาทิตย์ โลก ดวงจันทร์">
              <defs>
                <radialGradient id="edSunGrad" cx="45%" cy="45%" r="55%">
                  <stop offset="0%" stop-color="#FEF9C3"/>
                  <stop offset="65%" stop-color="#FACC15"/>
                  <stop offset="100%" stop-color="#EA580C"/>
                </radialGradient>
                <radialGradient id="edEarthBall" cx="35%" cy="35%" r="68%">
                  <stop offset="0%" stop-color="#38BDF8"/>
                  <stop offset="70%" stop-color="#0284C7"/>
                  <stop offset="100%" stop-color="#1E3A8A"/>
                </radialGradient>
              </defs>

              <!-- พื้นอวกาศ + ดาวระยิบระยับ -->
              <rect width="600" height="280" fill="#090E23"/>
              <g class="ea-stars-twinkle" fill="#FFFFFF">
                <circle cx="140" cy="34" r="1.6"/><circle cx="210" cy="242" r="1.8"/><circle cx="280" cy="28" r="1.4"/>
                <circle cx="486" cy="38" r="1.9"/><circle cx="552" cy="76" r="1.5"/><circle cx="534" cy="246" r="2"/>
                <circle cx="164" cy="196" r="1.3"/><circle cx="430" cy="252" r="1.5"/>
              </g>

              <!-- เส้นแนวแกนอ้างอิงจางๆ -->
              <line x1="96" y1="140" x2="584" y2="140" stroke="rgba(148,163,184,0.22)" stroke-width="1.5" stroke-dasharray="6 6"/>

              <!-- กรวยเงามัวและเงามืดของโลก (ทอดไปทางขวา) -->
              <polygon points="${g.earthPenPoints}" fill="rgba(148, 163, 184, 0.2)"/>
              <polygon points="${g.earthUmbraPoints}" fill="rgba(2, 6, 23, 0.82)" stroke="rgba(148,163,184,0.28)" stroke-width="1.2"/>

              <!-- เส้นวงโคจรดวงจันทร์รอบโลก -->
              <circle id="ed-orbit-ring" cx="${g.earthX}" cy="${g.earthY}" r="${g.orbitR.toFixed(1)}" fill="none" stroke="rgba(129, 140, 248, 0.45)" stroke-width="2" stroke-dasharray="6 6"/>

              <!-- กรวยเงามัวและเงามืดของดวงจันทร์ (คำนวณสด 60fps!) -->
              <polygon id="ed-moon-penumbra" points="${g.moonPenPoints}" fill="rgba(203, 213, 225, 0.28)" style="opacity:${g.isMoonInEarthShadow ? 0 : 0.28}"/>
              <polygon id="ed-moon-umbra" points="${g.moonUmbraPoints}" fill="rgba(2, 6, 23, 0.88)" stroke="rgba(253,224,71,0.35)" stroke-width="1" style="opacity:${g.isMoonInEarthShadow ? 0 : 0.84}"/>

              <!-- ดวงอาทิตย์ -->
              <g>
                <circle cx="${g.sunX}" cy="${g.sunY}" r="54" fill="rgba(250, 204, 21, 0.22)" class="ea-sun-halo"/>
                <circle cx="${g.sunX}" cy="${g.sunY}" r="${g.sunR}" fill="url(#edSunGrad)" stroke="#FDE047" stroke-width="2.5"/>
                <text x="${g.sunX}" y="${g.sunY + 58}" text-anchor="middle" font-size="12" font-weight="700" fill="#FDE68A" font-family="Prompt,sans-serif">ดวงอาทิตย์</text>
              </g>

              <!-- โลก -->
              <g>
                <circle cx="${g.earthX}" cy="${g.earthY}" r="${g.earthR}" fill="url(#edEarthBall)" stroke="#7DD3FC" stroke-width="2.5"/>
                <path d="M336 124c8-8 20-6 24 4 4 8-2 16-10 18-8 2-18-6-14-22z" fill="#22C55E" opacity="0.9"/>
                <path d="M358 148c8-4 14 4 12 12-4 6-14 6-16-2-1-4 0-8 4-10z" fill="#16A34A" opacity="0.88"/>
                <text x="${g.earthX}" y="${g.earthY + 48}" text-anchor="middle" font-size="12" font-weight="700" fill="#BAE6FD" font-family="Prompt,sans-serif">โลก</text>
              </g>

              <!-- ดวงจันทร์ (ลากได้ 360°!) -->
              <g id="ed-moon-group" class="ed-moon-handle ${g.classification.id === 'lunar_total' ? 'is-blood-moon' : ''}" transform="translate(${g.moonX.toFixed(1)}, ${g.moonY.toFixed(1)})">
                <circle r="24" fill="rgba(255, 255, 255, 0.12)" class="ed-moon-ring-pulse"/>
                <circle r="${g.moonR}" class="ed-moon-disc" fill="#E2E8F0" stroke="#FFFFFF" stroke-width="2.2"/>
                <circle cx="-4" cy="-3" r="3" fill="#94A3B8" opacity="0.7"/>
                <circle cx="4" cy="4" r="2.2" fill="#94A3B8" opacity="0.6"/>
              </g>
            </svg>
            <p class="ed-drag-tip">แตะลากที่ <strong>ดวงจันทร์</strong> เพื่อหมุนรอบโลกได้ 360°</p>
          </div>

          <!-- จอมอนิเตอร์ภาพที่เห็นจากโลก -->
          <div class="ed-scope-card">
            <div class="ed-scope-head">
              ${Art.icon('eclipse_sun', 'svg-icon-xs')}
              <span>ภาพที่เห็นจากโลก (สด)</span>
            </div>
            <div id="ed-scope-slot" class="ed-scope-slot">
              ${D.renderTelescopeSvg(s.moonAngle, s.moonDist)}
            </div>
            <div class="ed-scope-meta">
              <span>ระยะดวงจันทร์:</span>
              <strong id="ed-dist-label">${distLabel}</strong>
            </div>
          </div>
        </div>

        ${feedbackHtml}
      </div>
      ${renderTourOverlay(s)}
    `;

    const trayHtml = `
      <div class="ed-controls-bar">
        <div class="ed-slider-group">
          <label for="ed-dist-slider" class="ed-slider-label">
            <span>ปรับระยะดวงจันทร์:</span>
            <span class="ed-slider-ends">ใกล้โลก ◀━━▶ ไกลโลก</span>
          </label>
          <input
            type="range"
            id="ed-dist-slider"
            class="ed-range-input"
            min="0"
            max="100"
            value="${Math.round(s.moonDist)}"
            ${s.orbitSolved ? 'disabled' : ''}
            aria-label="ปรับระยะห่างดวงจันทร์จากโลก ใกล้ถึงไกล"
          />
        </div>

        <div class="ed-nudge-group">
          <button type="button" class="ed-nudge-btn" data-action="ed-nudge-angle" data-delta="-12" ${s.orbitSolved ? 'disabled' : ''} aria-label="หมุนดวงจันทร์ทวนเข็ม">◀ หมุน</button>
          <button type="button" class="ed-nudge-btn" data-action="ed-nudge-angle" data-delta="12" ${s.orbitSolved ? 'disabled' : ''} aria-label="หมุนดวงจันทร์ตามเข็ม">หมุน ▶</button>
        </div>

        <button
          type="button"
          id="ed-capture-btn"
          class="tactile-btn btn-gold ed-capture-btn"
          data-action="ed-capture"
          ${s.orbitSolved ? 'disabled' : ''}
        >
          ${Art.icon('eclipse_sun', 'svg-icon-sm')}
          <span>ถ่ายภาพอุปราคา!</span>
        </button>
      </div>
    `;

    return {
      shellType: 'interactive',
      unitNumber: 5,
      title: 'ผู้กำกับสุริยุปราคา',
      theme: 'indigo',
      headerMetaHtml: `
        <button type="button" id="ed-help-btn" class="nc-topbar-toggle nc-help-btn" data-action="ed-open-tour" title="เปิดวิธีเล่น">
          ${helpIconSvg()}
          <span>วิธีเล่น</span>
        </button>
        <span class="nc-hud-chip">${Art.icon('moon_orbit', 'svg-icon-xs')} <span>ช่วง 1/2</span></span>
        <span class="nc-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score}</span></span>
      `,
      stageHtml,
      trayHtml,
      speakPayload: target.speech
    };
  }

  /* ==================== RENDER STAGE 2: SATELLITE LAUNCH ==================== */
  function renderSatelliteStage(s) {
    const D = getData();
    const mission = s.satQueue[s.satIndex];

    const satCardsHtml = D.satellites
      .map((sat) => {
        const isLaunched = s.satSolved && s.launchedSatId === sat.id;
        return `
          <button
            type="button"
            id="ed-sat-${sat.id}"
            class="ed-sat-btn theme-${sat.theme} ${isLaunched ? 'is-launched' : ''}"
            data-drag-item="${sat.id}"
            ${s.satSolved ? 'disabled' : ''}
            aria-label="${UI.escapeAttr(sat.name)} (${UI.escapeAttr(sat.shortHint)})"
          >
            <span class="rf-lever-key" aria-hidden="true">${sat.keyHint}</span>
            <span class="ed-sat-orb theme-${sat.theme}">${Art.icon(sat.icon, 'svg-icon-md')}</span>
            <strong class="ed-sat-name">${sat.name}</strong>
            <span class="ed-sat-ex">${sat.example}</span>
          </button>
        `;
      })
      .join('');

    const feedbackHtml = s.satFeedback
      ? `
        <div class="ed-feedback-bar is-${s.satFeedback.type}" role="status" aria-live="polite">
          <span class="ed-fb-icon">
            ${s.satFeedback.type === 'solved' ? Art.icon('check_circle', 'svg-icon-sm') : Art.icon('satellite', 'svg-icon-sm')}
          </span>
          <div class="ed-fb-copy">
            <strong>${s.satFeedback.headline}</strong>
            <span>${s.satFeedback.detail}</span>
          </div>
          ${
            s.satSolved
              ? `<button type="button" id="ed-next-sat-btn" class="tactile-btn btn-green ed-next-btn" data-action="ed-next-sat"><span>${s.satIndex + 1 >= s.satQueue.length ? 'ดูสรุปผล!' : 'ภารกิจถัดไป'}</span></button>`
              : ''
          }
        </div>
      `
      : '';

    const stageHtml = `
      <div class="ed-stage-stack">
        <div class="ed-order-card is-sat">
          <div class="ed-order-top">
            <span class="ed-phase-pill">ช่วง 2/2 • ดาวเทียม ${s.satIndex + 1}/${s.satQueue.length}</span>
            <span class="ed-tag-pill">${mission.badge}</span>
          </div>
          <h2 class="ed-order-title">${mission.title}</h2>
          <p class="ed-order-prompt">${mission.prompt}</p>
        </div>

        <div class="ed-sat-frame" data-drop-zone="sat-orbit">
          ${D.renderSatelliteStageSvg(mission, s.launchedSatId)}
        </div>

        ${feedbackHtml}
      </div>
      ${renderTourOverlay(s)}
    `;

    const trayHtml = `
      <div class="ed-sat-dock" role="group" aria-label="แท่นปล่อยดาวเทียมทั้ง 4 ประเภท">
        ${satCardsHtml}
      </div>
    `;

    return {
      shellType: 'interactive',
      unitNumber: 5,
      title: 'ศูนย์ปล่อยดาวเทียม',
      theme: 'indigo',
      headerMetaHtml: `
        <button type="button" id="ed-help-btn" class="nc-topbar-toggle nc-help-btn" data-action="ed-open-tour" title="เปิดวิธีเล่น">
          ${helpIconSvg()}
          <span>วิธีเล่น</span>
        </button>
        <span class="nc-hud-chip">${Art.icon('satellite', 'svg-icon-xs')} <span>ช่วง 2/2</span></span>
        <span class="nc-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score}</span></span>
      `,
      stageHtml,
      trayHtml,
      speakPayload: mission.speech
    };
  }

  /* ==================== REGISTER UNIT 5 GAME MODULE ==================== */
  window.ScienceGames.register({
    id: 'eclipse-director',
    title: 'ผู้กำกับสุริยุปราคา',
    shortName: 'สุริยุปราคา',
    unitNumber: 5,
    accentTheme: 'indigo',
    uiIcon: 'eclipse_sun',
    standalonePage: 'games/unit5-eclipse.html',

    createSession() {
      const s = {
        phase: 'orbit', // 'orbit' | 'satellite'
        orbitQueue: buildOrbitQueue(),
        orbitIndex: 0,
        moonAngle: 75,
        moonDist: 50,
        orbitSolved: false,
        orbitAttempts: 0,
        orbitSolvedCount: 0,
        orbitFirstTry: 0,
        orbitTotalTries: 0,
        orbitWrongTries: 0,
        showClue: false,
        shutterFlash: false,
        orbitFeedback: null,
        orbitScore: 0,

        satQueue: buildSatQueue(),
        satIndex: 0,
        satSolved: false,
        satAttempts: 0,
        satSolvedCount: 0,
        satFirstTry: 0,
        satTotalTries: 0,
        satWrongTries: 0,
        launchedSatId: null,
        satFeedback: null,
        satScore: 0,

        score: 0,
        tourStage: 'orbit',
        tourStep: 0,
        tourActive: !hasSeenTour('orbit'),
        _teardown: null
      };
      resetMoonPositionForMission(s, 0);
      return s;
    },

    render(ctx) {
      const s = ctx.session;
      if (s.phase === 'orbit') return renderOrbitStage(s);
      return renderSatelliteStage(s);
    },

    onMount(root, ctx) {
      const s = ctx.session;
      if (!s) return;
      teardownActive(s);

      if (s.tourActive) {
        const steps = getActiveTourSteps(s);
        const activeStep = steps[s.tourStep];
        const targetEl = activeStep ? root.querySelector(activeStep.selector) : null;
        if (targetEl && typeof targetEl.scrollIntoView === 'function') {
          targetEl.scrollIntoView({ behavior: 'auto', block: 'center' });
        }
        positionTourOverlay(root, s);
        const onReposition = () => positionTourOverlay(root, s);
        const onTourKey = (e) => {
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

      if (s.phase === 'orbit') {
        const svgEl = root.querySelector('#ed-orbit-svg');
        const distSlider = root.querySelector('#ed-dist-slider');
        let draggingMoon = false;

        function updateAngleFromPointer(e) {
          if (!svgEl || s.orbitSolved) return;
          const rect = svgEl.getBoundingClientRect();
          const svgX = ((e.clientX - rect.left) / (rect.width || 1)) * 600;
          const svgY = ((e.clientY - rect.top) / (rect.height || 1)) * 280;
          const deg = (Math.atan2(svgY - 140, svgX - 350) * 180) / Math.PI;
          s.moonAngle = getData().normalizeAngle(deg);
          syncOrbitDom(root, s);
        }

        function onPointerDown(e) {
          if (s.orbitSolved) return;
          draggingMoon = true;
          if (svgEl && svgEl.setPointerCapture) {
            try {
              svgEl.setPointerCapture(e.pointerId);
            } catch (_) {}
          }
          updateAngleFromPointer(e);
        }

        function onPointerMove(e) {
          if (!draggingMoon || s.orbitSolved) return;
          updateAngleFromPointer(e);
        }

        function onPointerUp() {
          draggingMoon = false;
        }

        function onDistInput(e) {
          if (s.orbitSolved) return;
          s.moonDist = Number(e.target.value) || 0;
          syncOrbitDom(root, s);
        }

        function onKeyDown(e) {
          if (!ctx.isStillPlaying('eclipse-director') || s.phase !== 'orbit') return;
          if (s.orbitSolved && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            nextOrbitMission(ctx);
            return;
          }
          if (s.orbitSolved) return;
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            s.moonAngle = getData().normalizeAngle(s.moonAngle - 6);
            syncOrbitDom(root, s);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            s.moonAngle = getData().normalizeAngle(s.moonAngle + 6);
            syncOrbitDom(root, s);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            s.moonDist = Math.min(100, s.moonDist + 10);
            syncOrbitDom(root, s);
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            s.moonDist = Math.max(0, s.moonDist - 10);
            syncOrbitDom(root, s);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            captureEclipse(ctx);
          }
        }

        if (svgEl) {
          svgEl.addEventListener('pointerdown', onPointerDown);
          svgEl.addEventListener('pointermove', onPointerMove);
        }
        window.addEventListener('pointerup', onPointerUp);
        if (distSlider) distSlider.addEventListener('input', onDistInput);
        window.addEventListener('keydown', onKeyDown);

        s._teardown = () => {
          if (svgEl) {
            svgEl.removeEventListener('pointerdown', onPointerDown);
            svgEl.removeEventListener('pointermove', onPointerMove);
          }
          window.removeEventListener('pointerup', onPointerUp);
          if (distSlider) distSlider.removeEventListener('input', onDistInput);
          window.removeEventListener('keydown', onKeyDown);
        };
        ctx.registerCleanup(() => teardownActive(s));
        return;
      }

      if (s.phase === 'satellite') {
        const dragCtrl = UI.createDragTapController(root, {
          itemSelector: '[data-drag-item]',
          zoneSelector: '[data-drop-zone="sat-orbit"]',
          onSelect(satId) {
            launchSatellite(satId, ctx);
          },
          onDrop(satId) {
            launchSatellite(satId, ctx);
          }
        });

        const onKeyDown = (e) => {
          if (!ctx.isStillPlaying('eclipse-director') || s.phase !== 'satellite') return;
          if (s.satSolved && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            nextSatelliteMission(ctx);
            return;
          }
          const map = { 1: 'weather', 2: 'resource', 3: 'comm', 4: 'nav' };
          if (map[e.key]) {
            e.preventDefault();
            launchSatellite(map[e.key], ctx);
          }
        };

        window.addEventListener('keydown', onKeyDown);
        s._teardown = () => {
          dragCtrl.destroy();
          window.removeEventListener('keydown', onKeyDown);
        };
        ctx.registerCleanup(() => teardownActive(s));
      }
    },

    handleAction(action, btn, ctx) {
      const s = ctx.session;
      if (!s) return false;

      if (action === 'ed-open-tour') {
        window.ScienceAudio.playClick();
        s.tourStage = s.phase === 'satellite' ? 'satellite' : 'orbit';
        s.tourStep = 0;
        s.tourActive = true;
        ctx.render();
        return true;
      }

      if (action === 'ed-tour-next') {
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

      if (action === 'ed-tour-prev') {
        window.ScienceAudio.playClick();
        s.tourStep = Math.max(0, s.tourStep - 1);
        ctx.render();
        return true;
      }

      if (action === 'ed-tour-close') {
        window.ScienceAudio.playClick();
        markTourSeen(s.tourStage);
        s.tourActive = false;
        ctx.render();
        return true;
      }

      if (action === 'ed-toggle-clue') {
        window.ScienceAudio.playClick();
        s.showClue = !s.showClue;
        ctx.render();
        return true;
      }

      if (action === 'ed-nudge-angle') {
        if (s.phase === 'orbit' && !s.orbitSolved) {
          window.ScienceAudio.playClick();
          const delta = Number(btn.getAttribute('data-delta')) || 0;
          s.moonAngle = getData().normalizeAngle(s.moonAngle + delta);
          syncOrbitDom(document.getElementById('app-root'), s);
        }
        return true;
      }

      if (action === 'ed-capture') {
        captureEclipse(ctx);
        return true;
      }

      if (action === 'ed-next-orbit') {
        nextOrbitMission(ctx);
        return true;
      }

      if (action === 'ed-next-sat') {
        nextSatelliteMission(ctx);
        return true;
      }

      return false;
    },

    getSummary(session) {
      const orbitAcc =
        session.orbitTotalTries > 0
          ? Math.max(0, 1 - session.orbitWrongTries / Math.max(4, session.orbitTotalTries))
          : 1;
      const satAcc =
        session.satTotalTries > 0
          ? Math.max(0, 1 - session.satWrongTries / Math.max(4, session.satTotalTries))
          : 1;
      const accuracy = orbitAcc * 0.5 + satAcc * 0.5;

      let starsEarned = 1;
      if (accuracy >= 0.8) starsEarned = 3;
      else if (accuracy >= 0.55) starsEarned = 2;

      return {
        accuracy,
        starsEarned,
        summaryText: `จัดแนวอุปราคาสำเร็จ ${session.orbitSolvedCount}/${session.orbitQueue.length} ฉาก • ปล่อยดาวเทียมตรงภารกิจ ${session.satSolvedCount}/${session.satQueue.length} ดวง`
      };
    }
  });
})();
