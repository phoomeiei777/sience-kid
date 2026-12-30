/* เกม ป.6 หน่วยที่ 4: ผู้พิทักษ์เมืองชายฝั่ง (eco-alert)
 * 3 ช่วงต่อเนื่องบนฉากเมืองชายฝั่ง 2.5D (รวม 11 ด่านย่อย):
 * - ช่วงที่ 1: ท่าเรือลมบก-ลมทะเล & มรสุม (4 รอบ)
 * - ช่วงที่ 2: ศูนย์เตือนภัยพิบัติชายฝั่ง (4 เหตุการณ์จาก 5 ภัยหลัก สสวท. ป.6)
 * - ช่วงที่ 3: ลดก๊าซเรือนกระจก กู้เมืองร้อน! (3 รอบ + อัปเกรดโซลาร์ กังหันลม ป่าชายเลนจริงบนฉาก)
 */
(function () {
  const Art = window.ScienceArt;
  const UI = window.ScienceUI;
  const TOUR_KEY = 'ea_tour_seen_v1';
  const MAX_HEARTS = 3;

  const TOUR_STEPS = [
    {
      selector: '.ea-scene-frame',
      preferSide: 'bottom',
      title: 'สังเกตฉากเมืองชายฝั่ง 2.5D',
      desc: 'ดูกลางวัน–กลางคืน อุณหภูมิฝั่งกับทะเล ทิศทางลมพัด สัญญาณภัยพิบัติ และเกจก๊าซเรือนกระจกบนฉากนี้!'
    },
    {
      selector: '.ea-choices-grid',
      preferSide: 'top',
      title: 'เลือกคำสั่งหรือมาตรการรับมือ',
      desc: 'แตะการ์ดคำตอบ (หรือกดคีย์ 1–3) เพื่อสั่งเรือ ป้องกันภัยพิบัติ และอัปเกรดเมืองสีเขียวให้ปลอดภัย!'
    }
  ];

  function getData() {
    return window.SCIENCE_DATA && window.SCIENCE_DATA.ecoAlert;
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

  function teardownActive(session) {
    if (!session) return;
    if (typeof session._teardown === 'function') {
      try {
        session._teardown();
      } catch (_) {}
      session._teardown = null;
    }
  }

  /* สร้างลำดับภารกิจกระชับ 6 รอบ (2 ลม/มรสุม + 2 ภัยพิบัติ + 2 เรือนกระจก) สุ่มใหม่ทุกครั้งที่เล่น */
  function buildMissionQueue() {
    const D = getData();
    const breezeOne = UI.shuffle(D.windMissions.slice(0, 2))[0];
    const monsoonOne = UI.shuffle(D.windMissions.slice(2, 4))[0];
    const p1 = [breezeOne, monsoonOne].map((m) => ({ ...m, shuffledChoices: UI.shuffle(m.choices) }));
    const p2 = UI.shuffle(D.disasterPool)
      .slice(0, 2)
      .map((m) => ({ ...m, shuffledChoices: UI.shuffle(m.choices) }));
    const ghPick1 = UI.shuffle(D.greenhouseMissions.slice(0, 2))[0];
    const ghPick2 = D.greenhouseMissions[2];
    const p3 = [
      { ...ghPick1, badge: 'ภารกิจกู้เมืองร้อน • ขั้นที่ 1/2', upgradesOnSuccess: ['solar', 'turbine'] },
      { ...ghPick2, badge: 'ฟื้นฟูธรรมชาติชายฝั่ง • ขั้นที่ 2/2', upgradesOnSuccess: ['mangrove'] }
    ].map((m) => ({ ...m, shuffledChoices: UI.shuffle(m.choices) }));
    return [...p1, ...p2, ...p3];
  }

  function getPhaseLabel(phase) {
    if (phase === 1) return 'ช่วง 1/3 • ลมบก–ลมทะเล & มรสุม';
    if (phase === 2) return 'ช่วง 2/3 • ศูนย์เตือนภัยพิบัติ';
    return 'ช่วง 3/3 • กู้เมืองร้อนลด CO₂';
  }

  /* ประเมินคำตอบในแต่ละด่าน */
  function pickChoice(choiceIdx, ctx) {
    const s = ctx.session;
    if (!s || s.answered || s.tourActive) return;
    const mission = s.queue[s.index];
    if (!mission) return;
    const choice = mission.shuffledChoices[choiceIdx];
    if (!choice) return;

    s.answered = true;
    s.pickedId = choice.id;
    s.isCorrectPick = Boolean(choice.correct);

    if (choice.correct) {
      s.correctCount += 1;
      s.streak += 1;
      const pts = 25 + Math.min(15, (s.streak - 1) * 5);
      s.score += pts;

      if (mission.phase === 1) {
        s.boatOverride = mission.boatSuccessPos || mission.boatPos;
        if (window.ScienceAudio.playWindWhoosh) window.ScienceAudio.playWindWhoosh();
        else window.ScienceAudio.playCorrect();
      } else if (mission.phase === 2) {
        s.showShield = true;
        if (mission.id === 'dis_erosion') s.upgrades.mangrove = true;
        window.ScienceAudio.playCorrect();
      } else if (mission.phase === 3) {
        s.co2Level = Math.max(24, s.co2Level - 34);
        if (Array.isArray(mission.upgradesOnSuccess)) {
          mission.upgradesOnSuccess.forEach((k) => {
            s.upgrades[k] = true;
          });
        } else if (mission.upgradeOnSuccess) {
          s.upgrades[mission.upgradeOnSuccess] = true;
        }
        if (window.ScienceAudio.playEcoUpgrade) window.ScienceAudio.playEcoUpgrade();
        else window.ScienceAudio.playCorrect();
      }

      s.feedback = {
        type: 'ok',
        headline: `ป้องกันเมืองสำเร็จ! (+${pts} คะแนน)`,
        detail: mission.explainOk
      };
    } else {
      s.streak = 0;
      s.hearts = Math.max(0, s.hearts - 1);
      if (mission.phase === 3) {
        s.co2Level = Math.min(98, s.co2Level + 6);
      }
      window.ScienceAudio.playWrong();
      s.feedback = {
        type: 'wrong',
        headline: s.hearts > 0 ? 'ยังไม่ถูกต้อง! เมืองเสีย 1 หัวใจ' : 'เตือนภัยฉุกเฉิน! เรียนรู้วิธีที่ถูกต้องแล้วลุยต่อ',
        detail: mission.explainWrong
      };
    }

    ctx.render();
  }

  function advanceMission(ctx) {
    const s = ctx.session;
    if (!s || !s.answered) return;
    window.ScienceAudio.playClick();

    if (s.index + 1 >= s.queue.length) {
      teardownActive(s);
      ctx.finishGame();
      return;
    }

    const prevPhase = s.queue[s.index].phase;
    s.index += 1;
    const nextMission = s.queue[s.index];
    s.answered = false;
    s.pickedId = null;
    s.isCorrectPick = false;
    s.feedback = null;
    s.boatOverride = null;
    s.showShield = false;

    // เมื่อเข้าสู่ช่วงที่ 2 ให้เล่นเสียงไซเรนเตือนภัยเบาๆ; เข้าสู่ช่วงที่ 3 ตั้งเกจ CO₂ สูงขึ้นเพื่อกู้เมืองร้อน!
    if (nextMission.phase === 2 && prevPhase !== 2) {
      if (window.ScienceAudio.playDisasterAlert) window.ScienceAudio.playDisasterAlert();
    } else if (nextMission.phase === 3 && prevPhase !== 3) {
      s.co2Level = 90;
    }

    ctx.render();
  }

  /* ==================== SPOTLIGHT TOUR ==================== */
  function positionTourOverlay(rootEl, s) {
    if (!rootEl || !s || !s.tourActive) return;
    const step = TOUR_STEPS[s.tourStep];
    if (!step) return;
    const target = rootEl.querySelector(step.selector);
    const hole = rootEl.querySelector('#ea-tour-hole');
    const card = rootEl.querySelector('#ea-tour-card');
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
    const step = TOUR_STEPS[s.tourStep];
    if (!step) return '';
    const isLast = s.tourStep + 1 >= TOUR_STEPS.length;

    return `
      <div class="sf-tour-backdrop" role="dialog" aria-modal="true" aria-label="วิธีเล่นหน่วยที่ 4">
        <div id="ea-tour-hole" class="sf-tour-hole"></div>
        <div id="ea-tour-card" class="sf-tour-card">
          <div class="sf-tour-head">
            <span class="sf-tour-step-pill">ขั้นตอน ${s.tourStep + 1}/${TOUR_STEPS.length}</span>
            <button type="button" class="sf-tour-skip" data-action="ea-tour-close">ข้าม</button>
          </div>
          <h3 class="sf-tour-title">${step.title}</h3>
          <p class="sf-tour-desc">${step.desc}</p>
          <div class="sf-tour-actions">
            ${
              s.tourStep > 0
                ? `<button type="button" class="sf-tour-btn is-ghost" data-action="ea-tour-prev">ย้อนกลับ</button>`
                : `<span></span>`
            }
            <button type="button" class="tactile-btn btn-gold sf-tour-btn" data-action="ea-tour-next">
              <span>${isLast ? 'เริ่มปกป้องเมือง!' : 'ถัดไป'}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderHeartsHtml(hearts) {
    return Array.from({ length: MAX_HEARTS }, (_, i) => {
      const alive = i < hearts;
      return `<span class="sf-heart ${alive ? 'is-alive' : 'is-lost'}" aria-hidden="true">${Art.icon('heart_pulse', 'svg-icon-xs')}</span>`;
    }).join('');
  }

  /* ==================== REGISTER UNIT 4 GAME MODULE ==================== */
  window.ScienceGames.register({
    id: 'eco-alert',
    title: 'ผู้พิทักษ์เมืองชายฝั่ง',
    shortName: 'เมืองชายฝั่ง',
    unitNumber: 4,
    accentTheme: 'emerald',
    uiIcon: 'wind',
    standalonePage: 'games/unit4-eco-alert.html',

    createSession() {
      return {
        queue: buildMissionQueue(),
        index: 0,
        score: 0,
        streak: 0,
        correctCount: 0,
        hearts: MAX_HEARTS,
        co2Level: 38,
        upgrades: { solar: false, turbine: false, mangrove: false },
        boatOverride: null,
        showShield: false,
        answered: false,
        pickedId: null,
        isCorrectPick: false,
        feedback: null,
        tourActive: !hasSeenTour(),
        tourStep: 0,
        _teardown: null
      };
    },

    render(ctx) {
      const s = ctx.session;
      const D = getData();
      const mission = s.queue[s.index] || s.queue[0];
      const total = s.queue.length;
      const isAlertPhase = mission.phase === 2 && !s.showShield;
      const isGreenhouse = mission.phase === 3;

      const co2Tone = s.co2Level >= 75 ? 'is-danger' : s.co2Level >= 50 ? 'is-warn' : 'is-safe';
      const co2Label = s.co2Level >= 75 ? 'ร้อนจัด! (อันตราย)' : s.co2Level >= 50 ? 'เริ่มอุ่นขึ้น' : 'สมดุลเย็นสบาย!';

      const co2BarHtml = isGreenhouse
        ? `
          <div class="ea-co2-panel">
            <div class="ea-co2-head">
              <span class="ea-co2-title">${Art.icon('thermometer', 'svg-icon-xs')} เกจก๊าซเรือนกระจก (CO₂)</span>
              <strong class="ea-co2-status ${co2Tone}">${co2Label} (${s.co2Level}%)</strong>
            </div>
            <div class="ea-co2-track">
              <div class="ea-co2-fill ${co2Tone}" style="width:${s.co2Level}%"></div>
            </div>
          </div>
        `
        : '';

      const upgradePills = [
        { key: 'solar', label: 'โซลาร์เซลล์', on: s.upgrades.solar },
        { key: 'turbine', label: 'กังหันลม', on: s.upgrades.turbine },
        { key: 'mangrove', label: 'ป่าชายเลน', on: s.upgrades.mangrove }
      ];
      const activeUpgradesHtml = upgradePills.some((u) => u.on)
        ? `
          <div class="ea-upgrades-strip" aria-label="สิ่งปลูกสร้างรักษ์โลกที่ติดตั้งแล้ว">
            ${upgradePills
              .filter((u) => u.on)
              .map(
                (u) => `
                  <span class="ea-upgrade-badge">
                    ${Art.icon('check_circle', 'svg-icon-2xs')}
                    <span>${u.label}</span>
                  </span>
                `
              )
              .join('')}
          </div>
        `
        : '';

      const choicesHtml = mission.shuffledChoices
        .map((c, idx) => {
          let cls = 'ea-choice-card';
          if (s.answered) {
            if (c.correct) cls += ' is-correct';
            else if (s.pickedId === c.id) cls += ' is-wrong';
          }
          return `
            <button
              type="button"
              id="ea-choice-${idx}"
              class="${cls}"
              data-action="ea-pick-choice"
              data-idx="${idx}"
              ${s.answered ? 'disabled' : ''}
            >
              <span class="ea-choice-key" aria-hidden="true">${idx + 1}</span>
              <span class="ea-choice-icon-wrap">${D.renderChoiceIconSvg(c.icon)}</span>
              <div class="ea-choice-txt">
                <strong>${c.label}</strong>
                <span>${c.sub}</span>
              </div>
            </button>
          `;
        })
        .join('');

      const feedbackHtml = s.feedback
        ? `
          <div class="ea-feedback-bar is-${s.feedback.type}" role="status" aria-live="polite">
            <span class="ea-fb-icon">
              ${s.feedback.type === 'ok' ? Art.icon('check_circle', 'svg-icon-sm') : Art.icon('shield_alert', 'svg-icon-sm')}
            </span>
            <div class="ea-fb-copy">
              <strong>${s.feedback.headline}</strong>
              <span>${s.feedback.detail}</span>
            </div>
            <button type="button" id="ea-next-btn" class="tactile-btn btn-green ea-next-btn" data-action="ea-next">
              <span>${s.index + 1 >= total ? 'ดูสรุปผล!' : 'ภารกิจถัดไป'}</span>
            </button>
          </div>
        `
        : '';

      const stageHtml = `
        <div class="ea-stage-stack">
          <!-- แถบสถานะช่วงการเล่น -->
          <div class="ea-phase-strip">
            <span class="ea-phase-pill phase-${mission.phase}">${getPhaseLabel(mission.phase)}</span>
            <span class="ea-progress-pill">ภารกิจที่ <strong>${s.index + 1}/${total}</strong></span>
          </div>

          <!-- ฉากเมืองชายฝั่ง 2.5D เคลื่อนไหว -->
          <div class="ea-scene-frame ${isAlertPhase ? 'is-alert' : ''}">
            ${
              isAlertPhase
                ? `<span class="ea-siren-badge">${Art.icon('shield_alert', 'svg-icon-xs')} เตือนภัยด่วน!</span>`
                : ''
            }
            ${activeUpgradesHtml}
            ${D.renderCoastalSceneSvg({
              sceneMode: mission.sceneMode,
              landTemp: mission.hideWindUntilAnswered && !s.answered ? null : mission.landTemp,
              seaTemp: mission.hideWindUntilAnswered && !s.answered ? null : mission.seaTemp,
              windDir: mission.hideWindUntilAnswered && !s.answered ? null : mission.windDir,
              boatPos: s.boatOverride || mission.boatPos || 'harbor',
              upgrades: s.upgrades,
              showShield: s.showShield,
              co2Level: s.co2Level
            })}
          </div>

          ${co2BarHtml}

          <!-- การ์ดสถานการณ์ขนาดใหญ่อ่านง่าย -->
          <div class="ea-mission-card phase-${mission.phase}">
            <span class="ea-mission-badge phase-${mission.phase}">${mission.badge}</span>
            <h2 class="ea-mission-title">${mission.title}</h2>
            <p class="ea-mission-prompt">${mission.prompt}</p>
          </div>

          ${feedbackHtml}
        </div>
        ${renderTourOverlay(s)}
      `;

      const trayHtml = `
        <div class="ea-choices-grid" role="group" aria-label="เลือกวิธีจัดการสถานการณ์">
          ${choicesHtml}
        </div>
      `;

      return {
        shellType: 'interactive',
        unitNumber: 4,
        title: 'ผู้พิทักษ์เมืองชายฝั่ง',
        theme: 'emerald',
        headerMetaHtml: `
          <button type="button" id="ea-help-btn" class="nc-topbar-toggle nc-help-btn" data-action="ea-open-tour" title="เปิดวิธีเล่น">
            ${helpIconSvg()}
            <span>วิธีเล่น</span>
          </button>
          <span class="nc-hud-chip sf-hearts-chip" aria-label="หัวใจเมือง ${s.hearts} จาก ${MAX_HEARTS} ดวง">
            ${renderHeartsHtml(s.hearts)}
          </span>
          <span class="nc-hud-chip">${Art.icon('star_gold', 'svg-icon-xs')} <span>${s.score}</span></span>
        `,
        stageHtml,
        trayHtml,
        speakPayload: mission.speech
      };
    },

    onMount(root, ctx) {
      const s = ctx.session;
      if (!s) return;
      teardownActive(s);

      if (s.tourActive) {
        const step = TOUR_STEPS[s.tourStep];
        const targetEl = step ? root.querySelector(step.selector) : null;
        if (targetEl && typeof targetEl.scrollIntoView === 'function') {
          targetEl.scrollIntoView({ behavior: 'auto', block: 'center' });
        }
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

      const onKeyDown = (e) => {
        if (!ctx.isStillPlaying('eco-alert')) return;
        if (s.answered && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          advanceMission(ctx);
          return;
        }
        if (!s.answered && (e.key === '1' || e.key === '2' || e.key === '3')) {
          e.preventDefault();
          pickChoice(Number(e.key) - 1, ctx);
        }
      };

      window.addEventListener('keydown', onKeyDown);
      s._teardown = () => window.removeEventListener('keydown', onKeyDown);
      ctx.registerCleanup(() => teardownActive(s));
    },

    handleAction(action, btn, ctx) {
      const s = ctx.session;
      if (!s) return false;

      if (action === 'ea-open-tour') {
        window.ScienceAudio.playClick();
        s.tourStep = 0;
        s.tourActive = true;
        ctx.render();
        return true;
      }

      if (action === 'ea-tour-next') {
        window.ScienceAudio.playClick();
        if (s.tourStep + 1 < TOUR_STEPS.length) s.tourStep += 1;
        else {
          markTourSeen();
          s.tourActive = false;
        }
        ctx.render();
        return true;
      }

      if (action === 'ea-tour-prev') {
        window.ScienceAudio.playClick();
        s.tourStep = Math.max(0, s.tourStep - 1);
        ctx.render();
        return true;
      }

      if (action === 'ea-tour-close') {
        window.ScienceAudio.playClick();
        markTourSeen();
        s.tourActive = false;
        ctx.render();
        return true;
      }

      if (action === 'ea-pick-choice') {
        pickChoice(Number(btn.getAttribute('data-idx')), ctx);
        return true;
      }

      if (action === 'ea-next') {
        advanceMission(ctx);
        return true;
      }

      return false;
    },

    getSummary(session) {
      const total = session.queue.length || 6;
      const accuracy = session.correctCount / total;
      let starsEarned = 1;
      if (accuracy >= 0.8) starsEarned = 3;
      else if (accuracy >= 0.5) starsEarned = 2;

      return {
        accuracy,
        starsEarned,
        summaryText: `ปกป้องเมืองชายฝั่งถูกต้อง ${session.correctCount}/${total} ภารกิจ • ลดก๊าซเรือนกระจกเหลือ ${session.co2Level}%`
      };
    }
  });
})();
